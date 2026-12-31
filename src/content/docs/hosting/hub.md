---
title: Host a hub
description: Run your own Cohort hub on a Linux machine and publish it over HTTPS, with the agent pool, the store and Google Drive.
---

This page is for people who run their own Cohort hub. Most people use
Cohort's hub, which is built into every app.

A hub is the server all Cohort apps connect to. It keeps accounts,
collaborations and messages. Files and windows pass through it; it does
not store them.

- One program, `cohort-hub`, and one PostgreSQL 19 database. The hub makes
  its tables there as it starts.
- One port for the API, the event stream, window mirroring and live logs.
- Plain HTTP. On the internet, always put it behind HTTPS.
- Optional: the [agent pool](#the-agent-pool), which runs Cohort agents.

To use Cohort in a browser with your hub, see
[Host the web app](/docs/hosting/web-app/).

## What you need

- A Linux machine with systemd, and `sudo`.
- x86_64 for the release files (`uname -m`). On other machines, run the
  script from a Cohort source tree with `cargo`, or use `--binary`.
- A way to publish over HTTPS: see
  [Choose how to publish](#choose-how-to-publish).
- Optional: a model provider API key ([agent pool](#the-agent-pool)) and a
  Google OAuth client ([Google Drive](#google-drive)).

## Quick setup

1. Download `cohort-hub_<version>_linux-x86_64.tar.gz` and `SHA256SUMS`
   from the [latest release](/releases).
2. Check and unpack it:

   ```sh
   sha256sum -c SHA256SUMS --ignore-missing
   tar -xzf cohort-hub_<version>_linux-x86_64.tar.gz
   cd cohort-hub_<version>_linux-x86_64
   ```

3. Run the script:

   ```sh
   sudo ./setup-and-host-cohort-hub.sh
   ```

4. Answer its questions:

   | Question | Default |
   | --- | --- |
   | Hub name, shown in every app | the machine's host name |
   | How to publish it | `cloudflare` |
   | Public host name (`cloudflare` and `caddy` only) | none |
   | Cloudflare tunnel token (only if no tunnel runs yet) | none |
   | Cohort's Anthropic API key, for the agent pool | Enter skips |
   | Models to offer from Anthropic | `claude-opus-5-5,claude-sonnet-5-5,claude-haiku-5-5` |
   | Google client ID and secret | Enter skips |

   Keys, tokens and secrets are typed at the terminal, never shown and
   never taken on the command line.
5. The script installs everything and prints a summary:

   ```text
      Hub          MyHub
      Address      https://hub.example.com
      Settings     /etc/cohort/myhub.env
      Agent pool   cohort-agent-pool@myhub; model gateway https://hub.example.com/model-gateway
   ```

6. [Check it from outside](#check-it-from-outside).

To upgrade, run the script again. It keeps your settings, installs the
new binary next to the old one (three versions are kept in
`/opt/cohort-hub`) and restarts the hub.

### Script options

| Option | What it does |
| --- | --- |
| `--name <name>` | The hub's name. Up to 48 characters. |
| `--publish <how>` | `cloudflare` (default), `tailscale`, `caddy`, or `none` (loopback only, for your own proxy). |
| `--domain <name>` | The public host name, for `cloudflare` and `caddy`. |
| `--port <port>` | The hub's loopback port. Default `7410`. |
| `--binary <path>` | A `cohort-hub` binary or release tarball. Without it, the script uses the binaries next to it, builds from a source tree with `cargo`, or downloads the latest release. |
| `--authkey <key>` | A Tailscale auth key (or set `TS_AUTHKEY`). |
| `--pool-key-<provider>` | Set or replace a provider key: `anthropic`, `openai`, `gemini`, `deepseek`. See [Add a provider](#add-a-provider-or-replace-a-key). |
| `--ai-model <provider>/<model>` | The [Cohort AI model](#the-cohort-ai-model). |
| `--google-app` | Set or replace the [Google client](#google-drive). |
| `--tell <username>` | The account told in its apps when the hub is [in trouble](#when-the-hub-is-in-trouble). |
| `--yes`, `-y` | Use every default, ask nothing. |
| `--status`, `--restart`, `--stop`, `--clear-db` | [Look after the hub](#look-after-the-hub). One at a time. |
| `--help`, `-h` | List the options. |

```sh
sudo ./setup-and-host-cohort-hub.sh --name MyHub --domain hub.example.com --yes
sudo ./setup-and-host-cohort-hub.sh --publish tailscale
```

### What keeps running

systemd keeps everything running, also after a reboot.

| What | Check with |
| --- | --- |
| The hub, `cohort-hub@<hub>` (restarted within 5 s if it stops) | `systemctl status cohort-hub@<hub>` |
| The agent pool, `cohort-agent-pool@<hub>` (restarts with the hub) | `systemctl status cohort-agent-pool@<hub>` |
| Cloudflare tunnel and Caddy | `systemctl status cloudflared caddy` |
| Tailscale Funnel | `tailscale funnel status` |
| PostgreSQL 19, shared by every hub on the machine | `systemctl status 'postgresql*'` |
| Nightly backup | `systemctl list-timers 'cohort-hub-backup@*'` |

`<hub>` is the name in lower case with dashes between words, as
`ls /etc/cohort/` shows: `MyHub` is `myhub`, `My Hub` is `my-hub`.

## Choose how to publish

| | Cloudflare tunnel | Tailscale Funnel | Caddy |
| --- | --- | --- | --- |
| For | A home or office machine, with a domain | The same, no domain, to try Cohort | A server with a public IP |
| Router changes | None | None | Ports 80 and 443 open |
| HTTPS ends | At Cloudflare, which can read traffic | On your machine | On your server |
| Address | `https://hub.example.com` | `https://<machine>.<tailnet>.ts.net` | `https://hub.example.com` |
| Speed | Good | Can be slow (relay may be far away) | Your server's |
| Cost | Free, plus a domain | Free | Server, plus a domain |

A tunnel and Funnel work without a public IP, also behind carrier-grade
NAT. Funnel can be slow there: we measured TLS handshakes of ten seconds
or more through a relay on another continent. To check your line, compare
`curl -4 ifconfig.me` with your router's WAN address. If they differ, or
the WAN address is in `100.64.0.0/10` or `10.0.0.0/8`, the line uses
carrier-grade NAT.

## Publish with a Cloudflare tunnel

Cloudflare holds the certificate and sends traffic down the tunnel. Caddy
on loopback passes each path to the hub, the model gateway or the web app.

1. Put your domain on Cloudflare. A new domain's certificate can take up
   to 30 minutes.
2. In the Cloudflare dashboard: **Networking**, **Tunnels**,
   **Create a tunnel**, type **cloudflared**. Its install command ends with
   the token (`eyJ...`).
3. Run:

   ```sh
   sudo ./setup-and-host-cohort-hub.sh --publish cloudflare --domain hub.example.com
   ```

   Paste the token (or the whole command) when asked. It is saved in
   `/etc/cloudflared/token`, root only. A tunnel that already runs is kept.
4. Add the route: your tunnel, **Routes**, **Add route**, published
   application. Hostname `hub` in `example.com`, Path empty, Service
   `HTTP` `127.0.0.1:7430` (the hub's port plus 20). The script prints it
   and waits up to 4 minutes for the address to answer.

The script writes `/etc/caddy/cohort-<hub>.caddy` and adds
`import /etc/caddy/cohort-*.caddy` to `/etc/caddy/Caddyfile`:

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

The `/model-gateway` part is only there with the agent pool. The web app
adds its own file to `/etc/caddy/cohort-<hub>.d/`.

To stop: `sudo systemctl disable --now cloudflared`, or delete the route.

## Publish with Tailscale Funnel

The certificate stays on your machine; the relay cannot read the traffic.
With `--publish tailscale` the script does steps 1, 3 and 4.

1. Install Tailscale and sign in:

   ```sh
   curl -fsSL https://tailscale.com/install.sh | sh
   sudo tailscale up
   ```

2. In the [Tailscale admin console](https://login.tailscale.com/admin/dns),
   turn on **MagicDNS** and **HTTPS Certificates**. If Funnel is not
   allowed for the machine, the next step prints a link.
3. Publish the hub:

   ```sh
   sudo tailscale funnel --bg 7410
   ```

4. With the agent pool, publish the gateway too:

   ```sh
   sudo tailscale funnel --bg --set-path=/model-gateway http://127.0.0.1:7420
   ```

`tailscale funnel status` shows the address,
`https://<machine>.<tailnet>.ts.net`.

- Tailscale limits Funnel's bandwidth. If window mirroring stalls, use a
  tunnel or Caddy.
- Funnel uses ports 443, 8443 and 10000 only. A second hub needs another
  one, for example `sudo tailscale funnel --bg --https=8443 7411`.
- To stop: `sudo tailscale funnel reset`.

## Publish with Caddy

Caddy gets and renews the certificate itself. With `--publish caddy` the
script does steps 2 to 4, and opens ports 80 and 443 in `ufw` or
`firewalld` if one is active.

1. Point a DNS name at the server (`A`, and `AAAA` for IPv6), and open
   ports 80 and 443.
2. [Install Caddy](https://caddyserver.com/docs/install) from its package
   repository.
3. Write `/etc/caddy/cohort-<hub>.caddy`, and add
   `import /etc/caddy/cohort-*.caddy` to `/etc/caddy/Caddyfile`:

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

   Without the agent pool, the site is only `reverse_proxy 127.0.0.1:7410`.
4. `sudo systemctl reload caddy`

## Check it from outside

From a device outside your network (a phone on mobile data), open
`https://hub.example.com/api/health`. You should get no certificate
warning and an answer like:

```text
{"name":"MyHub","version":"0.1.17",...
```

If this fails, nothing else will work.

## Connect the apps

The desktop app always uses Cohort's own hub. People reach your hub with:

- **The web app**, published next to the hub
  ([Host the web app](/docs/hosting/web-app/)), at
  `https://hub.example.com/app/`.
- **The `cohort` command:**

  ```sh
  cohort login --hub https://hub.example.com             # asks how
  cohort login --hub https://hub.example.com --code      # approved on a device signed in
  cohort register --hub https://hub.example.com --email alex@example.com --username alex
  ```

  The machine remembers the hub, so `cohort serve enable` serves to it.
  The installer on [Install](/docs/install/) keeps an existing sign-in.
  See [The cohort command](/docs/cli/).

Use the public address everywhere, also inside your network. An account
belongs to the hub that made it; to move a machine to another hub, sign in
again there.

### Who gets in

Anyone can sign up, with a passkey, Google (if set up) or a password. A
new account sees nothing. People see each other only in a shared
collaboration, and only its host lets people in:

- **A collaboration link.** It can expire and have a use limit. The host
  can revoke it. Each membership records its link, so a link that went
  too far can be traced and ended.
- **By username or email.** The person is a member at once. An email with
  no account waits as a link for that address.

When someone leaves or is removed, every share they held or gave there
ends, and their items leave with them.

Your hub's address will not stay secret: HTTPS certificates are listed in
public logs that scanners read. Strangers who sign up see only an empty
Overview.

## Look after the hub

Add `--name` if the machine has more than one hub.

| Task | Command | What it does |
| --- | --- | --- |
| Status | `sudo ./setup-and-host-cohort-hub.sh --status` | Shows service, version, health, database (accounts, collaborations), disk, store, page drawing, clean-up jobs, what is wrong now, logs, agent pool, Cohort AI model, Google Drive, publishing, public address, backups and latest log lines. Changes nothing. Shows every hub unless `--name` is given. |
| Restart | `sudo ./setup-and-host-cohort-hub.sh --restart` | Restarts the hub, the agent pool and what publishes it, then waits until it answers. |
| Stop | `sudo ./setup-and-host-cohort-hub.sh --stop` | Stops the hub and pool, and keeps them from starting at boot. Deletes nothing. Run the script again to start. |
| Upgrade | `sudo ./setup-and-host-cohort-hub.sh` | Installs the new version and restarts. |
| Clear | `sudo ./setup-and-host-cohort-hub.sh --clear-db` | Deletes the database and store, and starts empty. |

**Restart** is the fix when the hub runs but nobody can reach it. After a
network drop, Tailscale can lose Funnel and apps show a TLS error, while
`--status` says the service runs. By hand:
`sudo systemctl restart cohort-hub@myhub caddy cloudflared` (with Funnel:
`tailscaled`).

**Upgrade.** The apps and hub come from the same release; ask people to
update their apps. There are no database migrations. If the release notes
say the database changed, you must clear it, which deletes every account
and collaboration. Agree on it with your users first.

**Clear the database.** It shows what will be deleted, asks you to type
the hub's name (even with `--yes`), and runs only at a terminal. Backups
are kept. After a database change, install the new binary first: stop the
hub, clear the database, then run the script. The script makes the agent
pool's account again; the pool's agents are gone.

**Backups.** Every night at 03:30, as the `cohort` user, the database is
dumped with `pg_dump` to `/var/backups/cohort/<hub>-<date>.dump` (kept two
weeks) and the store kept beside it in `/var/backups/cohort/<hub>-store`
(never its key). On the same disk the store's copy takes no space: each
file has a second name. A backup that would take the last of the disk is
not made, and `--status` says that the last one failed. To restore, stop the hub, load a dump as `postgres`, and start
it (`--clear-db` prints this line with your machine's paths):

```sh
sudo systemctl stop cohort-hub@myhub
sudo runuser -u postgres -- pg_restore --clean --if-exists -h /var/run/postgresql \
  -d cohort_myhub /var/backups/cohort/myhub-<date>.dump
sudo systemctl start cohort-hub@myhub
```

The database never holds file contents.

### When the hub is in trouble

Name one account to be told, once:

```sh
sudo ./setup-and-host-cohort-hub.sh --tell alex
```

Its apps show a card, which goes by itself once the trouble is over.

| Card | What to do |
| --- | --- |
| Hub disk nearly full | Free some space, or add a disk. Nothing is refused yet. |
| Hub disk full | New uploads, Shelf items, copies and large files are refused until there is space. Signing in, sharing, small files and messages go on. |
| Hub clean-up late | A clean-up job keeps failing. `--status` says which and why. |
| Hub store does not match its database | Most stored files are unknown to the database: often a database restored from an old backup. Nothing is deleted meanwhile. |

| Setting | Default | What it is |
| --- | --- | --- |
| `COHORT_DISK_FLOOR_GB` | `10` | GB of free disk under which the hub takes no new files. The card comes at twice that. On a small disk it is a tenth of the disk at most. |
| `COHORT_HUB_TELLS` | none | The username told. `--tell` sets it. |

**Logs.** `journalctl -u cohort-hub@myhub`, or
`/var/log/cohort/myhub/hub.log`. It goes on from one run to the next, and
each start is a line that says `hub started`. At 10 MB it becomes
`hub.log.1`, and five older files are kept. For more detail, set
`RUST_LOG=cohort_hub=info,tower_http=debug,sqlx=warn` in
`/etc/cohort/<hub>.env`: it logs each request's time and any database
statement over a second.

**Bandwidth.** Each viewer of a mirrored window gets up to about
4 Mbit/s from the hub. Three viewers can use 12 Mbit/s of upload. Test on
a home line before a demo.

## The store

Files shared from the web app are uploaded to the hub, kept encrypted in
its store, and served with the same shares and masks.

| Setting | Default | What it is |
| --- | --- | --- |
| `COHORT_STORE` | `store/` in `COHORT_DATA_DIR` | The encrypted files. |
| `COHORT_STORE_KEY` | `store.key` in `COHORT_DATA_DIR` | The key, made on first start. |
| `COHORT_STORE_QUOTA_MB` | `500` | MB one person may keep. |
| `COHORT_STORE_DAYS` | `30` | Days a copy is kept after upload. |

- Back up the store key apart from the backups. Without it the store is
  lost; next to the store, a stolen backup can be read.
- After a copy expires, the share stays. Its holder is asked to upload it
  again from **Upload again** on the web app's Overview.
- The hub needs `tesseract`, poppler's `pdftotext` and `pdftoppm`, and
  `tshark`. The script installs them. Without them, the hub refuses those
  files; it never serves them unmasked.

### Files passing through

A file shared from someone's machine passes through the hub to whoever
opens it. Up to 4 MB is held in memory. A larger file goes to the store's
disk, encrypted with a key that is only in memory, so a restart makes it
unreadable. Changes waiting for a machine that is away are kept encrypted
on the same disk.

| Setting | Default | What it is |
| --- | --- | --- |
| `COHORT_MEMORY_MB` | `2048` | MB of passing files held in memory. |
| `COHORT_SPOOL_GB` | `32` | GB of passing files held on disk. |

- Each person has room of their own: 32 MB in memory and 4 GB on disk. When
  it is full, that person's next file waits its turn. Nobody else waits.
- Leave free disk space for `COHORT_SPOOL_GB` and about 20 GB more. On a
  small disk, set it lower.
- The nightly backup leaves passing files out.

## The agent pool

A Cohort agent runs on Cohort's models, paid by Cohort's provider key, so
people need no key of their own. The pool, `cohort-agent-pool`, runs next
to the hub and has three jobs:

1. **Runs agents for web app users**, who have no machine to run one on.
2. **Is the model gateway for the desktop app.** A desktop Cohort agent's
   model calls go through it. It checks the agent with the hub and adds
   the key, so the key never leaves the hub's machine.
3. **Answers [Cohort AI](/docs/cohort-ai/)**: one short call to a small
   model per task, 20 a minute and 300 a day per person, nothing kept or
   logged.

The hub never calls a model or sees a key. Without the pool, everything
else works; **New agent** says "No Cohort agent is available now", and
desktop users can still use their own keys under **Advanced**. See
[Agents](/docs/agents/).

Use a new key just for the pool, and set a spending limit on it in the
provider's console. The pool has no usage limits of its own yet.

### What the script does

On its first run at a terminal, the script asks for an Anthropic key and
models (Enter skips the pool; it asks again next time). With a key, it:

1. Makes the hub account `cohort-operator` for the pool, with a random
   password kept on this machine. It is in no collaboration.
2. Writes `/etc/cohort/agent-pool/<hub>.env`, root only.
3. Starts `cohort-agent-pool@<hub>`.
4. Publishes the gateway at `<hub address>/model-gateway` (with
   `--publish none`, `http://127.0.0.1:7420`).
5. Checks that the pool registered and the gateway answers.

**New agent** in the apps then offers its models.

### Add a provider or replace a key

```sh
sudo ./setup-and-host-cohort-hub.sh --pool-key-openai
```

It asks for the key and the models (IDs separated by commas). Defaults:

| Provider | Default models |
| --- | --- |
| `anthropic` | `claude-opus-5-5,claude-sonnet-5-5,claude-haiku-5-5` |
| `openai` | `gpt-6-astra,gpt-6.1-sol,gpt-6-luna` |
| `gemini` | `gemini-4-argon,gemini-3.8-flash` |
| `deepseek` | `deepseek-v4-pro,deepseek-flash` |

The pool uses Anthropic's Messages API, OpenAI's Responses API, and Chat
Completions for Gemini and DeepSeek. To replace a key, give the option
again, then revoke the old key with the provider. The hub and pool restart
for a few seconds; an agent in mid-task stops and continues at its next
instruction, with its conversation kept.

### The Cohort AI model

By default, Cohort AI uses the small model of the first provider with a
key: `claude-haiku-5-5` (Anthropic), `gemini-3.5-flash-lite` (Gemini) or
`deepseek-flash` (DeepSeek). OpenAI has none, so with only OpenAI, choose
one. The provider must have a key in the pool:

```sh
sudo ./setup-and-host-cohort-hub.sh --ai-model anthropic/claude-haiku-5-5
```

The pool's log says `cohort ai: answering on ...` at start, then one line
per task with its time, never its words.

### Pool settings

In `/etc/cohort/agent-pool/<hub>.env`. After a change, run
`sudo systemctl restart cohort-agent-pool@<hub>`.

| Setting | What it is |
| --- | --- |
| `COHORT_AGENT_POOL_KEY_<PROVIDER>` | A provider key, for example `COHORT_AGENT_POOL_KEY_ANTHROPIC`. |
| `COHORT_AGENT_POOL_MODELS_<PROVIDER>` | Model IDs from that provider, comma-separated. |
| `COHORT_AGENT_POOL_CAPACITY` | Agents run at once. Default `4`. |
| `COHORT_AGENT_POOL_AI_MODEL` | Cohort AI model, `<provider>/<model>`. |
| `COHORT_AGENT_POOL_GATEWAY_BIND` | Gateway address. Default `127.0.0.1:7420` (hub port plus 10). |
| `COHORT_AGENT_POOL_GATEWAY_URL` | Gateway public address, given to the apps. |
| `COHORT_AGENT_POOL_HUB`, `COHORT_AGENT_POOL_TOKEN`, `COHORT_AGENT_POOL_LABEL`, `COHORT_HOME` | Hub address, sign-in token, name, data folder. Set by the script. |

To stop offering a provider, delete its two lines. An unknown model ID
still works and is shown by its ID.

| Pool file | Where |
| --- | --- |
| Operator password | `/etc/cohort/agent-pool/<hub>.operator`, root only |
| Agents and conversations | `/var/lib/cohort-agent-pool/<hub>` |
| Log | `/var/log/cohort/<hub>/agent-pool.log`, `journalctl -u cohort-agent-pool@<hub>` |

## Google Drive

People connect Drive from **Add data source** (the **+** next to **Data sources**)
or `cohort connect gdrive`. The hub keeps the sign-in encrypted and never
gives an app a token. It needs a public address and a Google OAuth client,
which also enables sign-in with Google.

### Make the Google client

In the [Google Cloud console](https://console.cloud.google.com/), choose
your project (steps checked on 7 November 2026):

1. **APIs and services**, **Library**: enable **Google Drive API**.
2. **Google Auth platform**, **Branding**, **Get Started** (if not set up
   yet): app name **Cohort**, a support email, Audience **External**, a
   contact email, agree to the User Data Policy, **Create**. Then under
   **Authorized domains** add `example.com` and **Save**.
3. **Audience**, **Test users**, **Add users**: every Google account that
   will connect (up to 100). In testing, a sign-in lasts 7 days.
4. **Data Access**, **Add or remove scopes**: tick
   `.../auth/drive.readonly` (a restricted scope; use the filter),
   **Update**, **Save**.
5. **Clients**, **Create client**: type **Web application**, any name, no
   JavaScript origins, and these redirect URIs:

   ```text
   https://hub.example.com/api/oauth/gdrive/callback
   https://hub.example.com/api/auth/google/callback
   ```

   The second is for sign-in with Google (`openid`, `email`, `profile`;
   no extra scope or review). Leave "Use this client for an AI-powered
   agent" unticked. **Create**, then copy the client ID and secret now:
   Google shows the secret once. If lost, use **Add secret** on the client
   and disable the old one.

Google deletes a client unused for six months (restorable for 30 days).
Before people outside your test users can connect, Google must verify the
app: a verified domain, a home page and privacy policy, and a yearly
security assessment for `drive.readonly`.

### Give the client to the hub

```sh
sudo ./setup-and-host-cohort-hub.sh --google-app
```

It asks for the ID and secret, saves them in
`/etc/cohort/connector/<hub>.env` (0600, root), and restarts the hub. The
key that encrypts sign-ins is `/var/lib/cohort/<hub>/connector.key`,
never backed up.

### Google Drive figures

Calls to Google are counted, never with file contents or addresses:

- `hub.log`: a line per failure, sign-in and connection (target
  `cohort_hub::connector`), and a summary every 15 minutes.
- `cohort operator connector` or `GET /api/operator/connector`, for the
  `COHORT_OPERATOR` account (`cohort-operator`): calls, failures by type,
  median, 95th percentile and slowest times, bytes, and sign-ins started,
  finished, failed and abandoned.

## Set up by hand

What the script does, for hub `myhub` on port 7410.

1. Install the binaries, the tools, and PostgreSQL 19 from the PostgreSQL
   project's repository:

   ```sh
   sudo mkdir -p /opt/cohort-hub/<version>
   sudo cp cohort-hub_<version>_linux-x86_64/{cohort-hub,cohort-agent-pool} /opt/cohort-hub/<version>/
   sudo ln -sfn /opt/cohort-hub/<version> /opt/cohort-hub/current
   sudo apt install curl jq tar tesseract-ocr poppler-utils tshark postgresql-common
   sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh -y
   sudo apt install postgresql-19
   pg_lsclusters   # the 19 cluster's port: 5432, or 5433 if another version had 5432
   ```

2. Make the user and folders:

   ```sh
   sudo useradd --system --home-dir /var/lib/cohort --shell /usr/sbin/nologin cohort
   sudo mkdir -p /var/lib/cohort/myhub /var/log/cohort/myhub /etc/cohort
   sudo chown cohort:cohort /var/lib/cohort/myhub /var/log/cohort/myhub
   sudo chmod 0750 /var/lib/cohort/myhub
   ```

   And the database, owned by a role of the same name as the user, which
   signs in over the local socket as that user, with no password:

   ```sh
   sudo runuser -u postgres -- psql -c "CREATE ROLE cohort LOGIN"
   sudo runuser -u postgres -- psql -c "CREATE DATABASE cohort_myhub OWNER cohort ENCODING 'UTF8' LOCALE_PROVIDER builtin BUILTIN_LOCALE 'C.UTF-8' TEMPLATE template0"
   ```

3. Write `/etc/cohort/myhub.env`, then
   `sudo chown root:cohort` and `sudo chmod 0640` it (add `&port=5433` to
   the URL if that is the cluster's port):

   ```ini
   COHORT_BIND=127.0.0.1:7410
   COHORT_DATABASE_URL=postgres:///cohort_myhub?host=/var/run/postgresql&user=cohort
   COHORT_DATA_DIR=/var/lib/cohort/myhub
   COHORT_LOG_DIR=/var/log/cohort/myhub
   COHORT_NAME="MyHub"
   ```

   For Google Drive, write `COHORT_PUBLIC_URL`, `COHORT_OPERATOR`,
   `COHORT_CONNECTOR_KEY` and the Google client to
   `/etc/cohort/connector/myhub.env` (0600, root). All settings are in
   [Hub settings](#hub-settings).
4. Write `/etc/systemd/system/cohort-hub@.service`:

   ```ini
   [Unit]
   Description=Cohort hub (%i)
   After=network-online.target postgresql@19-main.service
   Wants=network-online.target postgresql@19-main.service

   [Service]
   User=cohort
   Group=cohort
   EnvironmentFile=/etc/cohort/%i.env
   EnvironmentFile=-/etc/cohort/connector/%i.env
   ExecStart=/opt/cohort-hub/current/cohort-hub
   Restart=on-failure
   RestartSec=5
   LimitNOFILE=65536
   OOMPolicy=continue
   NoNewPrivileges=true
   ProtectSystem=strict
   ProtectHome=true
   PrivateTmp=true
   ReadWritePaths=/var/lib/cohort/%i /var/log/cohort/%i

   [Install]
   WantedBy=multi-user.target
   ```

5. Start it and check it:

   ```sh
   sudo systemctl daemon-reload
   sudo systemctl enable --now cohort-hub@myhub
   journalctl -u cohort-hub@myhub -n 20   # cohort-hub listening bind=127.0.0.1:7410 name=MyHub
   curl http://127.0.0.1:7410/api/health  # {"name":"MyHub","version":...
   ```

   More hubs on one machine are more instances, each with its own port,
   database and log folder.
6. Publish it: [tunnel](#publish-with-a-cloudflare-tunnel),
   [Funnel](#publish-with-tailscale-funnel) or
   [Caddy](#publish-with-caddy).
7. Add the backup. `sudo install -d -o cohort -g cohort -m 0750 /var/backups/cohort`,
   then `/etc/systemd/system/cohort-hub-backup@.service`:

   ```ini
   [Unit]
   Description=Back up the Cohort hub database (%i)
   After=postgresql@19-main.service

   [Service]
   Type=oneshot
   User=cohort
   Group=cohort
   EnvironmentFile=/etc/cohort/%i.env
   ExecStart=/bin/sh -c '/usr/lib/postgresql/19/bin/pg_dump --format=custom --file=/var/backups/cohort/%i-$$(date +%%F).dump "$$COHORT_DATABASE_URL" && find /var/backups/cohort -name "%i-*.dump" -mtime +14 -delete'
   ExecStart=/bin/sh -c 'if [ -d /var/lib/cohort/%i/store ]; then rm -rf /var/backups/cohort/%i-store.new && mkdir -m 0700 /var/backups/cohort/%i-store.new && find /var/lib/cohort/%i/store -mindepth 1 -maxdepth 1 ! -name spool ! -name transfers ! -name waiting -exec cp -al -t /var/backups/cohort/%i-store.new {} + && rm -rf /var/backups/cohort/%i-store && mv /var/backups/cohort/%i-store.new /var/backups/cohort/%i-store; fi'
   ```

   If the backups are on another disk than the store, write `cp -a` in
   place of `cp -al`. Then `/etc/systemd/system/cohort-hub-backup@.timer`:

   ```ini
   [Unit]
   Description=Nightly backup of the Cohort hub database (%i)

   [Timer]
   OnCalendar=*-*-* 03:30:00
   Persistent=true

   [Install]
   WantedBy=timers.target
   ```

   then `sudo systemctl daemon-reload && sudo systemctl enable --now cohort-hub-backup@myhub.timer`.
8. Optional, the agent pool. Put a long random password in
   `/etc/cohort/agent-pool/myhub.operator` (0600, root), and get a token
   (leave out `--register`, `--email` and `--full-name` if the account
   exists):

   ```sh
   /opt/cohort-hub/current/cohort-agent-pool sign-in \
     --hub http://127.0.0.1:7410 --username cohort-operator \
     --password-file /etc/cohort/agent-pool/myhub.operator \
     --register --email operator@example.com --full-name Cohort --label "agent pool"
   ```

   Write `/etc/cohort/agent-pool/myhub.env` with the
   [pool settings](#pool-settings) (0600, root), run
   `sudo install -d -o cohort -g cohort -m 0700 /var/lib/cohort-agent-pool/myhub`,
   publish the gateway at `/model-gateway`, and write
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

   then `sudo systemctl daemon-reload && sudo systemctl enable --now cohort-agent-pool@myhub`.

### Hub settings

| Setting | Default without the script | What it is |
| --- | --- | --- |
| `COHORT_BIND` | `127.0.0.1:7400` | Address and port. Keep it on loopback. |
| `COHORT_DATABASE_URL` | none; the hub will not start without it | The PostgreSQL database: the hub's whole state. |
| `COHORT_DATA_DIR` | `<OS config dir>/cohort/config` | Where the store and the keys are kept. |
| `COHORT_LOG_DIR` | `<OS config dir>/cohort/logs` | Where `hub.log` goes. |
| `COHORT_NAME` | the machine's host name | The name apps show. Up to 48 characters. |
| `COHORT_ALLOWED_ORIGINS` | the desktop app's origins | Allowed browser origins, comma-separated. No need to set it. |
| `COHORT_STORE`, `COHORT_STORE_KEY`, `COHORT_STORE_QUOTA_MB`, `COHORT_STORE_DAYS` | see [The store](#the-store) | Files shared from the web app. |
| `COHORT_MEMORY_MB`, `COHORT_SPOOL_GB` | `2048`, `32` | See [Files passing through](#files-passing-through). |
| `COHORT_DISK_FLOOR_GB`, `COHORT_HUB_TELLS` | `10`, none | See [When the hub is in trouble](#when-the-hub-is-in-trouble). |
| `COHORT_PUBLIC_URL` | none | Public address, no `/` at the end. Needed for Google Drive. |
| `COHORT_GOOGLE_CLIENT_ID`, `COHORT_GOOGLE_CLIENT_SECRET` | none | The Google client. |
| `COHORT_CONNECTOR_KEY` | `connector.key` in `COHORT_DATA_DIR` | Encrypts Google sign-ins. |
| `COHORT_OPERATOR` | none | Username that may read the Google Drive figures. |
| `RUST_LOG` | `cohort_hub=info,tower_http=info` | What is logged. |

## What is protected

- **In transit:** HTTPS to Cloudflare, Funnel or Caddy. Cloudflare can read
  tunnel traffic; the Funnel relay cannot.
- **Sign-in:** passwords never reach the hub, only a proof. New devices
  read nothing until verified. Five wrong passwords make the next try wait
  a minute.
- **What the hub keeps:** accounts, collaborations, messages, asks, shares
  and, for 90 days, who opened what. Never window frames. A desktop-shared file only
  passes through.
- **The store:** each file encrypted with AES-256-GCM under its own key,
  wrapped by the store key. The hub's operator can read files.
- **Open ports:** none for a tunnel or Funnel; 80 and 443 for Caddy.
  Everything else listens on loopback.
- **Provider keys:** in one root-only file. No app holds them; the gateway
  adds them only for live Cohort agents.
