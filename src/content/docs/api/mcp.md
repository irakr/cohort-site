---
title: Connect over MCP
description: Use your realm from Claude Desktop, Claude Code, Cursor or any MCP client.
---

The realm's API is also an MCP server. AI apps that support MCP can use
every [action](/docs/api/actions/) as a tool: `read`, `find`, `ask`,
`save`, `subscribe` and the rest, with the same fields.

The address is your hub's address followed by `/mcp`, for example:

```text
https://hub.example.com/mcp
```

You can copy it from **API**, **Addresses**, under **MCP**.

## Claude Desktop and claude.ai

1. **Settings**, **Connectors**, **Add custom connector**.
2. Name it `Cohort` and paste the address.
3. Click **Connect**. Cohort opens in your browser. Sign in if asked.
4. Cohort shows **Allow Claude?**. Change the name if you like, then click
   **Allow**.

Claude now lists Cohort's tools. The connection appears under
**API**, **All credentials**, **Signed-in apps**, where **Sign out** ends
it.

## Claude Code

With an API key:

```sh
claude mcp add --transport http cohort https://hub.example.com/mcp \
  --header "Authorization: Bearer coh_your_key"
```

Without `--header`, Claude Code opens your browser to sign in, as above.

## Cursor

In `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "cohort": {
      "url": "https://hub.example.com/mcp",
      "headers": { "Authorization": "Bearer coh_your_key" }
    }
  }
}
```

## What a tool call looks like

You ask Claude "What does my plan say?". Claude calls the `read` tool:

```json
{"jsonrpc": "2.0", "id": 7, "method": "tools/call",
 "params": {"name": "read", "arguments": {"file": "~/notes/plan.md", "why": "the user asked"}}}
```

Cohort answers with the same JSON as the HTTP action, as text for the
model and as `structuredContent`:

```json
{"jsonrpc": "2.0", "id": 7, "result": {
  "content": [{"type": "text", "text": "{\n  \"name\": \"plan.md\",\n  \"text\": \"# Plan ...\"\n}"}],
  "structuredContent": {"artifact": "a-0b8d4e6f1a2c3b57", "name": "plan.md", "kind": "text",
    "text": "# Plan\n- Ship the API docs", "lines": {"from": 1, "to": 2, "of": 2}}
}}
```

If the file is set to **Ask first**, the call waits until you click
**Allow** in Cohort.

## Other clients

Any client that supports MCP's Streamable HTTP transport works. It can
send an API key in the `Authorization` header, or sign in with OAuth 2.1.
For OAuth, the hub publishes:

| Address | What it is |
| --- | --- |
| `/.well-known/oauth-protected-resource/mcp` | Where to sign in (RFC 9728). Also named in the `WWW-Authenticate` header of a `401` from `/mcp`. |
| `/.well-known/oauth-authorization-server` | The server's details (RFC 8414). |
| `/oauth/register` | Client registration (RFC 7591). The redirect must be `https`, or `localhost` on any port. |
| `/oauth/authorize` | Sign-in, with PKCE (S256). |
| `/oauth/token` | Tokens and refresh tokens. |

An access token lasts an hour. A refresh token works once; using it twice
ends the connection, and Cohort tells you.

## Getting told about events

The `events` tool lists the events the client may register to, and
`subscribe` and `unsubscribe` register it and end that. MCP clients
cannot be woken up by a server. So when an event it is registered to
happens, Cohort keeps it for the client:

- the `receive` tool returns them (pass the last `after` to get only new
  ones);
- the resource `cohort://wakes` shows them too. A client that subscribes
  to it gets `notifications/resources/updated` when a new one arrives.

Events are kept for a week.

## Limits

- 4 MCP sessions per key or app at once. A new one ends the oldest.
- A session ends after 30 minutes without use. The client starts a new
  one.
- A tool call can wait up to 15 minutes, for example for your approval.
  Cohort sends a progress message every 20 seconds so the connection
  stays open.
- Revoking the key, or signing the app out, ends its sessions at once.
- Your account's call limits apply to MCP and HTTP together.

## For the hub's operator

OAuth needs the hub's public address and the web app hosted beside the
hub. See [Host a hub](/docs/hosting/hub/) and
[Host the web app](/docs/hosting/web-app/). Without them, API keys still
work.

## Your own agents

An agent you made in Cohort and run somewhere else also uses `/mcp`, but
with the agent's token and the agent tools. See
[An agent of yours run elsewhere](/docs/agents/mcp/).
