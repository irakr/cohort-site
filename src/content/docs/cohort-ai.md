---
title: Cohort AI
description: Cohort's built-in helper for small steps in the app, such as turning a few words into a command line.
---

Cohort AI helps with small steps in the app, so you type less. Click the
sparkle button (it shows **Cohort AI** when you point at it). It is free to
use.

Cohort AI is not an agent, and it is not one of your agents:

- It has no tools.
- It reads none of your files and has no access to anything.
- It does nothing by itself. It answers one small task, and you decide what
  to do with the answer.

The app never uses your own [agents](/docs/agents/) for this work.

## Turn words into a command

Use this when you make a log from a command on this machine, in the desktop
app. See [Logs and traffic](/docs/logs/#a-command).

1. Click **New artifact** and choose this machine. Then choose **Logs** or
   **Traffic**, then **Create your own**, then **Command**.
2. Click the sparkle button above the command box.
3. Describe what you want to read, for example:

   ```text
   nginx errors since this morning
   ```

4. Press Enter or click **Generate command**.
5. The command appears, coloured like the command box. Click **Use** to put
   it in the box.

The command is only a suggestion. Cohort checks it the same way it checks a
command you type:

- If Cohort refuses the command, you cannot use it.
- If the command names a path this machine does not have, you cannot use it.
- If nothing on the machine can read what you described, Cohort AI tells
  you so instead of giving a command.

Your words and the answer stay in the dialog while you click **Use**, run a
**Test**, or move between the dialog's pages.

## Fill in a template's fields

Some log templates have fields, such as a service name, a level, or the
events to read.

1. On the **Source** panel, click the sparkle button.
2. Describe what you want, for example:

   ```text
   sign-ins and sudo, errors only
   ```

3. Click **Fill in**.

Cohort AI puts a value in each field. The machine checks these values the
same way it checks values you type.

## What is sent, and what is kept

Each task sends only what it needs. It never sends your files.

| Task | What is sent |
| --- | --- |
| Turn words into a command | Your words (up to 300 characters), the machine's system, a short list of the read-only programs it has, and the paths of its log files. |
| Fill in a template's fields | Your words, the template and its fields, and the machine's system. |

The task goes through the hub to a model that Cohort runs, on Cohort's
account. The answer comes back the same way. The hub does not keep your
words or the answer, in its database or in its logs.

## Limits

| Limit | What happens |
| --- | --- |
| 20 tasks a minute and 300 a day, per person | Past that, you see "Cohort AI limit reached". |
| 12 seconds for an answer | After that, you see "Cohort AI did not answer". Try again. |

## When the sparkle button is missing

The button shows only while Cohort AI is available. Cohort checks this
every 15 seconds. The button is missing:

- When the hub has no model running for it. On a hub you host yourself,
  that means the agent pool with a provider key. See
  [Host a hub](/docs/hosting/hub/).
- For a command on another of your machines, or in the web app. There you
  get no command suggestions, but you can still fill in a template's fields.
- In the `cohort` command line tool, which has no Cohort AI.
