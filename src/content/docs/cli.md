---
title: The cohort command
description: Install the cohort command, sign in, choose a collaboration, and read its output.
---

`cohort` is Cohort on the command line. It uses the same hub, account,
collaborations and shares as the Cohort app. What you share with it shows
up in the app, and the other way round.

Use it in a terminal, on a server, or on a machine you reach over SSH.
An agent of yours can also use it: sign it in with the agent's token, and
it reads, asks and talks through the same commands (see
[Agents](/docs/cli/commands/#agents)).

## Install

The quickest way is one line: see [One line](/docs/install/#one-line). It
installs the command, signs the machine in, and starts
[serving](/docs/cli/serve/) it as a service of your account.

To install it by hand:

1. Download the archive for your system from the
   [latest release](/releases):
   - `cohort-cli_<version>_macos_universal.tar.gz`
   - `cohort-cli_<version>_linux_x86_64.tar.gz`
   - `cohort-cli_<version>_linux_aarch64.tar.gz`
   - `cohort-cli_<version>_windows_x86_64.zip`
2. Unpack it and put `cohort` (`cohort.exe` on Windows) on your `PATH`.
3. On macOS, if you downloaded it with a browser, run this once (a `curl`
   download does not need it, and the file is not signed):

   ```sh
   xattr -d com.apple.quarantine cohort
   ```

## Sign in

```sh
cohort login
```

It asks how. Move with UP and DOWN (or type the number), then press
ENTER. ESC leaves without signing in.

```text
Sign in pi-garden to Cohort
Choose one of the ways to sign in:

> 1  Approve on a device already signed in   --code  (RECOMMENDED)
  2  Password                                --password
  3  Open a link in a browser                --link
  4  Forgot password: the recovery key       --recover

UP or DOWN to move, 1-4 to pick, ENTER to choose, ESC to leave
```

Signing in to another hub with `--hub`, the title names that hub.

Each way is also a flag, so you can skip the menu: `cohort login --code`.
A script, or a terminal that cannot show the menu, must name one.

### Approve on a device already signed in

Use this on a server or a Raspberry Pi with no browser. It shows a code:

```text
Approve on a device already signed in

code       K7QF-2M9D-XW4P
in Cohort  Account > Devices > Sign in a CLI
or         cohort devices let-in K7QF-2M9D-XW4P
until      2026-12-15 10:40

! Approve only where this same code shows: approved, this machine holds your realm key
waiting...
```

On a device where you are already signed in, approve it one of two ways:

- In Cohort (the desktop app or the web app), open **Account**. Next to
  **Devices**, choose **Sign in a CLI**. Type the code, choose **Next**,
  check that the code matches, and choose **Approve**.
- On another machine where the CLI is signed in, run
  `cohort devices let-in K7QF-2M9D-XW4P`.

### Password

Type your username or email and your password. If you have an
authenticator app, it asks for its code, and you are in.

A password alone does not let a new device in. Without an authenticator
app, it asks how to verify this machine:

- **Approve on a device already signed in.** It shows a check code. Your
  other apps show a **Wants in** card. Choose **Let in**, check the code,
  and confirm. You can also choose **Let in** on **Account > Devices**, or
  run `cohort devices let-in <device id>` on another machine.
- **Recovery key.** Type your recovery key.

Your password never leaves this machine. Only a proof made from it is
sent.

### Open a link in a browser

It prints a link and a code, and opens a browser if the machine has one.
Open the link in any browser, check that the page shows the same code,
and choose **Approve**. If that browser is not signed in to Cohort, it
signs you in first and signs out again after.

### Forgot password

Choose the recovery key way, or run `cohort login --recover`. Type your
username or email, your recovery key and a new password. Every other
device of yours is signed out, and your passkeys and authenticator apps
are removed. Save a recovery key ahead of time with `cohort recovery-key`
(it is shown once).

### After signing in

It shows what your account has and what it still lacks, with the command
that adds each one:

```text
signed in as sam on https://hub.example.com

Security
  ok  Password
  !   Recovery key       not saved: cohort recovery-key
  !   Authenticator app  none: cohort factors add-app
  ok  Passkey
```

### Other sign-in commands

| Command | What it does |
| --- | --- |
| `cohort login --token` | Sign in as an agent with its token. Put the token after the flag, or leave it out to be asked for it (it is not shown as you type). |
| `cohort login --hub https://hub.example.com` | Sign in to another hub. Every command after that uses it. |
| `cohort register --email ADDRESS --username NAME` | Make an account. Add `--full-name NAME` or `--date-of-birth YYYY-MM-DD` if you like. |
| `cohort whoami` | Show who you are signed in as, the hub, this machine, what serves it, and the collaboration in use. |
| `cohort logout` | Sign this machine out. |

For a script, `cohort register` also takes `--password-stdin` (read the
password from standard input) and `--no-sign-in` (make the account and
leave this machine signed out).

For an agent, `whoami` also shows who made it, its program, and its role
and task.

### One sign-in per computer

The sign-in is kept in `config/identity.json`, readable only by you. The
desktop app on the same machine uses the same file: the app and the
command are one device. Signing in or out in one signs in or out in the
other.

If someone is already signed in on this computer, `login` and `register`
are refused. Run `cohort logout` first.

The sign-in names its hub, and its token is only sent to that hub.

## The current collaboration

Most commands work in one collaboration. Choose it once with `cohort use`:

```sh
cohort use "Payment timeouts"   # by its name
cohort use co-0a1b2c3d4e        # or by its id
cohort use                      # show the current one
cohort use --clear              # forget it
```

A collaboration id is `co-` and ten hex digits, as `cohort collabs` lists
it. You can use the name instead if only one of your collaborations has
that name. If two have the same name, use the id. The command never
guesses.

A command picks its collaboration in this order. The first one that
applies wins:

1. `-c` or `--collab` on the command.
2. `COHORT_COLLAB` in the environment. This gives one terminal its own
   collaboration: `export COHORT_COLLAB=co-0a1b2c3d4e`.
3. The current collaboration, set with `cohort use`.
4. Your only open collaboration, if you have exactly one.

If none of these applies and you have several open collaborations, the
command stops and lists them. It also stops if the current collaboration
is archived or you have left it.

Every command that works in a collaboration says which one it used, and
how it was chosen. The current collaboration is kept in `config/cli.json`
for you on this hub. Signing out forgets it.

## Confirmations

A command that sends something out of this machine, or that cannot be
undone, first says what it will do and asks `[y/N]`.

| Command | What it asks about |
| --- | --- |
| `share` | What is shared, with whom, for how long |
| `share-window` | A live window, not masked, with whom, for how long |
| `approve` | Who gets what, and how much of it |
| `access` (adding people), `lasts` (longer), `reach ... tree` | More is shared, with more people, or for longer |
| `mask set` | What a reader gets changes |
| `new log`, `new traffic`, `answer` | What it reads, with whom, under which mask, for how long |
| `new events` | What it listens for, on which machine; if shared, with whom, under which mask, for how long |
| `active ... off` | Nothing is listened for until it is on again |
| `live ... on`, `live ... off` | Readers read it live, or as it is now |
| `raw ... on` | Its bytes are sent without a mask |
| `keep ... off` | What its machine kept of it is deleted |
| `setups delete`, `template delete`, `filter delete`, `labels delete` | It is deleted |
| `unshare`, `delete` | Its shares with people in the collaboration end. `delete` also takes it out of the collaboration. |
| `message delete` | The message is deleted |
| `logout` | The Cohort app on this machine is signed out too, and `cohort serve` stops |
| `devices remove`, `devices let-in`, `factors remove`, `recovery-key` | How you sign in changes |
| `keys revoke` | The key or app is refused from its next call |
| `machines end`, `machines remove-others` | Every sign-in that machine uses ends |
| `disconnect` | A cloud account's sign-in is revoked and its shares end |
| `collab invite` (when something is shared with everyone in the collaboration) | The new person sees those shares at once |
| `collab remove`, `collab leave`, `collab host`, `collab archive` | Shares end, or the collaboration gets a new host |
| `agents end` | Its tokens, its access and its asks end |

- `-y` or `--yes` answers yes for you, for a script.
- With no terminal and no `--yes`, the command does nothing and says so.
- These do not ask: `deny`, `use`, `login`, `serve stop` (nothing leaves,
  and you can undo them), and `ask`, `read`, `say`, `comment`, `ping`
  (nothing of this machine's leaves).

## Output and exit codes

Lists are printed as columns under a header. A single item is printed as
labelled lines.

Add `--json` to any command to get the hub's own records instead. For
`shares`, `asks`, `pings`, `messages` and `collabs`, these are the records
the table was built from. `whoami --json` also gives the collaboration in
use, and an agent's role and task.

Two commands print the same way with or without `--json`: `read` prints
the file's bytes, and `wait` always prints one line of JSON.

| Exit code | Meaning |
| --- | --- |
| 0 | Done |
| 1 | Refused (by the hub or by this machine), or not confirmed. The reason is on stderr. |
| 2 | Wrong arguments |
| 3 | Not signed in |

## Logs

The logs are in Cohort's folder in your system's config folder:

- macOS: `~/Library/Application Support/cohort`
- Linux: `~/.config/cohort`
- Windows: `%APPDATA%\cohort`

| File | What is in it |
| --- | --- |
| `logs/cli.log` | What each command did |
| `logs/serve.log` | What `cohort serve` did (see [Serving](/docs/cli/serve/#logs)) |

New lines are added to the end. A file starts again when it passes 2 MB.
Set `COHORT_LOG=debug` for more detail. No token is ever written to a log.

## Next

- [Serving](/docs/cli/serve/): keep what this machine shares available,
  with `cohort serve`.
- [Commands](/docs/cli/commands/): every command, grouped by task, with
  examples.
