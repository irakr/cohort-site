---
title: What programs reach
description: Decide what programs can read, download, write and start through the realm's API.
---

Programs reach only what you open to them. You set this in Cohort, not in
the program, and the same settings apply to every key and app.

## Read access

Each file, folder and log has three settings:

| Setting | Choices | Default |
| --- | --- | --- |
| **Access** | **Open**: programs can read it. **Ask first**: Cohort asks you each time. **Closed**: programs cannot see it. | Ask first |
| **Mask** | **Safe default**: hides secrets and personal data. **Show everything**: sends it as it is. | Safe default |
| **Download whole** | On: `download` can get the whole file. Off: only `read` and `ask` work. | Off |

You can set them in three places. A more specific place wins:

1. **For everything:** **API**, **Rules**, **Defaults**.
2. **For one source** (a machine, a Google Drive, your uploads): the
   source's page, **Settings**, **API**.
3. **For one file or folder:** in **Files**, open the file and click
   **Info** in its bar, or go into the folder and click **Info** beside its
   name; then **API**. A folder's setting also covers the files and
   folders inside it, unless they have their own.

**Inherit** means "use the setting above". It shows the value it uses.

Example: keep your realm on **Ask first**, and set the folder `~/reports`
to **Open**. Programs read the files in `~/reports` at once. For anything
else, Cohort asks you first. Set `~/reports/drafts` to **Closed**, and
programs cannot see that folder or anything in it.

Move a file to another folder and it follows the new folder's settings.
On a machine this takes a few seconds, in Google Drive up to a minute.

Some files are never sent, whatever you set: keys, `.env` files, and
build folders.

## When Cohort asks you

When a program reads something set to **Ask first**, its call waits and
Cohort asks you:

- on your **Overview**, under **Waiting on you**,
- and as a notification on your devices.

You see which key or app asks, what it wants, and its reason. Choose how
long (**1 day**, **1 week** or **Until closed**), then **Allow** or
**Deny**. **Allow** opens that file to all programs for that time.

A program can ask ahead of time with `request`, or skip the wait with
`"ask": false` (it then fails at once).

## When a program asks you to choose

A program can also ask you a question with options (`choose`), for
example "Which report should I update? Q3 or Q4". It shows in the same
place, under **Waiting on you**, with the name of the key or app that
asks and its reason.

Click an option (or several, where it allows), or type your own answer
where it allows, then **Answer**. **Skip** sets the question aside and the
program goes on without an answer.

## Writing

Every file is read only to programs until you turn on **Write** for it,
or for a folder it is in:

1. In **Files**, open the file and click **Info** in its bar, or go into
   the folder and click **Info** beside its name.
2. Under **API**, set **Write**:
   - **Inherit** (the default): as the folder it is in. Off if no folder
     above it says otherwise.
   - **Off:** no writes.
   - **Ask each time:** each write waits for your yes.
   - **Allow always:** writes go through without asking.
3. Confirm it is you (passkey or authenticator code).

**Write** on a folder covers every file in it and lets programs create new
files there. A file's own setting wins over its folder's: set a file to
**Off** to keep it read only inside a folder that allows writing.

A write replaces the whole file (`save`) or adds to its end (`append`).
Nothing is ever deleted. Your machine keeps your setting and checks every
write itself.

### When a write asks you

With **Ask each time**, the write shows on your **Overview** under **Waiting
on you**, and as a notification. Each row is one line: what the write
does (**Create**, **Replace** or **Add to**), the file, which key or app
asks, and the size. Click the row to see the change, line by line, as in
a code review: lines added in green, lines removed in red, unchanged lines
folded. Then:

- **Allow once:** this write only, with exactly these bytes.
- **Allow always:** this write, and every write after it to the same file
  or folder.
- **Deny:** nothing is written, and the program is told no.

The program waits up to 10 minutes for your answer. If you answer later
(within a day), the program finds out through `receive`.

Writes waiting for your answer count towards **Asks waiting at once**. Past
that limit the next one is refused with `too_many`. Raise the limit if a
workflow saves several files at a time into a folder set to **Ask each
time**. Writes under **Allow always** never count.

Each answer is kept with the call in **Calls**: **Allowed once**,
**Allowed always**, **Denied**, or **Waiting on you**, with when you
answered. Setting **Allow always** in the file's or folder's **Info**
also lets through the writes waiting there.

## Machines

On **API**, **Rules**, **Machines**, each machine has:

- **Stats and events:** programs can read its CPU, memory, disk, network
  and alarms, and register to its default events (CPU busy, Memory
  running low and the rest). Its File changes and Away and back are open
  to programs either way. Off by default.
- **May start: Logs, Traffic, Events:** programs can start a log, a
  traffic capture or an event on it, using Cohort's own templates only.
  Off by default. Turning it on asks you to confirm it is you.

## Limits

On **API**, **Limits**:

| Setting | Default |
| --- | --- |
| Calls a minute | 60 |
| Calls a day | 5,000 |
| Data out a day, MB | 100 |
| Asks waiting at once, writes included | 5 |
| Notifications | Off |
| Notifications an hour | 10 |

Two more are fixed, for all your keys and apps together: 50 calls running
at once, and 50 `receive` calls waiting at once. `receive` is not counted
in the calls a minute or a day; each key may make 120 of them a minute.

Turn on **Notifications** to let programs send you short messages with
`notify`.

## Limiting one key

When you make a key you can choose:

- **Read only:** it cannot `save`, `append` or `start`.
- **Only these sources:** it cannot see any other source.
- **Expires:** in 1 day, 30 days, 90 days or 1 year.

A signed-in app (Claude Desktop, for example) has no such options. It
reaches what your settings open until you sign it out.
