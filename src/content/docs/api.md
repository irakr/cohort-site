---
title: The realm's API
description: Let your own programs, AI agents and workflows read, search and write in your realm, over HTTP or MCP.
---

Your realm is everything Cohort can reach for you: your machines, your
cloud accounts, your uploads, and the files, logs and events in them.

The realm's API lets a program use them: an AI agent, an n8n or Node-RED
workflow, or a script. It calls Cohort over HTTP or MCP with an API key.
You decide in Cohort what it can read and write, and you can see every
call it makes.

## Quick start

1. In Cohort, click **API** in the sidebar, then **All credentials**,
   **New API key**. Give it a name, choose when it expires, and copy the key. It starts
   with `coh_` and is shown only once.
2. Call `whoami` to check the key:

   ```sh
   curl -X POST https://hub.example.com/api/actions/whoami \
     -H "Authorization: Bearer coh_your_key"
   ```

   ```json
   {
     "name": "my script", "kind": "key", "read_only": false, "sources": null,
     "expires_at": "2027-03-15T10:00:00.000Z",
     "limits": {
       "max_calls_per_minute": 60, "max_calls_per_day": 5000,
       "max_data_out_mb_per_day": 100, "max_asks_waiting": 5,
       "notifications": false, "max_notifications_per_hour": 10
     }
   }
   ```

3. Read a file:

   ```sh
   curl -X POST https://hub.example.com/api/actions/read \
     -H "Authorization: Bearer coh_your_key" \
     -H "Content-Type: application/json" \
     -d '{"file": "~/notes/plan.md", "why": "weekly summary"}'
   ```

   By default every file is set to **Ask first**, so Cohort asks you. Open
   the **Overview** and choose **Allow**. The call then
   returns the file:

   ```json
   {"artifact": "a-0b8d4e6f1a2c3b57", "name": "plan.md", "kind": "text",
    "text": "# Plan\n- Ship the API docs\n- Server key: ********",
    "lines": {"from": 1, "to": 42, "of": 42}}
   ```

   Secrets are hidden (`********`) by the file's mask before the text
   leaves your machine.

Use your hub's address in place of `hub.example.com`. You can copy it from
**API**, **Addresses**.

## The pages in this section

- [What programs reach](/docs/api/settings/): what a key may read, write
  and start, and where you set it.
- [Actions](/docs/api/actions/): every action, with a request and a
  response.
- [Queries](/docs/api/queries/): how to ask a file or a log a question.
- [Connect over MCP](/docs/api/mcp/): Claude Desktop, Claude Code, Cursor.
- [n8n and Node-RED](/docs/api/workflows/): ready-made nodes.

## Keys and apps

There are two ways for a program to sign in:

- **API key.** For scripts, workflows and any program where you can set a
  header: `Authorization: Bearer coh_...`. When you make a key you can
  also make it **Read only**, or limit it to **Only these sources**.
- **Signed-in app.** For apps that connect by address alone, like Claude
  Desktop. The app opens Cohort in your browser and you choose **Allow**.
  See [Connect over MCP](/docs/api/mcp/).

Both are listed under **API**, **All credentials**. **Revoke** (a
key) or **Sign out** (an app) stops it at once.

From a terminal: `cohort keys new "my script"` makes a key, and
`cohort keys` lists them.

## How a call works

Every action is `POST /api/actions/<action>` with a JSON body.

- A call waits up to 25 seconds. If the work takes longer, you get
  `202 {"waiting": "aq-..."}`; ask again with
  `GET /api/actions/waits/aq-...` until you get the answer.
- An error comes back as `{"error": "...", "code": "..."}`. The codes are
  listed on [Actions](/docs/api/actions/#errors).

## Limits

These apply to all your keys and apps together. Change them under
**API**, **Limits**.

| Limit | Default |
| --- | --- |
| Calls a minute | 60 |
| Calls a day | 5,000 |
| Data sent out a day | 100 MB |
| Requests waiting for you at once | 5 |
| Notifications | Off (10 an hour when on) |

Fixed limits: 50 calls running at once, 50 event registrations per key, 5 things started at once, 100 writes a
day, 8 MB per saved file, 25 MB per download, and 450 files a minute (75 at
once) for all your keys, apps and agents together.

## What a program can never do

- Run its own commands on your machines.
- See what a mask hides, or read secret files such as keys or `.env`.
- Change your settings, make keys, share with other people, or answer
  requests for you.
- Delete files, or write to one where you have not turned on **Write**.

## See what programs do

Click **API** in the sidebar. Its pages are:

- **Overview:** for today, 7 days or 30 days, how many calls came in and
  were refused, how much data left, which keys and apps used it, and what
  was reached most.
- **Calls:** every call, with its response and code, and your answer if
  it asked you. Search it, or filter by key or type. Click a call to see
  its request and its response.
- **All credentials:** your keys and signed-in apps.
- **Rules:** your defaults and what each machine allows.
- **Limits:** the limits, asks and notifications.
- **Addresses:** the addresses programs call, over HTTP and MCP.

Requests waiting for you are on the **Dashboard**'s **Overview**, and you
answer them there. **Topology**, also under **Dashboard**, is a map of
your programs, machines, data sources and agents, with lines to what each
can reach. Click anything to see who has access to it and to change its
settings.

Calls are kept for 30 days. What is inside your files is never kept with
them: a call that read a file shows its size, such as `[1 KB, not kept]`.
