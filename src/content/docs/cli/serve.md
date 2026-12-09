---
title: Serving
description: How cohort serve keeps what a machine shares available, steps aside for the desktop app, and runs as a service of your account.
---

What you share stays on your machine. When someone opens a shared file,
watches a log or a window, or asks a question of it, the machine it is on
answers. Something on that machine has to be running for that: the
Cohort app, or `cohort serve`. While nothing serves a machine, its shares
stand but read as not available.

`cohort share` returns at once. Serving (keeping the hub's listing of what
you share up to date, sending a file when someone opens it, reading a live
log while someone reads it, sending a window while someone watches it) is
done by `cohort serve`, the same `cohort` command running in the
background.

To install the command, sign a machine in and serve it in one line, see
[One line](/docs/install/#one-line).

## cohort serve

```sh
cohort serve status    # who serves this machine, and whether the service is on
cohort serve start     # start it in the background, if nothing serves
cohort serve stop      # stop it; shares stay granted and read as not available
cohort serve run       # run it in this terminal, until Ctrl-C
cohort serve enable    # serve from when this machine starts, as a service of your account
cohort serve disable   # stop the service and take it away
```

- Anything that needs this machine to serve starts it when nothing serves
  it yet: `cohort share`, `share-window`, `approve` with a path here,
  `new log`, `new traffic` and `new events` on this machine.
- It is detached from the terminal: closing the terminal or ending the SSH
  connection leaves it running, until `cohort serve stop`, this machine
  signing out, or a reboot.
- Stopping it revokes nothing. A share ends with `cohort unshare` or when
  its time runs out.
- A machine signed in is one of your sources at once, shown as away until
  something serves it.

## With the desktop app

The app and `cohort serve` are one device on a machine, and only one of the
two serves at a time. The app goes first: while it runs, `cohort serve`
steps aside within a few seconds of the app opening, and takes the machine
back once the app quits. The hub is told nothing in between, so the
machine is not shown as leaving.

A window is captured only on a desktop you are logged in to: over SSH
there are no windows. To share a window from the command, `cohort serve`
must have been started in a terminal on that desktop; if one started
earlier over SSH is running, `cohort serve stop` it first.

## As a service of your account

`cohort serve enable` keeps this machine served across reboots. It runs
`cohort serve` as a service of your account, the system's own way on each,
with nothing run as root:

- **Linux:** a systemd user service, `cohort-serve`, from boot with nobody
  logged in. That needs lingering for your account; where the account may
  not turn it on itself, it says the one line that does:
  `sudo loginctl enable-linger <you>`. Until then it serves while you are
  logged in.
- **macOS:** a LaunchAgent, `dev.cohort.serve`, started now and at every
  login, kept running.
- **Windows:** an entry under your account's Run key, started now and at
  every sign-in.

The service waits for this machine to be signed in, and a sign-out does not
end it: it waits for the next sign-in. It steps aside for the desktop app
the same way. `cohort serve disable` stops it and takes it away;
`cohort serve status` says whether it is on, as well as who serves now.

## PDFs without the app

A PDF whose mask hides something leaves as pages painted over, never as
the file itself. Where the app runs, it paints them. Where only
`cohort serve` runs, the machine paints its pages and reads its text with
poppler (`pdftoppm` and `pdftotext`), as the hub does. Install it on
Linux with:

```sh
sudo apt install poppler-utils
```

The one-line installer offers it. Without poppler, a reader who opens
such a PDF is told it cannot be served there.

Reading images and scanned pages needs `tesseract-ocr`, and packet
captures need `tshark`; the one-line installer offers those on Linux too.

## Logs

`cohort serve` writes to `logs/serve.log` in the system's config folder
(macOS `~/Library/Application Support/cohort`, Linux `~/.config/cohort`,
Windows `%APPDATA%\cohort`): `serve running`, `serve waiting:` and why,
each `file served:` with its size and how many values were masked, and why
it stopped. It is appended to and starts afresh past 2 MB;
`COHORT_LOG=debug` sets the level.
