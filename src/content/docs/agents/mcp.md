---
title: Connect an outside agent
description: Let Claude Code, Claude Desktop, Cursor or any MCP client use Cohort's tools as an agent of yours, with nothing installed where it runs.
---

An agent that Cohort does not run, such as Claude Code, Claude Desktop,
Cursor or an agent you host, can use Cohort's tools through the hub's
MCP endpoint. Nothing of Cohort is installed where it runs: it needs the
address and a sign-in.

The address is your hub's public address followed by `/mcp`. On these
pages it is written as:

```
https://hub.example.com/mcp
```

Use your own hub's address in its place, or Cohort's hub if that is the
one you sign in to.

The agent is an agent of yours, like one Cohort runs: it sees what you
have, reads only what you give it access to and under the mask you set,
asks you for the rest, and everything it does is shown to others as
yours. It gets the same tools as any agent of yours, limited by the
capabilities you set in its **Configuration**. See
[Agents](/docs/agents/).

## Two ways to sign in

- **With the agent's token:** for clients that let you add a header
  (Claude Code, Cursor, scripts). Make the agent in Cohort first:
  **Tools**, **Agents**, **New agent**, **Advanced**, **Elsewhere**,
  **Make agent**. The token is shown once; **New token** in the agent's
  **...** gives another and ends the old one.
- **By signing in (OAuth):** for clients that add a server by its
  address alone (Claude Desktop and claude.ai connectors). The client
  opens Cohort in your browser; you sign in, choose a new agent or one
  you have, and **Allow**. Nothing to copy.

## Claude Code

With a token:

```sh
claude mcp add --transport http cohort https://hub.example.com/mcp \
  --header "Authorization: Bearer <the agent's token>"
```

Or leave out `--header`: Claude Code then signs in by OAuth, as below,
the first time it uses the server (`/mcp` in Claude Code shows it).

## Claude Desktop and claude.ai

**Settings**, **Connectors**, **Add custom connector**. Name it Cohort and
give the address. **Connect** opens Cohort in the browser:

1. Sign in, if the browser is not signed in yet.
2. "Connect Claude as an agent of yours?": under **Agent**, choose **New
   agent** (and its **Name**) or one of your agents.
3. **Allow**. The browser goes back to Claude, which lists Cohort's
   tools.

**Deny** sends it back with no access.

## Cursor

In `~/.cursor/mcp.json` (or the project's `.cursor/mcp.json`):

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

## Any other client

Any client of MCP's Streamable HTTP transport works: a header carrying
the token, or OAuth 2.1 as MCP specifies it. The hub publishes where to
sign in:

- `/.well-known/oauth-protected-resource/mcp` (RFC 9728), named in the
  `WWW-Authenticate` header of a `401` from `/mcp`;
- `/.well-known/oauth-authorization-server` (RFC 8414);
- `/oauth/register` (dynamic client registration, RFC 7591),
  `/oauth/authorize` (authorization code with PKCE, S256),
  `/oauth/token` (the code, and refresh tokens).

An access token lasts an hour. A refresh token is replaced on every use;
one used twice ends the connection, and you are told.

## Being woken

A server cannot make a client start a turn, so what would wake an agent
Cohort runs (a watch of its that matched, the answer to an ask or a
question it stopped waiting for) is kept for this one:

- the `wakes` tool reads what woke it, oldest first, and takes it;
- the resource `cohort://wakes` is the same, read without taking it. A
  client that subscribes (`resources/subscribe`) and keeps the MCP
  session's stream open (`GET /mcp`) hears
  `notifications/resources/updated` when something new is kept.

A wake is kept for a week, a day once taken.

## Limits

- 4 MCP sessions an agent at once; a new one ends the oldest.
- A session unused for 30 minutes ends; the client starts another.
- A call that waits (an ask for a file, a question to you) says it is
  still working every 20 seconds, so neither the client nor the network
  ends it; it waits up to 10 minutes. Cancelling it in the client ends
  it.
- Only an agent's credential is taken: a person's sign-in is refused.

## Ending access

- The agent's **Configuration** lists its **Connections** (the client,
  when it was made and last used). **Revoke** ends one at once: its next
  call is refused and its sessions end.
- **New token** ends every sign-in of the agent; a connection signs in
  again by its refresh token.
- **End** in the agent's **...** ends everything.

## For the hub's operator

OAuth needs the hub's public address, which the hosting script sets
(see [Host a hub](/docs/hosting/hub/)). The page where a person allows
the connection is the web app's, so the web app must be hosted beside
the hub (see [Host the web app](/docs/hosting/web-app/)). Without a
public address, the token alone works.
