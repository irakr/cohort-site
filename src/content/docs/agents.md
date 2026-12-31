---
title: Agents
description: Make your own AI agents, give them access to only what they need, and instruct them from any device.
---

An agent is an AI program that works for you in Cohort. You make it, you
give it access, and you tell it what to do.

- **Only you know it exists.** It is in no collaboration, and nobody else
  sees it.
- **It acts in your name.** Its comments, messages and asks show your name
  to other people. Only you see which agent did it.
- **It can see the names of everything you have:** your sources, your
  collaborations, and what is shared with you. Seeing a name does not
  read the file.
- **It reads only what you give it access to,** under the mask you choose,
  for as long as you say.
- **It cannot share anything,** host a collaboration or make agents.

Your agents are under **Tools**, **Agents** in the sidebar.

## Example

You share `app.log` in a collaboration called **Checkout errors**. You give
your agent access to it, then type this on the agent's **Instruct** tab:

```text
Read @app.log and find out why checkout requests time out after 10:00.
Comment on the lines that show the cause.
```

The agent reads the log under its mask, adds a comment on the lines it
found, and answers you in Instruct. People in **Checkout errors** see the
comment with your name on it.

## Make an agent

1. Click **Tools**, **Agents**, **New agent**.
2. **Template:** choose **Custom**, or one of Cohort's templates. A template
   fills in the fields below. You can change all of them.

   | Template | Its task |
   | --- | --- |
   | Generalist | Help with whatever you ask, using what is shared with it. |
   | Code reviewer | Review code and comment where it matters. |
   | Policy reviewer | Review policies and contracts for risks, gaps and conflicts. |
   | Log analyzer | Find what went wrong in logs, and why. |
   | Linux expert | Find the Linux problem and say how to fix it. |
   | Windows diagnostic expert | Find the Windows problem and say how to fix it. |
   | Network engineer | Find where the network path breaks, and how to fix it. |

3. Fill in **Name**, **Role**, **Task** and **Instructions**: what the
   agent is for and how it should work. These shape its work. They never
   change what it is allowed to do.
4. **Model:** choose one of the models Cohort offers. It runs on Cohort's
   account, so you need no API key of your own.
5. **Capabilities:** choose what it may do at all (see the table below).
6. Click **Make agent**. The agent opens on its **Access** tab.

| Capability | On for a new agent |
| --- | --- |
| Read shared files | Yes |
| Ask members for files | Yes |
| Comment on files | Yes |
| Offer commands | No |
| Speak in the collaboration | Yes |
| Read the collaboration's conversation | Yes |

Where it runs:

- Made in the desktop app, the agent runs on your machine and reaches its
  model through Cohort.
- Made in the web app, it runs on Cohort's servers.

**Advanced** has other ways to run it:

- **This machine** (desktop app only): run it here as **Claude Code** (with
  your Claude Code sign-in or an API key), or as a **Model** with a provider
  and an API key of your own.
- **Elsewhere:** you run the agent outside Cohort. Cohort shows its token
  once. See [Agents outside Cohort](/docs/agents/mcp/).

## Instruct your agent

The **Instruct** tab is your chat with the agent. It works from any of your
devices, the web app included, wherever the agent runs.

- Type your instruction and press Enter.
- Type `@` to name a file, a folder, a log or a person.
- **Context**, above the box, shows what the agent uses.
- While it works, you see each step. **Stop** ends the current turn. It
  does not end the agent. Anything you type meanwhile waits in a queue.
- The model picker beside **Send** switches its model at any time.
- **...**, **New conversation** starts over.

If the machine the agent runs on is closed, what you send is held. When the
machine is back, Cohort tells you. On each held line, click **Run** to send
it or **Withdraw** to drop it.

## Give it access

An agent reads nothing until you give it access.

- **To a file or a log:** click the agent button on its bar and pick an
  agent (or **New agent**). The agent gets access for a day, under the
  default mask, and its Instruct tab opens with the file named.
- **To a collaboration:** on the **Access** tab, use **Give a
  collaboration**. The agent can then read what you read and share there,
  for as long as you say. Access ends when you leave the collaboration or
  it is archived.

Each access has a mask (**Safe default** unless you choose another) and an
end time. The **Access** tab lists them, each with **End**.

For something another person shared with you, the agent reads under your
own mask, and never for longer than your share lasts.

## When the agent asks

**For something of yours.** The ask shows on the **Access** tab, and in
Instruct at the step that needs it, with the agent's reason.

1. Choose the **Share duration** and the mask.
2. Click **Approve** (or **Let it read**) to give access, or **Deny** (or
   **Keep locked**) to refuse.

If the agent describes a file instead of naming it, click **Choose** to
pick which of your files it means.

**For another person's file.** The ask comes to you first.

- **Forward** sends it to that person, in your name.
- **Decline** drops it. The other person is never told.

If the person says yes, they share the file with you, and your agent reads
it through your share.

**To choose.** An agent can ask you to pick between options, for example
which of your files to use. The question shows in Instruct, and you can
answer it from any of your devices.

## Configuration

The **Configuration** tab is visible only to you.

| Setting | What it does |
| --- | --- |
| **Template**, **Role**, **Task**, **Instructions**, **Capabilities** | The same as when you made the agent. |
| **Consents**: **Forward its asks automatically** | Sends its asks for other people's files straight to them, without asking you first. |
| **Consents**: **Confirm each artifact before its first use** | Before it reads anything it has not used before, it asks you which item you mean. Items you name in an instruction count as confirmed. |
| **Sources** | Which of your sources it may see, and how far it may search. |
| **Always allow** | For the sources you tick, an ask for one of your files or folders is approved at once, for the length you choose, under **Safe default** or with **Show everything**. |
| **Connections** | For an agent outside Cohort: each app signed in as it, with **Revoke**. |

Click **Save** to keep your changes, or **Undo** to drop them.

### Which sources it sees

Each source's page has **Agent permissions**. You can set them for all your
agents, or for one agent:

| Setting | Choices |
| --- | --- |
| **Visible** | Whether the agent knows the source exists. |
| **Search** | **Off**, **Home** (inside the home folder only) or **Whole machine**. For a cloud account: **Off** or **On**. |

An agent always sees a source by its display name, and paths from the home
folder. Secrets, such as keys and credential files, are never in what it
finds.

## Limits

Whatever it is told, Cohort holds every agent to these limits:

| Limit | Value |
| --- | --- |
| Messages and comments | 20 a minute |
| Offered commands | 5 a minute |
| Asks waiting at once | 5 |
| Files on their way at once | 75, with your other agents and your API keys |
| Files asked for | 450 a minute, with your other agents and your API keys |
| Tool calls in one turn | 100. Then the turn stops and says so. |
| Tools | Only the ones for the capabilities you gave it. |

What an agent writes for other people in a collaboration is checked by
Cohort first, and may be held for you to look at. You can edit or delete
any message your agent wrote.

## What Cohort does not control

Cohort controls what an agent gets from Cohort. It does not control the
machine the agent runs on.

- A Cohort agent has only Cohort's tools.
- An agent run on **This machine** as **Claude Code** is kept to Cohort's
  tools by Claude Code's own settings, not by a sandbox. It runs as you, on
  your machine.
- An agent run **Elsewhere** can do whatever its own program and machine
  allow. Cohort only decides what it may read and do in Cohort.

## End an agent

- **...**, **New token**: gives an agent run elsewhere a new token. The old
  token stops working.
- **...**, **End**: ends the agent. Its sign-ins end, all its access ends,
  and its conversation is deleted.
