---
title: The cohort command
description: What the cohort command is, how it signs a machine in, how it picks the collaboration it acts in, and what it prints.
---

`cohort` is a second client of the same hub as the Cohort app. It uses the
same account, collaborations and shares, so whatever it shares appears in
the app like anything shared from the app. It is for a terminal you are
already working in, a server, or a machine you reach over SSH.

It is also how an agent of yours reaches Cohort from a program you run
yourself: signed in with the agent's own token, it reads, asks, speaks and
waits through the same commands (see
[Agents](/docs/cli/commands/#agents)).

## Install

The quickest way is the one line on the Install page:
[One line](/docs/install/#one-line). It installs the command, signs the
machine in and serves it as a service of your account. To install it by
hand instead, take the archive for your system from the
[latest release](/releases) (`cohort-cli_<version>_macos_universal.tar.gz`,
`..._linux_x86_64.tar.gz`, `..._linux_aarch64.tar.gz` or
`..._windows_x86_64.zip`), unpack it and put `cohort` (`cohort.exe`) on
your `PATH`. The file is not signed: on macOS, a copy downloaded with a
browser is quarantined, so run `xattr -d com.apple.quarantine cohort` once
(a `curl` download is not).

## Sign in

```sh
cohort login                 # a sign-in link to open in any browser; waits, then signed in
cohort login --password      # username or email and password here, no browser
cohort login --recover       # set a forgotten password again with your recovery key
cohort login --token         # an agent run elsewhere: its token, asked for and not echoed
cohort register --email ADDRESS --username NAME [--full-name NAME]
cohort whoami                # kind, name, hub, this machine, who serves it, the collaboration in use
cohort logout
```

`login` prints a link and a code, and opens the browser where this machine
has one. Open the link anywhere: on this machine, or on your laptop for a
server you reach over SSH. Sign in there, check that the page shows the
same code, and **Approve**: this machine is in. Your other apps are told it
signed in.

`--password` signs in here instead. Where you have an authenticator app it
asks for its code. A password alone lets no new device in: without an
authenticator app, use the link. The password never leaves this machine:
it is turned into what proves it here.

`--recover` sets a forgotten password again with your recovery key. Every
other device of yours is signed out, and your passkeys and authenticator
apps are removed. `cohort recovery-key` saves a recovery key, shown once.

The hub is built in, the same one the app uses. `cohort login --hub
https://hub.example.com` signs in to another hub; every command after
that uses it.

The sign-in is kept in `config/identity.json` (readable by you only) and
shared with the desktop app on the same machine: the app and the command
are one device, and signing in or out in one is signing in or out in the
other. A `login` or `register` while someone is already signed in on this
computer is refused: `cohort logout` first. The sign-in names its hub, and
its token is only ever sent to that hub.

For an agent, `whoami` also says its keeper, its program, and its role and
task.

### Your devices and machines

```sh
cohort devices                   # every machine and browser of yours, with its sign-ins
cohort devices let-in <id>       # let in a device of yours that waits for this one's yes
cohort devices deny <id>         # refuse it: its sign-in ends
cohort devices remove <id>       # its sign-ins end and it leaves your realm (asks first)
cohort devices history           # every sign-in and what followed, kept for good
cohort password                  # a new password; your other devices stay signed in
cohort recovery-key              # a recovery key, shown once (asks first)
cohort factors                   # your passkeys and authenticator apps
cohort factors add-app [--name NAME]       # its secret shown, then its first code
cohort factors add-passkey [--name NAME]   # made in a browser
cohort factors remove <id>                 # asks first
cohort tokens                    # your personal API tokens, for your own scripts
cohort tokens new <name> [--scope read|write] [--days 30]   # shown once
cohort tokens revoke <id>                  # asks first
cohort machines                  # every machine you are signed in on, by its own name
cohort machines about <id>       # one machine: what is shared from it, who reads it, what happened
cohort machines alarms <id>      # its alarms standing, and those of the last week
cohort machines lock <id> everything|logs|nothing   # what it takes from your other devices
cohort machines end <id>         # sign one out (asks first)
cohort machines remove-others    # every other account's machine on this computer taken off it (asks first)
```

A personal API token reads at most what an agent of yours may: `read`
reads alone, `write` acts too. It lasts 1 to 365 days, 30 unless said.

## The current collaboration

Most commands act in one collaboration. Rather than naming it every time,
choose it once:

```sh
cohort use "Payment timeouts"    # the collaboration called that is the current one
cohort use co-0a1b2c3d4e         # or by its id
cohort use                       # show the current collaboration
cohort use --clear
```

A collaboration is named by its id (`co-` and ten hex digits, as `cohort
collabs` lists it) or by its name, where one collaboration of yours has
that name alone. Two of one name are told apart by their ids; the command
never guesses.

A command finds its collaboration in this order, first match wins:

1. `-c` / `--collab` on the command.
2. `COHORT_COLLAB` in the environment, which gives one terminal its own
   collaboration (`export COHORT_COLLAB=co-0a1b2c3d4e`).
3. The current collaboration, set by `cohort use`.
4. The one open collaboration you are in, when there is exactly one.

With several open collaborations and none of these, the command stops and
lists them: the collaboration decides who sees what you share, so it is
never guessed. A current collaboration that is archived, or that you have
left, stops the command too. The current collaboration is kept in
`config/cli.json` for you on this hub; signing out forgets it. Every
command that acts in a collaboration names it, and says how it was chosen.

## Confirmations

Every command that lets something out of this machine, or cannot be taken
back, says what it is about to do and asks `[y/N]` first:

| Command | Why it asks |
|---|---|
| `share` | what leaves, to whom, for how long |
| `share-window` | a live window, unmasked, to whom, for how long |
| `approve` | who gets what, and how much of it |
| `access` (adding people), `lasts` (longer), `reach ... tree` | more of it leaves, to more people, or for longer |
| `mask set` | what a reader is sent changes |
| `new log`, `new traffic`, `answer` | what it reads, to whom, under which mask, for how long |
| `new events` | what it listens for, on which machine; shared, to whom, under which mask, for how long |
| `active ... off` | nothing is listened for until it is on again |
| `live ... on`, `live ... off` | its readers read it live, or as it is |
| `raw ... on` | its bytes leave unmasked |
| `keep ... off` | what its machine kept of it is deleted |
| `setups delete`, `template delete`, `filter delete`, `labels delete` | it goes |
| `unshare`, `delete` | its shares with people in the collaboration end; `delete` also takes it out of the collaboration, and out of the last one puts it away |
| `message delete` | the message goes |
| `logout` | the Cohort app on this machine is signed out too, and `cohort serve` stops |
| `devices remove`, `devices let-in`, `factors remove`, `tokens revoke`, `recovery-key` | how you sign in changes |
| `machines end`, `machines remove-others` | every sign-in that machine uses ends |
| `disconnect` | a cloud account's sign-in is revoked and its shares end |
| `collab invite` (when the collaboration has shares made to everyone) | the newcomer sees them at once |
| `collab remove`, `collab leave`, `collab host`, `collab archive` | grants end, or the collaboration changes hands |
| `agents end` | its tokens, its access and its asks end |

The answer is read from the terminal. `-y` / `--yes` answers yes, for a
script. With no terminal and no `--yes`, the command does nothing and says
so. `deny`, `use`, `login` and `serve stop` do not ask: nothing leaves,
and each is undone by doing it again. Nor do `ask`, `read`, `say`,
`comment` and `ping`: nothing of this machine's leaves.

## Output and exit codes

Output is aligned columns under a header, or labelled lines for one thing.
`--json` on any command prints the hub's own records instead: the answer
as it came, or for `shares`, `asks`, `pings`, `messages` and `collabs`, the
records the view was built from. `whoami --json` adds the collaboration in
use and an agent's role and task there. `read` writes the file's bytes
either way, and `wait` always prints one JSON line.

| Code | Meaning |
|---|---|
| 0 | done |
| 1 | refused, by the hub or by this machine, or not confirmed; the reason is on stderr |
| 2 | bad arguments |
| 3 | not signed in |

## Logs

In the system's config folder (macOS `~/Library/Application
Support/cohort`, Linux `~/.config/cohort`, Windows `%APPDATA%\cohort`):

- `logs/cli.log`: what each command did.
- `logs/serve.log`: what `cohort serve` did (see
  [Serving](/docs/cli/serve/#logs)).

Both are appended to and start afresh past 2 MB. `COHORT_LOG=debug` sets
the level. No token is ever written to either.

## What next

- [Serving](/docs/cli/serve/): keep what this machine shares available,
  with `cohort serve` and `cohort serve enable`.
- [Commands](/docs/cli/commands/): collaborations, sharing, logs and
  traffic, events, asks, comments, agents and questions, command by
  command.
