---
title: Host the web app
description: Publish Cohort in a browser for your own hub, on the machine the hub runs on, through its tunnel, Funnel or Caddy.
---

This page is for someone running a Cohort hub of their own. Most people
use Cohort's own hub and its web app and need none of this. The web app is
published for one hub, on the machine that hub runs on, after the hub
itself: [Host a hub](/docs/hosting/hub/) first.

The web app is Cohort in a browser, for anyone who shares nothing from
their own machine. What it is, in practice:

- Static files: `index.html`, and `assets/` named by their contents. No
  program of its own, no port, no data. Caddy or Funnel hands them out.
- It talks to the hub at its own origin, so it is published where the
  hub's `/api` is reached: under `/app/`, beside it.
- The hub's own publishing is never touched. The hub owns `/` and `/api`;
  the web app adds `/app/` (a tunnel, Funnel) or a name of its own (Caddy).
- The page carries its own content security policy (neither a tunnel nor
  Funnel sets headers): it loads and connects to its own origin alone.
- In a browser there is no machine to share from: files and folders are
  uploaded to the hub's store to be shared, and there is no window share,
  no Pop out, no device access, no agent run here, no mask tried on a
  file. A person who needs those uses the desktop app.

## Quick setup: the script

The web tarball, `cohort-web_<version>.tar.gz` in the
[latest release](/releases), carries the setup script,
`setup-and-host-cohort-web.sh`, beside the files. On the hub's machine,
once the hub is set up and published, from the unpacked tarball:

```sh
sudo ./setup-and-host-cohort-web.sh
```

It finds the hub (the only one here, or `--name`), reads how that hub is
published from its settings, takes the files (`--dist`; else the ones
beside it in a tarball; else the latest release), installs them, publishes them the same way, checks the
page answers, and prints the address. A hub set up with `--publish none`
gets the files installed alone, for a proxy of your own.

Run it again to upgrade: the settings are kept and the new files go in
beside the old ones.

| Option | |
|---|---|
| `--name <name>` | the hub it is for, as its setup named it |
| `--domain <name>` | the DNS name, when the hub is published with Caddy (one of its own: the hub's name is the hub's) |
| `--dist <path>` | the web app's files: a directory, or its release tarball |
| `--yes` | take every default, ask nothing |
| `--status` | what is installed and published, and whether it answers; reads only |
| `--restart` | publish it again, then wait until it answers |
| `--stop` | stop publishing it; the files are kept, and running the script again publishes it again |
| `--help` | list the options |

Nothing keeps running for it: Caddy (behind a tunnel or on its own) or
Funnel (with `--bg`) serves the files, and each comes back after a reboot
on its own.

## 1. Get the files

**From a release:** take `cohort-web_<version>.tar.gz` and `SHA256SUMS`
from the [latest release](/releases), then

```sh
sha256sum -c SHA256SUMS --ignore-missing
tar -xzf cohort-web_<version>.tar.gz
```

Install them, one directory per version so an upgrade is a link change:

```sh
sudo mkdir -p /opt/cohort-web/<version>
sudo cp -R cohort-web_<version>/web /opt/cohort-web/<version>/
sudo chmod -R a+rX /opt/cohort-web/<version>
sudo ln -sfn /opt/cohort-web/<version> /opt/cohort-web/current
```

A page already open, or one a browser kept, asks for the files of the
build it came from. The script copies those of builds from the last two
weeks into the new `web/assets`; by hand, copy them across the same way.

## 2A. Publish it through the hub's Cloudflare tunnel

With the hub published by a tunnel, Caddy answers the tunnel on loopback
([Host a hub, section 4A](/docs/hosting/hub/#4a-publish-it-from-a-home-machine-a-cloudflare-tunnel)),
and its site imports `/etc/caddy/cohort-<hub>.d/*.caddy`. The web app is a
part laid in there, `/etc/caddy/cohort-myhub.d/web.caddy`:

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

then `sudo systemctl reload caddy`. Nothing changes in the Cloudflare
dashboard: the tunnel's route already carries the whole name.
`https://hub.example.com/app/` is the web app's address. To stop
publishing it, delete that file and reload Caddy.

## 2B. Publish it with Tailscale Funnel

With the hub published by Funnel (its `/` to the hub's port), add a mount
of the web app's own:

```sh
sudo tailscale funnel --bg --set-path=/app /opt/cohort-web/current/web
```

The longer mount wins, so `/app/...` is the web app and everything else is
the hub, as it was. `tailscale funnel status` lists both.
`https://<machine>.<tailnet>.ts.net/app/` is the web app's address.

To stop publishing it, leaving the hub as it is:

```sh
sudo tailscale funnel --https=443 --set-path=/app off
```

## 2C. Publish it with Caddy

The hub's DNS name is the hub's site, so the web app takes a name of its
own pointing at the same server, such as `app.example.com`. Its `/api`
goes to the hub on loopback, so the page and the hub are one origin there
too. `/etc/caddy/cohort-web-myhub.caddy`, which the
`import /etc/caddy/cohort-*.caddy` line in `/etc/caddy/Caddyfile` already
reads:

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

then `sudo systemctl reload caddy`. `https://app.example.com/app/` is the
web app's address; the bare name sends there.

## 3. Check it from outside

From a device that is not on the hub's network (a phone on mobile data is
the simplest), open the address. It shows Cohort's sign-in, with no
certificate warning. Sign in, open a collaboration, open a shared PDF and
watch a shared window: the browser's console shows no content security
policy errors.

## 4. Operating it

- **Upgrade:** run the script again. The page served changes at once; a
  tab already open runs the build it loaded until it is reloaded.
- **Status:** `--status`, one block per hub here.
- **Roll back:** point `/opt/cohort-web/current` at an earlier version
  under `/opt/cohort-web` (three are kept).
- **Who gets in:** the hub decides, as for the app: signing up is open,
  and a person sees nothing until a collaboration lets them in
  ([Host a hub, Who gets in](/docs/hosting/hub/#who-gets-in)).
- **What is kept in the browser:** the sign-in, in the page's own
  storage, for that address alone. **Sign out** ends that sign-in on the
  hub.
