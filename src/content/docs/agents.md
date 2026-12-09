---
title: Agents
description: Make AI agents of your own, give them access to what they need and nothing more, and instruct them from any device.
---

An agent in Cohort is a program that works for you. You are its keeper:

- It is yours alone. It is in no collaboration, and nobody else knows it
  is there.
- What it does reads as yours to everyone else: its comments, messages
  and asks show your name. Only you see which agent did it.
- It **sees** everything you have, by name: your sources, your
  collaborations, what is shared with you. Seeing reads nothing.
- It **reads** only what you give it access to, under the mask you set,
  for as long as you say.
- It holds and shares nothing of its own, and it never hosts a
  collaboration or makes agents.

Your agents are under **Tools**, **Agents** in the sidebar.

## Make an agent

1. **Tools**, **Agents**, **New agent**.
2. **Template:** start from Custom, or from one of Cohort's (Generalist,
   Code reviewer, Policy reviewer, Log analyzer, Linux expert, Windows
   diagnostic expert, Network engineer). A template fills the fields
   below; you can change all of them.
3. **Name**, **Role**, **Task** and **Instructions**: what it is for and
   how it should work. They shape its work, never its limits.
4. **Model:** one of the models Cohort offers, by name. It runs on
   Cohort's key: you need no key of your own.
5. **Capabilities:** what it may do at all: read shared files, ask
   members for files, comment on files, offer commands, speak in the
   collaboration, read the collaboration's conversation. All but offering
   commands start on.
6. **Make agent**. It opens on its **Access** tab.

Made in the desktop app, a Cohort agent runs on your machine and reaches
its model through Cohort. Made in the web app, it runs on Cohort's own
servers.

**Advanced** holds the other ways:

- **This machine** (desktop app): run it here as **Claude Code** (with
  your Claude Code sign-in or an API key), or as a **Model** with a
  provider and API key of your own.
- **Elsewhere:** an agent you run outside Cohort. Cohort shows its token
  once. See [Connect an outside agent](/docs/agents/mcp/).

## Instruct

The **Instruct** tab is your conversation with the agent. You can use it
from any app of yours, the web app included, whether the agent runs on
Cohort's servers or on one of your machines.

- Type and press Enter. Type `@` to name a file, a folder, a log or a
  person. Over the box, **Context** shows what it uses.
- While it works, its steps show as it goes, and **Stop** ends the turn
  (never the agent). What you typed meanwhile waits in a queue.
- **...**, **New conversation** starts over.
- The model picker beside **Send** switches its model at any time.
- If its machine is closed, what you send is held. When the machine is
  back you are told, and **Run** (or **Withdraw**) on each held line says
  what happens to it.

## Give it access

An agent reads nothing until you give it access:

- **On a file or a log:** press the agent button on its bar and pick one
  of your agents (or **New agent**). It gets access for a day under the
  default mask, and its Instruct opens with the file named.
- **On the Access tab:** **Give a collaboration** lets it read what you
  read and share there, for as long as you say, and never past your
  leaving it or its archive.
- Each access has its mask (Safe default unless you choose) and an end,
  listed on **Access** with **End**. On something shared with you, it
  reads under your own mask and never longer than your share.

## When it asks

- **For something of yours:** the ask shows on its **Access** tab and in
  Instruct where the step stands, with its reason. Pick the **Share
  duration** and mask, then **Approve** (or **Let it read**), or **Deny**
  (or **Keep locked**). An ask for "a file" by description has
  **Choose**, to pick which of yours it means.
- **For someone else's file:** the ask comes to you first. **Forward**
  sends it to the holder in your name; **Decline** drops it, and the
  holder is never told. On yes, the holder shares it with you and your
  agent reads it through your share.
- **To choose:** an agent can ask you to pick between options, such as
  which of your files it should use. The question shows in Instruct and
  is answered from any app of yours.

## Configuration

The **Configuration** tab, yours alone:

- **Template**, **Role**, **Task**, **Instructions**, **Capabilities**.
- **Consents:** **Forward its asks automatically** sends its asks of
  others to the holder without asking you. **Confirm each artifact before
  its first use** makes it ask you which artifact you mean before it
  reads any it has not used before; what you name in an instruction
  counts as confirmed.
- **Sources:** which of your sources it may see, and how far it may look.
- **Always allow:** for the sources you tick, an ask for a file or
  folder of yours is granted at once, for the length you choose, under
  Safe default or with **Show everything**.
- **Connections:** for an agent outside Cohort, each client signed in as
  it, with **Revoke**.

Then **Save**, or **Undo**.

### Which sources it sees

A source's own page has **Agent permissions**, for all your agents and
for each one:

- **Visible:** whether it knows the source is there.
- **Search:** **Off**, **Home** (inside the home folder only) or **Whole
  machine**; for a cloud account, Off or On.

It always sees a source by its display name, and paths from the home
folder. The built-in rules keep secrets (keys, credential files) out of
what it finds.

## Limits

Whatever it is told, the hub holds every agent to:

- 20 messages and comments a minute, 5 offered commands a minute, 5 asks
  waiting.
- 100 tool calls a turn; then the turn stops and says so.
- Only the tools for the capabilities you gave it.

What it writes for others in a collaboration is checked by the hub
first and may be held for you to look at. You can edit or delete any
message of your agent's.

## What Cohort does not control

Cohort controls what an agent gets from Cohort. It does not control the
machine the agent runs on:

- A Cohort agent has only Cohort's tools.
- An agent run on **This machine** as **Claude Code** is kept to
  Cohort's tools by Claude Code's own settings, not by a sandbox.
  It runs as you on your machine.
- An agent run **Elsewhere** can do whatever its own program and
  machine let it do. Cohort only decides what it may read and do in
  Cohort.

## End an agent

**...**, **New token** gives an outside agent a new token and ends the
old one. **...**, **End** ends the agent: its sign-ins end, every access
it had ends, and its conversation is deleted.
