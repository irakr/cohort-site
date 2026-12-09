---
title: Host a hub
description: Set up your own Cohort hub on a Linux machine and publish it over HTTPS, with its agent pool, its store and Google Drive connections.
---

This page is for someone running a Cohort hub of their own. Most people
use Cohort's own hub, which every app reaches with nothing to set up, and
need none of this. Once your hub runs, [Host the web app](/docs/hosting/web-app/)
publishes Cohort in a browser beside it.

A hub is the server every Cohort app connects to. It holds the accounts,
the collaborations and the conversation, and passes files and windows
through without storing them. This guide takes one from a binary to an
address anyone can reach over the internet, over HTTPS.

What a hub is, in practice:

- One binary, `cohort-hub`, and one SQLite file it creates on first start.
- One port. The API, the event stream, window mirroring and live logs
  (WebSockets under `/api/artifacts/`) all share it.
- Plain HTTP. On the internet it always sits behind something that speaks
  HTTPS: sign-in tokens, files and window frames would otherwise cross the
  network in the clear.
- Beside it, if you choose, the agent pool: a second service that runs
  Cohort agents on Cohort's own model provider keys
  ([section 8](#8-cohort-agents-the-agent-pool)).

## Quick setup: the script

The hub's tarball, `cohort-hub_<version>_linux-x86_64.tar.gz` in the
[latest release](/releases), carries the setup script,
`setup-and-host-cohort-hub.sh`, beside the binaries. On the Linux machine
that will run the hub, from the unpacked tarball:

```sh
sudo ./setup-and-host-cohort-hub.sh
```

It asks for the hub's name, how to publish it, Cohort's Anthropic API key
for the agent pool (press Enter to set the hub up without the pool), and
Cohort's app with Google for Google Drive (Enter skips it). Then it does
sections 2 to 9 below on its own: installs what it needs, takes the
binaries (`--binary` if given; else the ones beside it in a tarball;
else the latest release, x86_64
only), installs the service, publishes it with a Cloudflare tunnel,
Tailscale Funnel or Caddy, sets up the agent pool and the cloud
connections, adds the nightly backup, checks the hub answers, and prints the
address and what to do next.

Run it again to upgrade: the settings are kept, the new binary goes in
beside the old one, and the hub restarts.

| Option | |
|---|---|
| `--name <name>` | what every app calls the hub, up to 48 characters |
| `--publish <how>` | `cloudflare` (the default), `tailscale`, `caddy`, or `none` (loopback only, for a proxy of your own) |
| `--domain <name>` | the DNS name: the tunnel's public hostname for `cloudflare`, the server's for `caddy` |
| `--port <port>` | the loopback port the hub listens on (7410) |
| `--binary <path>` | a `cohort-hub` binary or its release tarball |
| `--authkey <key>` | a Tailscale auth key, for a machine nobody can sign in from interactively (or `TS_AUTHKEY`) |
| `--pool-key-<provider>` | set or replace Cohort's key for `anthropic`, `openai`, `gemini` or `deepseek` ([section 8](#8-cohort-agents-the-agent-pool)) |
| `--ai-model <provider>/<model>` | the model Cohort AI answers on ([Cohort AI's model](#cohort-ais-model)) |
| `--google-app` | set or replace Cohort's app with Google ([section 9](#9-cloud-connections-google-drive)) |
| `--yes` | take every default, ask nothing |
| `--status`, `--restart`, `--stop`, `--clear-db` | look after a hub already set up ([section 7](#7-operating-it)); one at a time |

A key and a secret are typed at the terminal, never shown and never taken
on the command line, so they stay out of the shell's history.

The script does not keep running. It sets up these things and exits, and
from then on the machine keeps them going, across reboots too:

| What | Kept running by | After a reboot | Check it with |
|---|---|---|---|
| The hub, `cohort-hub@<hub>` | systemd; restarted within 5 s if it stops | Starts on its own | `systemctl status cohort-hub@<hub>` |
| The agent pool, `cohort-agent-pool@<hub>` (if set up) | systemd; restarted within 5 s if it stops, and with the hub | Starts on its own, after the hub | `systemctl status cohort-agent-pool@<hub>` |
| The Cloudflare tunnel and Caddy | `cloudflared` and `caddy`, both systemd services | Publish again on their own | `systemctl status cloudflared caddy` |
| The nightly backup | a systemd timer | Carries on | `systemctl list-timers cohort-hub-backup@*` |

Nothing is started by hand and no terminal stays open. `<hub>` is the
hub's name in lower case, as `ls /etc/cohort/` lists it: a hub named
MyHub is `myhub`. With Funnel instead, `tailscaled` takes the tunnel's
place in the table (`tailscale funnel status`); with Caddy on a public
address, `caddy` alone.

What it cannot do for you: for a tunnel, create it and its route in the
Cloudflare dashboard ([section 4A](#4a-publish-it-from-a-home-machine-a-cloudflare-tunnel);
the script asks for the tunnel's token and prints the route to add); for
Funnel, sign the machine in to Tailscale (it prints the link, or takes
`--authkey`) and turn on HTTPS certificates and Funnel for your tailnet
(Tailscale prints the link); for Caddy, point a DNS name at the server.

The rest of this guide is what the script does, step by step, for anyone
setting a hub up by hand or wanting to know what is on the machine.

## 1. Choose where it runs

| | A. At home or in the office, with a domain | B. At home or in the office, no domain | C. A server with a public address |
|---|---|---|---|
| Example | A Linux machine on your home network | The same, to try Cohort out | A small cloud server, a company data centre |
| Published by | [A Cloudflare tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) | [Tailscale Funnel](https://tailscale.com/kb/1223/funnel) | [Caddy](https://caddyserver.com) |
| Router changes | None. The machine connects out. | None. The machine connects out. | Ports 80 and 443 open to the server |
| Works without a public IP | Yes | Yes | Needs one |
| Where HTTPS ends | At Cloudflare's nearest edge, which reads the traffic | On your machine. Funnel relays traffic still encrypted. | On your server |
| Address | A name in your domain, such as `https://hub.example.com` | `https://<machine>.<tailnet>.ts.net` | Your own domain |
| Speed | Cloudflare's edge in your region | Through a Tailscale relay, which may be far away and slow | Your server's |
| Cost | Free, and a domain | Free | The server, and a domain |
| Best for | A pilot run from your own machine | Trying Cohort out, demos | Pilot teams who depend on it |

Many home connections share one public IPv4 address between customers
(carrier-grade NAT), which rules out port forwarding. Options A and B do
not care. Funnel relays a machine it cannot reach directly through
Tailscale's nearest relay, which can be in another country: a TLS handshake
of ten seconds or more has been measured on a line relayed to another
continent. A tunnel connects to Cloudflare's edges in the machine's own
region. To see which kind of line a machine is on, compare

```sh
curl -4 ifconfig.me
```

with the WAN address on the router's status page. Different addresses, or
a WAN address in `100.64.0.0/10` or `10.0.0.0/8`, mean carrier-grade NAT.

## 2. Get the binaries

Check the machine's architecture first:

```sh
uname -m
```

Releases carry the hub for x86_64. Take
`cohort-hub_<version>_linux-x86_64.tar.gz` and `SHA256SUMS` from the [latest release](/releases), then

```sh
sha256sum -c SHA256SUMS --ignore-missing
tar -xzf cohort-hub_<version>_linux-x86_64.tar.gz
```

The tarball carries two binaries: `cohort-hub`, the hub, and
`cohort-agent-pool`, the agent pool ([section 8](#8-cohort-agents-the-agent-pool)),
with the setup script and a `README.txt`. Install the binaries where the
services will run them, one directory per version so an upgrade is a link
change:

```sh
sudo mkdir -p /opt/cohort-hub/<version>
sudo cp cohort-hub_<version>_linux-<arch>/cohort-hub /opt/cohort-hub/<version>/
sudo cp cohort-hub_<version>_linux-<arch>/cohort-agent-pool /opt/cohort-hub/<version>/
sudo ln -sfn /opt/cohort-hub/<version> /opt/cohort-hub/current
```

The hub also reads files for what the web app shares
([The store](#the-store-what-the-web-app-shares)): it needs `tesseract`,
poppler's `pdftotext` and `pdftoppm`, and `tshark` on the machine. On
Ubuntu and Debian:

```sh
sudo apt install tesseract-ocr poppler-utils tshark
```

The script installs them, with `curl`, `jq`, `sqlite3` and `tar`.

## 3. Run it as a service

One hub is one systemd instance, named after it: `cohort-hub@myhub`. More
hubs on the same machine are more instances, each with its own port,
database and log directory.

A user for it, and its directories:

```sh
sudo useradd --system --home-dir /var/lib/cohort --shell /usr/sbin/nologin cohort
sudo mkdir -p /var/lib/cohort/myhub /var/log/cohort/myhub /etc/cohort
sudo chown cohort:cohort /var/lib/cohort/myhub /var/log/cohort/myhub
sudo chmod 0750 /var/lib/cohort/myhub
```

Its settings, `/etc/cohort/myhub.env`:

```ini
COHORT_BIND=127.0.0.1:7410
COHORT_DB=/var/lib/cohort/myhub/cohort.db
COHORT_STORE=/var/lib/cohort/myhub/store
COHORT_STORE_KEY=/var/lib/cohort/myhub/store.key
COHORT_LOG_DIR=/var/log/cohort/myhub
COHORT_NAME="MyHub"
```

Only root and the service read it:

```sh
sudo chown root:cohort /etc/cohort/myhub.env
sudo chmod 0640 /etc/cohort/myhub.env
```

What each setting does:

| Setting | Value here | Why |
|---|---|---|
| `COHORT_BIND` | `127.0.0.1:7410` | Loopback only: nothing reaches the hub except what publishes it (Caddy, Funnel) on the same machine. |
| `COHORT_DB` | under `/var/lib/cohort/<hub>` | The one file that is the hub's state. Back it up ([section 7](#7-operating-it)). |
| `COHORT_STORE`, `COHORT_STORE_KEY` | under `/var/lib/cohort/<hub>` | What the web app shares, sealed, and the key that opens it ([The store](#the-store-what-the-web-app-shares)). |
| `COHORT_LOG_DIR` | under `/var/log/cohort/<hub>` | `hub.log`, truncated on every start. The same lines go to the journal. |
| `COHORT_NAME` | what people call it | Up to 48 characters. |
| `COHORT_ALLOWED_ORIGINS` | not set | The default already allows the desktop app on every platform. |

The unit, `/etc/systemd/system/cohort-hub@.service`:

```ini
[Unit]
Description=Cohort hub (%i)
After=network-online.target
Wants=network-online.target

[Service]
User=cohort
Group=cohort
EnvironmentFile=/etc/cohort/%i.env
EnvironmentFile=-/etc/cohort/connector/%i.env
ExecStart=/opt/cohort-hub/current/cohort-hub
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/cohort/%i /var/log/cohort/%i

[Install]
WantedBy=multi-user.target
```

The second `EnvironmentFile`, optional (the `-`), holds the cloud
connections' settings ([section 9](#9-cloud-connections-google-drive)).

Start it, and have it start with the machine:

```sh
sudo systemctl daemon-reload
sudo systemctl enable --now cohort-hub@myhub
journalctl -u cohort-hub@myhub -n 20
```

The last lines should include

```text
cohort-hub listening bind=127.0.0.1:7410 name=MyHub
```

and on the machine itself

```sh
curl http://127.0.0.1:7410/api/health
```

answers with the hub's name, its version and the largest files it shares,
starting `{"name":"MyHub","version":...`.

## 4A. Publish it from a home machine: a Cloudflare tunnel

The machine keeps a connection open to Cloudflare, and Cloudflare sends
your name's traffic down it. Cloudflare holds the certificate; Caddy, on
loopback, passes each path to the hub, the model gateway or the web app.

1. A domain on Cloudflare: bought there (Domain Registration), or one you
   have with its nameservers moved to Cloudflare. A domain new to
   Cloudflare can take up to half an hour for its certificate.

2. In the Cloudflare dashboard, Networking -> Tunnels -> Create a tunnel,
   of type cloudflared. Its install command ends in the tunnel's token
   (`eyJ...`). The script asks for that token, keeps it in
   `/etc/cloudflared/token` (root alone) and runs `cloudflared` as a
   service reading it from there:

   ```sh
   sudo ./setup-and-host-cohort-hub.sh --publish cloudflare --domain hub.example.com
   ```

   A tunnel already running on the machine (`systemctl status
   cloudflared`, from the dashboard's own install command) is kept as it
   is, and nothing is asked.

3. The tunnel's route: Networking -> Tunnels -> the tunnel -> Routes -> Add
   route, a published application:

   | Field | Value |
   |---|---|
   | Hostname | `hub` in `example.com` |
   | Path | empty |
   | Service | `HTTP`, `127.0.0.1:7430` |

   7430 is the hub's port plus 20, where Caddy answers the tunnel on
   loopback; the script prints the route with its own port.

`https://hub.example.com` is the hub's address from now on. What the
script writes for Caddy, `/etc/caddy/cohort-<hub>.caddy`:

```text
http://:7430 {
    bind 127.0.0.1
    import /etc/caddy/cohort-<hub>.d/*.caddy
    handle_path /model-gateway/* {
        reverse_proxy 127.0.0.1:7420
    }
    handle {
        reverse_proxy 127.0.0.1:7410
    }
}
```

The `/model-gateway` part is there only with the agent pool.
`/etc/caddy/Caddyfile` imports every `cohort-*.caddy` (the script adds the
line `import /etc/caddy/cohort-*.caddy`), and the web app's setup lays its
part, `/app`, into `cohort-<hub>.d/`. The tunnel passes WebSockets and the
event stream through as they are.

To stop publishing: `sudo systemctl disable --now cloudflared`, or delete
the route.

## 4B. Publish it from a home machine with no domain: Tailscale Funnel

Funnel gives the machine a public HTTPS address and relays connections to
it. The certificate lives on the machine and the relay cannot read the
traffic.

1. Install Tailscale and sign in:

   ```sh
   curl -fsSL https://tailscale.com/install.sh | sh
   sudo tailscale up
   ```

2. In the [Tailscale admin console](https://login.tailscale.com/admin/dns),
   turn on MagicDNS and HTTPS Certificates. Funnel itself is allowed per
   machine in the access controls; the next step prints a link to allow it
   if it is not yet.

3. Publish the hub's port, in the background so it outlives the terminal
   and comes back after a reboot:

   ```sh
   sudo tailscale funnel --bg 7410
   ```

4. It prints the address, and so does

   ```sh
   tailscale funnel status
   ```

   `https://<machine>.<tailnet>.ts.net` is the hub's address from now on.

Funnel publishes on port 443 and passes WebSockets and the event stream
through as they are. Its bandwidth is limited by Tailscale; window
mirroring is the heavy part ([section 7](#7-operating-it)), and if it
stalls through Funnel, that is the point to move the hub to option A or C.

With the agent pool ([section 8](#8-cohort-agents-the-agent-pool)), its
model gateway is published beside the hub, at `/model-gateway` on the same
address:

```sh
sudo tailscale funnel --bg --set-path=/model-gateway http://127.0.0.1:7420
```

To stop publishing: `sudo tailscale funnel reset`.

Funnel publishes on ports 443, 8443 and 10000 only, so one machine carries
one hub on the plain address. A second hub on the same machine goes on
another of those ports (`sudo tailscale funnel --bg --https=8443 7411`),
and its address carries the port.

## 4C. Publish it from a server with a public address: Caddy

Caddy obtains and renews the certificate on its own and passes WebSockets
and the event stream through without extra settings.

1. Point a DNS name at the server (an `A` record, and `AAAA` for IPv6),
   and open ports 80 and 443 to it.

2. [Install Caddy](https://caddyserver.com/docs/install) from its package
   repository, so it runs as a service.

3. One file per hub, `/etc/caddy/cohort-<hub>.caddy`, which
   `/etc/caddy/Caddyfile` imports with the line
   `import /etc/caddy/cohort-*.caddy`:

   ```text
   hub.example.com {
       reverse_proxy 127.0.0.1:7410
   }
   ```

   With the agent pool ([section 8](#8-cohort-agents-the-agent-pool)), its
   model gateway goes under `/model-gateway` and the hub takes everything
   else:

   ```text
   hub.example.com {
       handle_path /model-gateway/* {
           reverse_proxy 127.0.0.1:7420
       }
       handle {
           reverse_proxy 127.0.0.1:7410
       }
   }
   ```

4. `sudo systemctl reload caddy`

`https://hub.example.com` is the hub's address. Ports 7410 and 7420 stay
closed to the outside; only Caddy talks to them.

## 5. Check it from outside

From a device that is not on the hub's network (a phone on mobile data is
the simplest), open

```text
https://<the address>/api/health
```

It must answer the name, over HTTPS with no certificate warning. If it
does not, the rest will not work either.

## 6. Connect the apps

- **The desktop app reaches Cohort's own hub.** It has Cohort's hub built
  in and asks nobody for an address. People reach your hub in two ways:
  - **The web app**, published beside your hub
    ([Host the web app](/docs/hosting/web-app/)). It talks to the hub it
    is served from, so `https://hub.example.com/app/` is your hub's Cohort
    in any browser.
  - **The `cohort` command**, signed in to your hub:

    ```sh
    cohort login --hub https://hub.example.com
    ```

    The sign-in link it prints opens your hub's web app; without one,
    `cohort login --hub https://hub.example.com --password` signs in at
    the terminal. `cohort register --hub https://hub.example.com --email
    alex@example.com --username alex` makes a first account. A machine
    keeps the hub it signed in to, so `cohort serve enable` then serves it
    there, and the one-line installer from [Install](/docs/install/) keeps
    a sign-in already made. More in [The cohort command](/docs/cli/).
- **Every app uses the one public address**, including machines on the
  same network as the hub. That tests the path your users take.
- An account and its sign-in belong to the hub that issued them. A
  machine moved from one hub to another signs in again there.
- What to hand a new person: the web app's address, or the command above.
  A link into a collaboration is what its host shares with them.

### Who gets in

Signing up is open, as on any service: a person creates their own account
with an email and a username, and signs in with a passkey, with Google
(where the hub has Cohort's app with Google,
[section 9](#9-cloud-connections-google-drive)) or with a password. What
they can see is decided by collaborations. A collaboration is where people
work together, always shared; an account in no collaboration sees nothing
of anyone, and a person is known to another only through a collaboration
they are both in.

A person gets into someone's collaboration in one of two ways, both its
host's to give:

- **A collaboration link.** It may expire and may have a use limit, its
  host revokes it at any time, and each membership records the link that
  made it, so a link that went further than it should is traced and ended.
- **Named by username or email**, a member at once. An address with no
  account yet waits as a link bound to that address.

Leaving a collaboration, or being removed from one, ends every share the
person held or gave there, and what they placed in it leaves with them.

This matters most on a hub the internet reaches. Its address does not stay
secret: every HTTPS certificate is logged in public, and a `ts.net` name or
a new domain is found by scanners that read those logs, so anyone may sign
up. What they find is their own empty Overview until someone shares a
collaboration with them.

## 7. Operating it

**Upgrading.** Run the script again. By hand: install the new version
beside the old one, move the link, restart:

```sh
sudo ln -sfn /opt/cohort-hub/<new version> /opt/cohort-hub/current
sudo systemctl restart cohort-hub@myhub
```

The app and the hub come from the same release; upgrade the hub when a
release is published and ask people to update the app.

There is no migration history. Before upgrading a hub people rely on,
read the release's notes for a change to the hub's database. If one
needs it, the database
has to be deleted and recreated, which removes every account and
collaboration on it: schedule that with the people who use it, never do it
silently.

**Backups.** The database is one file; SQLite's own backup copies it
safely while the hub runs. The script installs a nightly systemd timer
that does this as the `cohort` user and keeps two weeks, and copies the
store beside it. By hand, create `/var/backups/cohort` owned by `cohort`,
then `/etc/systemd/system/cohort-hub-backup@.service`:

```ini
[Unit]
Description=Back up the Cohort hub database (%i)

[Service]
Type=oneshot
User=cohort
Group=cohort
ExecStart=/bin/sh -c 'sqlite3 /var/lib/cohort/%i/cohort.db ".backup /var/backups/cohort/%i-$$(date +%%F).db" && find /var/backups/cohort -name "%i-*.db" -mtime +14 -delete'
ExecStart=/bin/sh -c 'if [ -d /var/lib/cohort/%i/store ]; then rm -rf /var/backups/cohort/%i-store.new && cp -a /var/lib/cohort/%i/store /var/backups/cohort/%i-store.new && rm -rf /var/backups/cohort/%i-store && mv /var/backups/cohort/%i-store.new /var/backups/cohort/%i-store; fi'
```

and `/etc/systemd/system/cohort-hub-backup@.timer`:

```ini
[Unit]
Description=Nightly backup of the Cohort hub database (%i)

[Timer]
OnCalendar=*-*-* 03:30:00
Persistent=true

[Install]
WantedBy=timers.target
```

then `sudo systemctl enable --now cohort-hub-backup@myhub.timer`.
Restoring is stopping the hub, copying a backup over `cohort.db`, and
starting it. File contents are never in the database: what a desktop app
serves passes through the hub, kept in memory a while to serve again.

**Status.** `sudo ./setup-and-host-cohort-hub.sh --status` shows, for
every hub on the machine (or the one `--name` gives): whether its service
runs and starts at boot, the version installed, whether it answers on its
port, its database with how many accounts and collaborations it holds,
where its logs are, its agent pool ([section 8](#8-cohort-agents-the-agent-pool)),
whether Google Drive is offered, how it is published and whether its
public address answers, its backups and when the next one runs, and its
latest log lines. It only reads.

**Restarting.** `sudo ./setup-and-host-cohort-hub.sh --restart` restarts
the hub and what publishes it (`cloudflared` and Caddy for a tunnel, `tailscaled` for Funnel, or Caddy),
then waits until the hub answers on its port and at its public address,
and says so. It is the one command for a hub that runs but cannot be
reached: after a short network drop Tailscale can keep its tailnet and
still lose Funnel, and apps then fail with a TLS error while `--status`
shows the service running; only a restart of `tailscaled` brings Funnel
back. It leaves whether the hub starts at boot as it was. The agent pool
restarts with the hub. By hand:
`sudo systemctl restart cohort-hub@myhub caddy cloudflared` (with Funnel,
`tailscaled` in place of the last two).

**Stopping.** `sudo ./setup-and-host-cohort-hub.sh --stop` stops the hub
and its agent pool and keeps them from starting at boot. Nothing is
deleted; apps reaching it get an error until it runs again, and running
the script again starts both. By hand:
`sudo systemctl disable --now cohort-agent-pool@myhub cohort-hub@myhub`.

**Clearing the database.** `sudo ./setup-and-host-cohort-hub.sh --clear-db`
deletes the hub's database (every account and collaboration on it) and its
store, and starts the hub again empty. It is strict on purpose: it shows
how many accounts and collaborations would go, asks you to type the hub's
name every time (`--yes` does not skip that), and refuses to run without a
terminal. The nightly backups are kept, so a mistake is undone by stopping
the hub and copying a backup back over `cohort.db`. After a change to the
schema the binary has to be new before the database is: stop the hub,
clear the database, then run the script to build and start it. The agent
pool's account was on the database too: the script makes it again on the
empty hub and restarts the pool with it, and the agents the pool ran are
gone with everything else.

**Logs.** `journalctl -u cohort-hub@myhub`, or
`/var/log/cohort/myhub/hub.log` for the current run. `hub.log` starts
empty on every start; copy it aside before restarting if it still matters.
`RUST_LOG` in the hub's settings file changes what is logged:
`cohort_hub=info,tower_http=debug,sqlx=warn` adds every request's latency
and any statement over a second.

**Capacity.** Each person watching a mirrored window gets their own stream
out of the hub, up to about 4 Mbit/s each. Three people on one window can
use 12 Mbit/s of the hub machine's upload. On a home line, try a mirror
with the number of people watching you expect before a demo.

### The store: what the web app shares

A browser has no machine to serve a file from, so a file or folder shared
from the web app is uploaded to the hub, which keeps it sealed in its store
and serves it in its holder's place, under the same shares and masks.

- **Where:** `COHORT_STORE` (the script sets `/var/lib/cohort/<hub>/store`)
  and its key `COHORT_STORE_KEY` (`/var/lib/cohort/<hub>/store.key`, made
  on the first start). Back the key up somewhere apart from the backups:
  without it the store cannot be read again, and with it beside the store
  a stolen backup reads everything.
- **Limits:** `COHORT_STORE_QUOTA_MB` (500) per person and
  `COHORT_STORE_DAYS` (30): a copy is deleted that long after its upload.
  The share stays; opening it after that asks its holder to upload it
  again, from **Upload again** on the web app's Overview.
- **What it needs:** `tesseract` (text in images), poppler's `pdftotext`
  and `pdftoppm` (a PDF's pages under a mask that hides something) and
  `tshark` (a packet capture read as its packets). The script installs
  them; a hub without them refuses those opens with the reason, never
  serves them unmasked.
- **Backups:** the nightly timer copies the store beside the database,
  never its key. `--clear-db` empties the store with the database.

## 8. Cohort agents: the agent pool

A Cohort agent is an AI agent that runs on Cohort's models and is paid for
by Cohort's own key with the model provider. The people using it never
need a key of their own. The agent pool is the service that makes this
work. It is a second program, `cohort-agent-pool`, that runs beside the
hub on the same machine, and it has three jobs:

1. **It runs agents for people in the web app.** The web app has no
   machine of its own to run an agent on, so the pool runs it here.
2. **It is the model gateway for the desktop app.** A Cohort agent made in
   the desktop app runs on that person's computer, but its calls to the
   model go through the gateway. The gateway checks the agent with the
   hub, puts Cohort's key on the call and passes it to the provider. So
   Cohort's key never leaves this machine.
3. **It answers Cohort AI.** [Cohort AI](/docs/cohort-ai/) is Cohort's own
   helper for small steps in the app, such as turning "nginx errors since
   this morning" into a log's command (the sparkle button). Each task is
   one short call to a small, cheap model, with no tools. People never use
   their own agents for it, and each person may ask 20 times a minute and
   300 times a day. Nothing of what they type or what comes back is kept
   or logged.

The hub itself never calls a model and never sees a key. Without the pool,
everything else works; New agent just says "No Cohort agent is available
now", and in the desktop app people can still make agents with their own
keys under **Advanced**. More on agents in [Agents](/docs/agents/).

### What you need

**An API key from each model provider you want to offer,** made under the
account that should pay for it. For Anthropic, that is an API key from the
[Anthropic Console](https://console.anthropic.com). Two suggestions:

- Make a new key just for the pool. Its spending then shows on its own,
  and it can be revoked without breaking anything else.
- Set a spending limit on it in the provider's console. The pool has no
  usage limits of its own yet, so the provider's limit is the only
  ceiling.

### What the script does

The first time the script runs at a terminal, it asks for Cohort's
Anthropic API key, and then which models to offer (Claude Opus 5.5,
Claude Sonnet 5.5 and Claude Haiku 5.5 unless you name others). Press
Enter at the key to set the hub up without the pool; any later run at a
terminal asks again. With a key, the script:

1. Makes an account on the hub for Cohort itself, `cohort-operator`, which
   the pool signs in as. Its password is long and random and kept on this
   machine for the script alone. Nobody types it, and the account is in no
   collaboration, so nobody sees it.
2. Writes the pool's settings, with the keys, to
   `/etc/cohort/agent-pool/<hub>.env`. Only root reads this file.
3. Installs and starts `cohort-agent-pool@<hub>`. It starts after the hub
   and restarts with it.
4. Publishes the model gateway at `<the hub's address>/model-gateway`,
   beside the hub, with the tunnel's Caddy, Funnel or Caddy.
5. Checks that the pool registered with the hub, and that the gateway
   answers at its public address.

Nothing on the apps' side needs setting up. Once the pool is up, New agent
offers its models by their names.

### Adding a provider, or replacing a key

Run the script again with the provider's option, and it asks for the key
and the models to offer:

```sh
sudo ./setup-and-host-cohort-hub.sh --pool-key-openai
```

The providers are `anthropic`, `openai`, `gemini` and `deepseek`. Each has
a list of models the script offers when you press Enter, or you type the
model ids yourself, comma-separated:

| Provider | Models offered when you press Enter |
|---|---|
| `anthropic` | `claude-opus-5-5,claude-sonnet-5-5,claude-haiku-5-5` |
| `openai` | `gpt-6-astra,gpt-6.1-sol,gpt-6-luna` |
| `gemini` | `gemini-4-argon,gemini-3.8-flash` |
| `deepseek` | `deepseek-v4-pro,deepseek-flash` |

The pool talks to each provider in its own format: Anthropic's Messages,
OpenAI's Responses API, and the Chat Completions format Gemini and
DeepSeek offer. The key is typed at the terminal and never shown, never
taken on the command line, so it stays out of the shell's history. The
same option replaces a key: give it again with the new key. Afterwards,
revoke the old key in that provider's console; until then both work.

This runs the whole setup again, as an upgrade does: the hub and the pool
restart for a few seconds. While they do, an agent in the middle of a turn
stops and says so, and picks up again at its next instruction. Its
conversation is kept.

### Cohort AI's model

Unless you say otherwise, Cohort AI uses the small model of the first
provider the pool has a key for: Claude Haiku 5.5 for Anthropic, Gemini
3.5 Flash-Lite for Gemini, DeepSeek V4.1 Flash for DeepSeek. OpenAI has
no small model named, so with an OpenAI key alone, say which. To choose
another, name the provider and the model id:

```sh
sudo ./setup-and-host-cohort-hub.sh --ai-model anthropic/claude-haiku-4-5
```

The provider needs a key in the pool. `--status` shows the model in use
and whether Cohort AI is offered; the pool's log says
`cohort ai: answering on ...` when it starts, and one line per task with
its time (never its words).

### Changing the settings by hand

Every setting is a line in `/etc/cohort/agent-pool/<hub>.env`. Change it,
then restart the pool:

```sh
sudo systemctl restart cohort-agent-pool@<hub>
```

| Setting | What it is |
|---|---|
| `COHORT_AGENT_POOL_KEY_<PROVIDER>` | Cohort's key for that provider, such as `COHORT_AGENT_POOL_KEY_ANTHROPIC` |
| `COHORT_AGENT_POOL_MODELS_<PROVIDER>` | The models offered from it: their ids, comma-separated |
| `COHORT_AGENT_POOL_CAPACITY` | How many agents the pool runs at once (4) |
| `COHORT_AGENT_POOL_AI_MODEL` | Cohort AI's model, `<provider>/<model>`; unset, the small model of the first provider with a key |
| `COHORT_AGENT_POOL_GATEWAY_BIND` | Where the gateway listens: loopback, the hub's port plus 10 (7420) |
| `COHORT_AGENT_POOL_GATEWAY_URL` | The gateway's public address, which the hub hands to the apps |
| `COHORT_AGENT_POOL_HUB`, `COHORT_AGENT_POOL_TOKEN`, `COHORT_AGENT_POOL_LABEL`, `COHORT_HOME` | How the pool reaches the hub and signs in, its name, and where it keeps its files. The script keeps these right |

To stop offering a provider, delete its two lines and restart the pool. A
model id the pool does not know by name still works, and is shown by its
id.

### Where things are

| What | Where |
|---|---|
| The service | `cohort-agent-pool@<hub>`, as the `cohort` user |
| Its settings, with the keys | `/etc/cohort/agent-pool/<hub>.env`, root alone |
| Cohort's account password | `/etc/cohort/agent-pool/<hub>.operator`, root alone |
| Its files: the agents it runs, their conversations | `/var/lib/cohort-agent-pool/<hub>` |
| Its log | `/var/log/cohort/<hub>/agent-pool.log`, beside `hub.log`, and `journalctl -u cohort-agent-pool@<hub>` |

`--status` shows whether the pool runs, the models it offers, which
providers have a key, and whether the gateway answers at its address.

### Setting it up by hand

With the binaries installed ([section 2](#2-get-the-binaries)), write the
settings file above (0600, owned by root), make
`/var/lib/cohort-agent-pool/<hub>` owned by `cohort`, publish the gateway
(sections 4A to 4C), and add
`/etc/systemd/system/cohort-agent-pool@.service`:

```ini
[Unit]
Description=Cohort agent pool (%i)
After=network-online.target cohort-hub@%i.service
Wants=network-online.target
PartOf=cohort-hub@%i.service

[Service]
User=cohort
Group=cohort
EnvironmentFile=/etc/cohort/agent-pool/%i.env
ExecStart=/opt/cohort-hub/current/cohort-agent-pool
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/cohort-agent-pool/%i /var/log/cohort/%i

[Install]
WantedBy=multi-user.target
```

then `sudo systemctl enable --now cohort-agent-pool@myhub`. The token it
signs in with is a sign-in of an account on the hub with no device, made
by the pool binary itself:

```sh
cohort-agent-pool sign-in --hub URL --username NAME --password-file FILE
```

prints it (`--register --email ADDRESS` makes the account first,
`--full-name` names it, `--label` names the sign-in). A password never
reaches the hub: the binary turns it into what proves it, as every client
of Cohort's does.

## 9. Cloud connections: Google Drive

A person connects their Google Drive to Cohort from **Add source** (the
+ beside Sources in the sidebar), in any app (the command line:
`cohort connect gdrive`). The hub's connector runs every cloud connection:
Google's sign-in page sends the person's browser back to the hub, which
keeps the lasting sign-in sealed and hands no app a token. For that the hub
needs Cohort's app with Google and its own public address. The same app
lets people sign in with Google.

### Cohort's app with Google

In the [Google Cloud console](https://console.cloud.google.com/), signed in
with the account that is to own the app, with the project chosen in the
picker at the top (checked against the console on 7 November 2026):

1. **The Drive API.** Menu > APIs and services > Library, search for
   **Google Drive API**, open it and click **Enable**. It is then listed
   under APIs and services > Enabled APIs and services.
2. **The consent screen.** Menu > Google Auth platform > Branding. On a
   project where it was never set up the page says "Google Auth platform
   not configured yet": click **Get Started** and go through it:
   - App Information: App name **Cohort**, a User support email. Next.
   - Audience: **External**. Next.
   - Contact Information: an email address for Google's notices. Next.
   - Finish: tick "I agree to the Google API Services: User Data
     Policy", **Continue**, then **Create**.

   On a project set up before, the same parts are edited in place on
   Branding and Audience. Then on Branding, under **Authorized domains**,
   add the hub's domain (`example.com` for `hub.example.com`) and
   **Save**.
3. **Who may sign in while it is in Testing.** Google Auth platform >
   Audience > Test users > **Add users**: every Google account that will
   connect its Drive (up to 100), then **Save**. A test user's sign-in
   lasts 7 days, after which Cohort asks them to sign in again.
4. **What Cohort may do.** Google Auth platform > Data Access > **Add or
   remove scopes**: tick `.../auth/drive.readonly` (filter for it; it is
   listed among the restricted scopes), since Cohort reads a Drive and
   never changes it, then **Update** and **Save**.
5. **The client.** Google Auth platform > Clients > **Create client**:
   - Application type **Web application**, a Name (Cohort hub; only the
     console shows it).
   - Authorized JavaScript origins: none.
   - Authorized redirect URIs > **Add URI**:

     ```text
     https://<the hub's address>/api/oauth/gdrive/callback
     ```

     for example `https://hub.example.com/api/oauth/gdrive/callback`.
     Add a second for signing in with Google:

     ```text
     https://<the hub's address>/api/auth/google/callback
     ```

     Sign-in asks only `openid`, `email` and `profile`, which need no
     scope added in step 4 and no review.
   - Leave "Use this client for an AI-powered agent" unticked.
   - **Create**.

   The next screen shows the **client ID and the client secret**: copy
   both now, or download the JSON. Google shows a secret only at this
   moment; a lost one is not shown again, and the way back is the
   client's page, Add secret, then disabling the old one.

The same steps are reached through APIs and services > Credentials >
Create credentials > OAuth client ID (choosing the Google Drive API and
**User data** where it asks); Google Auth platform is where Google
documents them. A client unused for six months is deleted by Google
(restorable for 30 days after).

Then, on the hub's machine:

```sh
sudo ./setup-and-host-cohort-hub.sh --google-app
```

which asks for the client id and secret at the terminal (never on the
command line), keeps them in `/etc/cohort/connector/<hub>.env` (root
alone), and restarts the hub. `--status` says whether Google Drive is
offered and, read as the operator, how its sign-ins and calls are going.

Before Cohort is open to anyone outside the test users, Google verifies
the app: a verified domain, a home page and a privacy policy on it, and,
for `drive.readonly`, a yearly security assessment.

### What the hub keeps

| What | Where |
|---|---|
| Cohort's app with Google, the hub's public address, the operator | `/etc/cohort/connector/<hub>.env` (0600 root), read by the unit as a second `EnvironmentFile` |
| The key the sign-ins are sealed with | `/var/lib/cohort/<hub>/connector.key` (0600), made on the first start, never in a backup |
| Each connection's lasting sign-in | the database, sealed with that key |

The variables are `COHORT_PUBLIC_URL`, `COHORT_GOOGLE_CLIENT_ID`,
`COHORT_GOOGLE_CLIENT_SECRET`, `COHORT_CONNECTOR_KEY` and
`COHORT_OPERATOR`; with no Google app, or no public address, Google Drive
is not offered.

### What developers read

Every call the connector makes to Google is counted and logged, with
nothing of a person's files or address in it: one line per failure,
sign-in and connection in `hub.log` (target `cohort_hub::connector`), a
summary line every 15 minutes, and the figures (calls, failures by class,
median, 95th percentile and slowest times, bytes, sign-ins started,
finished, failed and abandoned) for the operator (`COHORT_OPERATOR`,
`cohort-operator` as the script sets it) at `GET /api/operator/connector`
and `cohort operator connector`. Google's console shows the project's own
traffic, errors and quota beside them.

## 10. What is protected, and by what

- **In transit:** HTTPS from every app to Cloudflare, Funnel or Caddy.
  With a tunnel, Cloudflare ends HTTPS at its edge and carries the traffic
  to the machine over the tunnel, itself encrypted: Cloudflare can read
  it, as any proxy holding the certificate can. With Funnel, the relay
  forwards the encrypted connection and cannot read it. Nothing
  unencrypted leaves the hub machine.
- **Who gets in:** anyone may sign up; what they see is decided by the
  collaborations that let them in ([section 6](#6-connect-the-apps)). A
  person signs in with a passkey, Google or a password, which never
  reaches the hub (only what proves it does), and a new device of theirs
  reads nothing until it is verified. Five wrong passwords in a row
  against one name make the next try wait a minute.
- **What the hub keeps:** accounts, collaborations, messages, the asks and
  shares, and the ledger of who opened what. Never window frames, and no
  file shared from a desktop app: what one serves passes through, held in
  memory to serve again and never written to the database. A file someone
  shares from the web app is the one exception: they upload it, and the
  hub keeps it in its store for 30 days to serve it under its share's mask
  ([The store](#the-store-what-the-web-app-shares)).
- **The store:** each file sealed on disk with AES-256-GCM under a key of
  its own, that key kept only wrapped by the store key. A copy of the
  store, or of a backup, reads nothing without the key. Whoever runs the
  hub machine can read the files: the hub opens one to mask it.
- **What it exposes:** nothing on the machine's network: a tunnel and
  Funnel connect out, and Caddy on a public server listens on 80 and 443
  alone. What they forward to listens on loopback: the hub, the model
  gateway when the agent pool is set up, and with a tunnel, Caddy.
- **Cohort's provider keys:** in one file only root reads, on this
  machine. The hub never holds them, and neither does any app: the gateway
  lets a call through only for a live Cohort agent asking for the model it
  was made with, and puts the key on the call itself.
