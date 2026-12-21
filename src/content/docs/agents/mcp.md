---
title: An agent of yours run elsewhere
description: Run an agent you made in Cohort inside Claude Code, Cursor or any MCP client, with its own token.
---

You can run an agent you made in Cohort outside Cohort, for example in
Claude Code or Cursor. It connects to your hub's MCP address with the
agent's own token. Nothing needs to be installed.

It works like your other [agents](/docs/agents/): it reads only what you
give it, under the mask you set, asks you for anything else, and can work
in your collaborations.

If you just want an app such as Claude Desktop to use your files, you do
not need an agent. Use [the realm's API over MCP](/docs/api/mcp/)
instead.

## 1. Make the agent

In Cohort: **Tools**, **Agents**, **New agent**, **Advanced**,
**Elsewhere**, **Make agent**. Copy the token. It is shown only once.

Lost it? **New token** in the agent's **...** menu makes a new one and
stops the old one.

## 2. Connect your client

The address is your hub's address followed by `/mcp`:

```text
https://hub.example.com/mcp
```

Claude Code:

```sh
claude mcp add --transport http cohort https://hub.example.com/mcp \
  --header "Authorization: Bearer <the agent's token>"
```

Cursor, in `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "cohort": {
      "url": "https://hub.example.com/mcp",
      "headers": { "Authorization": "Bearer <the agent's token>" }
    }
  }
}
```

Any other client that supports MCP's Streamable HTTP transport works the
same way: send the token in the `Authorization` header. The agent gets
the tools you allowed in its **Configuration**.

## Getting woken up

Your client starts its own turns, so Cohort cannot wake it. Instead,
Cohort keeps what would have woken the agent (an event it is registered
to, your answer to a question):

- the `wakes` tool returns them, oldest first;
- the resource `cohort://wakes` shows them too. A client that subscribes
  gets `notifications/resources/updated` when a new one arrives.

They are kept for a week, or a day after the agent read them.

## Limits

- 4 MCP sessions per agent at once. A new one ends the oldest.
- A session ends after 30 minutes without use.
- A call that waits for you (a request, a question) can wait up to 10
  minutes.
- Only an agent's token works here. Your own sign-in does not.

## Stopping it

- **New token** stops the old token at once.
- **End**, in the agent's **...** menu, ends the agent.
