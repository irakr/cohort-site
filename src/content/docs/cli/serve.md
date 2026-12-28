---
title: Serving
description: How cohort serve keeps what a machine shares available, works with the desktop app, and runs as a service of your account.
---

What you share stays on your machine. When someone opens a shared file,
reads a log, watches a window, or asks a question about it, the machine
that has it answers. So something on that machine must be running: the
Cohort app, or `cohort serve`.

While nothing serves a machine, its shares stay in place but show as not
available.

`cohort share` returns at once. The work after that is done by
`cohort serve`, which runs in the background. It:

- keeps the hub's list of what you share up to date,
- sends a file when someone opens it,
- reads a live log while someone reads it,
- sends a window while someone watches it.

To install the command, sign a machine in and serve it, all in one line,
see [One line](/docs/install/#one-line).

## Commands

| Command | What it does |
| --- | --- |
| `cohort serve status` | Shows what serves this machine now, and whether it starts on boot (`cohort serve enable`). |
| `cohort serve start` | Starts serving in the background, if nothing serves yet. |
| `cohort serve stop` | Stops serving. Shares stay, and show as not available. |
| `cohort serve run` | Serves in this terminal, until Ctrl-C. |
| `cohort serve enable` | Serves from when the machine starts, as a service of your account. |
| `cohort serve disable` | Stops the service and removes it. |

For example:

```text
$ cohort serve status
nothing serves this machine
Start on boot: off (cohort serve enable)
```

`cohort serve start` serves now, until `cohort serve stop`, a sign-out or
a restart. `Start on boot` is about the service: on once `cohort serve enable`
has made it, so the machine serves from when it starts.

Good to know:

- You rarely need `cohort serve start`. These commands start serving by
  themselves when nothing serves yet: `cohort share`, `share-window`,
  `approve` with a path on this machine, and `new log`, `new traffic` and
  `new events` on this machine.
- `cohort serve` keeps running after you close the terminal or end the SSH
  connection. It stops with `cohort serve stop`, when this machine signs
  out, or when the machine restarts.
- Stopping it ends no share. A share ends with `cohort unshare`, or when
  its time runs out.
- A machine that is signed in is one of your sources right away. It shows
  as away until something serves it.

## With the desktop app

The app and `cohort serve` are one device on a machine. Only one of them
serves at a time, and the app comes first:

- When the app opens, `cohort serve` steps aside within a few seconds.
- When the app quits, `cohort serve` takes over again.
- The hub is not told anything in between, so the machine never shows as
  leaving.

Windows can only be captured on a desktop you are logged in to. Over SSH
there are no windows. To share a window from the command line,
`cohort serve` must have been started in a terminal on that desktop. If
one started earlier over SSH is running, run `cohort serve stop` first.

## As a service of your account

`cohort serve enable` keeps this machine served after a restart. It runs
`cohort serve` as a service of your account, in the usual way for each
system. Nothing runs as root.

| System | How it runs |
| --- | --- |
| Linux | A systemd user service, `cohort-serve`. It runs from boot, even with nobody logged in, if lingering is on for your account. |
| macOS | A LaunchAgent, `dev.cohort.serve`. It starts now and at every login, and is kept running. |
| Windows | An entry under your account's Run key. It starts now and at every sign-in. |

On Linux, if your account cannot turn lingering on by itself, the command
tells you the line to run:

```sh
sudo loginctl enable-linger <you>
```

Until then, it serves only while you are logged in.

The service waits until this machine is signed in. A sign-out does not
stop it: it waits for the next sign-in. It steps aside for the desktop app
in the same way.

`cohort serve disable` stops the service and removes it. `cohort serve
status` shows whether it is on.

## PDFs without the app

A PDF whose mask hides something is sent as pages with the hidden parts
painted over, never as the file itself. Where the app runs, the app paints
the pages. Where only `cohort serve` runs, the machine does it with
poppler (`pdftoppm` and `pdftotext`), as the hub does.

Install poppler on Linux with:

```sh
sudo apt install poppler-utils
```

Without poppler, a reader who opens such a PDF is told it cannot be served
from that machine.

Two other tools are needed for some files:

- `tesseract-ocr` to read text in images and scanned pages.
- `tshark` to read packet captures.

The one-line installer offers all three on Linux.

## Logs

`cohort serve` writes to `logs/serve.log` in Cohort's folder:

- macOS: `~/Library/Application Support/cohort`
- Linux: `~/.config/cohort`
- Windows: `%APPDATA%\cohort`

Look for these lines:

- `serve running`: it started.
- `serve waiting:` and the reason.
- `file served:` with the file's size and how many values were masked.
- Why it stopped.

New lines are added to the end. The file starts again when it passes
2 MB. Set `COHORT_LOG=debug` for more detail.
