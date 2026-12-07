---
title: Install
description: Install the Cohort app on a computer you use, or the cohort command on a server in one line.
---

Two ways, by the machine:

- **A computer you use** (macOS, Windows, an Ubuntu desktop): the Cohort
  app. Download it from the [releases page](https://github.com/irakr/cohort-release/releases/latest),
  open it and sign in. It keeps running in the menu bar or the system tray
  when you close its window, and opens by itself when you log in, so your
  shares stay available. Settings, General turns either off.
- **A server or a machine you reach over SSH**: the `cohort` command, with
  one line. It installs the command, signs the machine in and serves it as a
  service of your account, from boot until you stop it.

## One line

Linux and macOS:

```sh
curl -fsSL https://github.com/irakr/cohort-release/releases/latest/download/install.sh | sh
```

Windows (PowerShell):

```powershell
irm https://github.com/irakr/cohort-release/releases/latest/download/install.ps1 | iex
```

It:

1. Downloads the `cohort` command for this system and checks it against the
   release's `SHA256SUMS`; a file that does not match installs nothing.
2. Installs it for you alone: `~/.local/bin/cohort`, or
   `%LOCALAPPDATA%\Programs\Cohort\cohort.exe` on Windows, and puts that
   folder on your PATH for new terminals.
3. On Linux, offers to install what Cohort reads with - `tesseract-ocr`
   (images and scanned pages), `tshark` (packet captures), `poppler-utils`
   (sealed PDFs) - with `apt`. It asks first; Enter skips.
4. Signs this machine in: it prints a link, which you open on any device
   where you are signed in to Cohort, and approve.
5. Turns on `cohort serve enable` and says what serves this machine.

Run it again to upgrade: what serves stops, the new command is installed
and the service starts again.

### Options

Piped into `sh`, options go after `-s --`:

```sh
curl -fsSL https://github.com/irakr/cohort-release/releases/latest/download/install.sh | sh -s -- --no-service
```

| Option | |
|---|---|
| `--version V` | install version V |
| `--no-service` | install and sign in; serve later with `cohort serve enable` |
| `--no-deps` | do not offer the Linux programs |
| `--uninstall` | stop the service and remove the command |

On Windows, run the script as a script block to pass them:

```powershell
& ([scriptblock]::Create((irm https://github.com/irakr/cohort-release/releases/latest/download/install.ps1))) -NoService
```

(`-Version`, `-NoService`, `-Uninstall`.)

## The service

`cohort serve enable` runs `cohort serve` as a service of your account:

- **Linux:** a systemd user service, `cohort-serve`, from boot with nobody
  logged in. Where your account may not turn that on itself, it says the
  one line that does: `sudo loginctl enable-linger <you>`.
- **macOS:** a LaunchAgent, from your login.
- **Windows:** started at your sign-in.

It waits for this machine to be signed in, and a sign-out does not end it.
If the Cohort app also runs on the machine, the app serves while it is open
and the service takes over when it quits.

```sh
cohort serve status     # who serves this machine, and whether the service is on
cohort serve disable    # stop the service and take it away
```

## Uninstall

```sh
curl -fsSL https://github.com/irakr/cohort-release/releases/latest/download/install.sh | sh -s -- --uninstall
```

This stops the service and removes the command. What the machine keeps of
Cohort - its sign-in, its settings - stays; `cohort logout` first signs it
out.
