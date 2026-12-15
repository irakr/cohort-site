---
title: Host the web app
description: Publish Cohort in a browser for your own hub, on the same machine, through its Cloudflare tunnel, Tailscale Funnel or Caddy.
---

This page is for people who run their own Cohort hub. Most people use
Cohort's hub and its web app, and need none of this. Set up the hub first:
[Host a hub](/docs/hosting/hub/).

The web app is Cohort in a browser. It is for people who do not share
anything from their own machine.

What the web app is:

- Static files: `index.html`, and an `assets/` folder whose file names
  are hashes of their contents. No program, no port, no data. Caddy or
  Funnel serves the files.
- It talks to the hub at the same address it is served from. So it is
  published at the hub's address, under `/app/`, next to the hub's `/api`.
- It never changes how the hub is published. The hub keeps `/` and `/api`.
  The web app adds `/app/` (with a tunnel or Funnel), or uses a host name
  of its own (with Caddy).
- The page sets its own content security policy, because a tunnel and
  Funnel set no headers. It loads files from, and connects to, its own
  address only.
- A browser has no machine to share from. Files and folders are uploaded
  to the hub's store to be shared. There is no window sharing, no Pop out,
  no device access, no agent on your own machine, and no trying a mask on
  a file. People who need these use the desktop app.

## Quick setup

Run this on the hub's machine, after the hub is set up and published.

1. Download `cohort-web_<version>.tar.gz` and `SHA256SUMS` from the
   [latest release](/releases).
2. Check the download and unpack it:

   ```sh
   sha256sum -c SHA256SUMS --ignore-missing
   tar -xzf cohort-web_<version>.tar.gz
   cd cohort-web_<version>
   ```

   The folder holds `web/`, `setup-and-host-cohort-web.sh` and
   `README.txt`.
3. Run the script:

   ```sh
   sudo ./setup-and-host-cohort-web.sh
   ```

4. If the hub is published with Caddy, the script asks for a host name
   for the web app, such as `app.example.com`. It has no other questions.
5. The script prints a summary:

   ```text
      Web app      https://hub.example.com/app/
      For the hub  MyHub
      Files        /opt/cohort-web/current/web (<version>)
      Settings     /etc/cohort/web/myhub.conf
   ```

6. [Check it from outside](#check-it-from-outside) your network.

What the script does:

1. Installs `curl`, `jq` and `tar` if they are missing.
2. Finds the hub: the only hub on the machine, or the one `--name` gives.
3. Reads how that hub is published from its settings,
   `/etc/cohort/<hub>.env`. It never changes that file. It writes its own
   settings to `/etc/cohort/web/<hub>.conf`.
4. Takes the files. It uses the files next to the script. Other sources:
   `--dist`; a build, when you run it from a Cohort source tree with Node
   installed; or, with none of these, the latest release, downloaded and
   checked.
5. Installs them in `/opt/cohort-web/<version>/web` and links
   `/opt/cohort-web/current` to that version. It keeps three versions.
6. Publishes them the same way as the hub, and checks that the page
   answers.

If the hub was set up with `--publish none`, the script only installs the
files. Your own proxy must then serve `/opt/cohort-web/current/web` at
`/app/`, next to the hub's `/api`, at one address.

To upgrade, run the script again. It keeps your settings and installs the
new files next to the old ones.

Nothing keeps running for the web app itself. Caddy or Funnel serves the
files, and both start again after a reboot.

### Script options

| Option | What it does |
| --- | --- |
| `--name <name>` | The hub the web app is for, by the name its setup gave it. Needed when the machine has more than one hub. |
| `--domain <name>` | The web app's host name, when the hub is published with Caddy. It must be a different name from the hub's. |
| `--dist <path>` | The web app's files: a folder, or the release tarball. |
| `--yes`, `-y` | Use every default and ask nothing. |
| `--status` | Show what is installed and published, and whether it answers. Changes nothing. |
| `--restart` | Publish it again, then wait until it answers. The hub keeps running. |
| `--stop` | Stop publishing it. The files are kept. Run the script again to publish it again. |
| `--help`, `-h` | List the options. |

Examples:

```sh
sudo ./setup-and-host-cohort-web.sh --name MyHub --yes
sudo ./setup-and-host-cohort-web.sh --domain app.example.com
sudo ./setup-and-host-cohort-web.sh --status
```

## Set up by hand

### 1. Install the files

Download and check the release as in [Quick setup](#quick-setup). Put each
version in its own folder, so an upgrade only changes a link:

```sh
sudo mkdir -p /opt/cohort-web/<version>
sudo cp -R cohort-web_<version>/web /opt/cohort-web/<version>/
sudo chmod -R a+rX /opt/cohort-web/<version>
sudo ln -sfn /opt/cohort-web/<version> /opt/cohort-web/current
```

A page that is already open, or one a browser cached, asks for the files
of the build it came from. So when you upgrade, copy the files from
`assets/` of the builds from the last two weeks into the new
`web/assets/`. The script does this for you.

### 2. Publish it

Use the same method as the hub.

#### With the hub's Cloudflare tunnel

With a tunnel, Caddy answers the tunnel on loopback, and the hub's Caddy
site imports `/etc/caddy/cohort-<hub>.d/*.caddy` (see
[Publish with a Cloudflare tunnel](/docs/hosting/hub/#publish-with-a-cloudflare-tunnel)).
Add the web app there, in `/etc/caddy/cohort-myhub.d/web.caddy`:

```text
@web_bare path /app
redir @web_bare /app/
handle_path /app/* {
    root * /opt/cohort-web/current/web
    @hashed path /assets/*
    @page not path /assets/*
    header @hashed Cache-Control "public, max-age=31536000, immutable"
    header @page Cache-Control "no-cache"
    encode zstd gzip
    file_server
}
```

Then reload Caddy:

```sh
sudo systemctl reload caddy
```

You change nothing in the Cloudflare dashboard, because the tunnel's route
already covers the whole host name. The web app's address is
`https://hub.example.com/app/`.

To stop publishing it, delete `web.caddy` and reload Caddy.

#### With Tailscale Funnel

The hub's Funnel serves `/` from the hub's port. Add a second path for the
web app:

```sh
sudo tailscale funnel --bg --set-path=/app /opt/cohort-web/current/web
```

The longer path wins. So `/app/...` is the web app, and everything else is
still the hub. `tailscale funnel status` lists both. The web app's address
is `https://<machine>.<tailnet>.ts.net/app/`.

To stop publishing it, and leave the hub as it is:

```sh
sudo tailscale funnel --https=443 --set-path=/app off
```

#### With Caddy

The hub's host name belongs to the hub's site. So the web app needs its own
host name that points at the same server, such as `app.example.com`. Its
`/api` goes to the hub on loopback, so the page and the hub still share one
address.

Write `/etc/caddy/cohort-web-myhub.caddy`. The line
`import /etc/caddy/cohort-*.caddy` in `/etc/caddy/Caddyfile` already reads
it.

```text
app.example.com {
    handle /api/* {
        reverse_proxy 127.0.0.1:7410
    }
    @bare path / /app
    redir @bare /app/
    handle_path /app/* {
        root * /opt/cohort-web/current/web
        @hashed path /assets/*
        @page not path /assets/*
        header @hashed Cache-Control "public, max-age=31536000, immutable"
        header @page Cache-Control "no-cache"
        encode zstd gzip
        file_server
    }
}
```

Then reload Caddy:

```sh
sudo systemctl reload caddy
```

The web app's address is `https://app.example.com/app/`. Opening
`https://app.example.com` sends you there.

To stop publishing it, delete the file and reload Caddy.

## Check it from outside

1. Use a device that is not on the hub's network. A phone on mobile data
   is the easiest.
2. Open the web app's address. You should see Cohort's sign-in page, with
   no certificate warning.
3. Sign in, open a collaboration, open a shared PDF and watch a shared
   window.
4. Open the browser's console. It should show no content security policy
   errors.

## Look after it

- **Upgrade:** run the script again. New visitors get the new version at
  once. A tab that is already open keeps its version until it is reloaded.
- **Status:** `sudo ./setup-and-host-cohort-web.sh --status`. It shows one
  block per hub on the machine: version, how it is published, and whether
  the address answers.
- **Roll back:** point `/opt/cohort-web/current` at an earlier version in
  `/opt/cohort-web`. Three versions are kept.

  ```sh
  sudo ln -sfn /opt/cohort-web/<earlier version> /opt/cohort-web/current
  ```

- **Who gets in:** the hub decides, as for the apps. Anyone can sign up,
  and sees nothing until a collaboration lets them in. See
  [Who gets in](/docs/hosting/hub/#who-gets-in).
- **What the browser keeps:** only the sign-in, in the page's own storage,
  for that address. **Sign out** ends the sign-in on the hub.
