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

1. **For everything:** **Control centre**, **API**, **The realm's
   defaults**.
2. **For one source** (a machine, a Google Drive, your uploads): the
   source's page, **Settings**, **API**.
3. **For one file or folder:** open it in **Files**, click **Info**, then
   **API**. A folder's setting also covers the files inside it.

**Inherit** means "use the setting above". It shows the value it uses.

Example: keep your realm on **Ask first**, and set the folder `~/reports`
to **Open**. Programs read the files in `~/reports` at once. For anything
else, Cohort asks you first.

Some files are never sent, whatever you set: keys, `.env` files, and
build folders.

## When Cohort asks you

When a program reads something set to **Ask first**, its call waits and
Cohort asks you:

- on **Control centre**, **The realm**, under **Waiting on you**,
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

Programs can add files and log lines only where you allow it:

1. Open the folder or the log file in **Files**, then **Info**.
2. Under **API**, turn on **Write**.
3. Confirm it is you (passkey or authenticator code).

Your machine keeps this permission and checks every write itself. A
program can only add new files. It can never replace or delete one. The
**API** page lists every place you allowed writing to.

## Machines

On **Control centre**, **API**, **Machines**, each machine has:

- **Stats and alarms:** programs can read its CPU, memory, disk, network
  and alarms. Off by default.
- **May start: Logs, Traffic, Events:** programs can start a log, a
  traffic capture or an event on it, using Cohort's own templates only.
  Off by default. Turning it on asks you to confirm it is you.

## Limits

On **Control centre**, **API**, **Limits and asks**:

| Setting | Default |
| --- | --- |
| Calls a minute | 60 |
| Calls a day | 5,000 |
| Data out a day, MB | 100 |
| Asks waiting at once | 5 |
| Notifications | Off |
| Notifications an hour | 10 |

Turn on **Notifications** to let programs send you short messages with
`notify`.

## Limiting one key

When you make a key you can choose:

- **Read only:** it cannot `save`, `append` or `start`.
- **Only these sources:** it cannot see any other source.
- **Expires:** in 1 day, 30 days, 90 days or 1 year.

A signed-in app (Claude Desktop, for example) has no such options. It
reaches what your settings open until you sign it out.
