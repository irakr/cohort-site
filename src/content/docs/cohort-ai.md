---
title: Cohort AI
description: Cohort's own helper for small steps in the app, such as turning a few words into a command line, behind the sparkle button.
---

Cohort AI helps with small steps in the app where a model saves you
typing. You find it behind the sparkle button, named **Cohort AI** on
hover. It is free to use.

It is not an agent and not one of yours: it has no tools, reads none of
your files, holds no access and acts on nothing. It answers one small
task at a time, and you decide what to do with the answer. No feature of
the app uses your own [agents](/docs/agents/) for its work.

## What it does today

### Turn words into a command

When you make a log from a command on this machine in the desktop app
(**New artifact**, **Logs** or **Traffic**, **Create your own**,
**Command**; see [Logs and traffic](/docs/logs/#a-command)):

1. Click the sparkle button over the command box.
2. Describe what to read, for example `nginx errors since this morning`.
3. Press Enter or click **Generate command**.
4. The line comes back in the command box's colours. Click **Use** to put
   it in the box.

The answer is only a proposal. It is checked like a line you type: a
command Cohort refuses cannot be used, and neither can one naming a path
this machine does not have. Where nothing on the machine can read what
you described, Cohort AI says so in its own words instead of giving a
command. Your words and the answer stay in the dialog until you close the
field, through **Use**, a **Test** and going between its pages.

### Fill in a template's fields

On a log template with fields (a service's name, a level, the events to
read), the sparkle button on the **Source** panel opens the same field.
Describe what you want, for example `sign-ins and sudo, errors only`, and
click **Fill in**. Cohort AI puts a value in each field, and the machine
checks them as it checks values you type.

## What it is sent, and what is kept

A task carries only what it needs, and nothing of your files:

- **Turn words into a command**: your words (up to 300 characters), the
  machine's system, a short list of the read-only programs it has, and
  the paths of the log files it has.
- **Fill in a template's fields**: your words, the template and its
  fields, and the machine's system.

The task goes through the hub to a model Cohort runs, on Cohort's
account, and the answer comes back the same way. The hub keeps nothing
of your words or the answer, in its database or its logs.

## Limits

- 20 tasks a minute and 300 a day, per person. Past that, it says
  "Cohort AI limit reached".
- An answer that takes more than 12 seconds is given up: "Cohort AI did
  not answer". Try again.

## When it is not offered

The sparkle button shows only while Cohort AI is available, checked
again every 15 seconds. It is not there:

- when the hub has no model running for it. On a hub you host yourself,
  that is the agent pool with a provider key (see
  [Hosting a hub](/docs/hosting/hub/));
- for a command on another machine of yours, or in the web app: those
  get no command suggestions, though a template's fields can still be
  filled;
- in the `cohort` command, which has no Cohort AI.
