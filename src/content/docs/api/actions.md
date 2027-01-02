---
title: Actions
description: Every action of the realm's API, each with a request and a response you can copy.
---

## How to call an action

Every action is a `POST` request to `/api/actions/<action>`, with your API
key and a JSON body. The answer is JSON.

```sh
curl -X POST https://hub.example.com/api/actions/read \
  -H "Authorization: Bearer coh_your_key" \
  -H "Content-Type: application/json" \
  -d '{"file": "~/notes/plan.md"}'
```

Replace `hub.example.com` with your hub's address, and `coh_your_key`
with your key. You find the address in Cohort under **API**,
**Addresses**, and your keys under **API**, **All credentials**. The
examples below show only the action, the body and the response.

Over MCP, each action is a tool with the same name and the same fields.
See [Connect over MCP](/docs/api/mcp/).

### Fields many actions use

| Field | Meaning | Example |
| --- | --- | --- |
| `file` | A file, folder or live log. Give its path, its name, or its id from an earlier response. | `"~/notes/plan.md"`, `"plan.md"`, `"a-3f9c0e12ab45cd67"` |
| `path` | A file inside a folder, when `file` is the folder. | `"2026/q4.csv"` |
| `why` | A short reason. You see it if Cohort asks you first. | `"weekly summary"` |
| `ask` | `true` (default): if the file is set to Ask first, wait for your answer. `false`: fail at once instead. | `false` |

### Slow calls

A call waits up to 25 seconds for its answer. If it needs longer (a large
file, a search, or waiting for your approval), you get this instead:

```http
HTTP/1.1 202 Accepted

{"waiting": "aq-5c0e8a14f3b2"}
```

Then call `GET /api/actions/waits/aq-5c0e8a14f3b2` with the same key. It
waits another 25 seconds, and returns either `202` again or the final
answer.

### Say which workflow is calling

A workflow can say who it is with three headers. Cohort lists it under
**AI**, **Workflows**, and its calls can be read on their own. The values
are URL-encoded, so any name works. They change nothing about what the
key may do.

| Header | Value | Example |
| --- | --- | --- |
| `Cohort-Tool` | The tool that runs it | `n8n`, `Node-RED`, `script` |
| `Cohort-Workflow-Id` | Its id in that tool | `wf-12` |
| `Cohort-Workflow` | Its name | `Invoice%20inbox` |

The n8n and Node-RED nodes send them for you.

### Errors

A failed call returns an HTTP error status and a body like this:

```json
{"error": "it is closed to the realm's API", "code": "closed"}
```

| Code | Status | Meaning |
| --- | --- | --- |
| `closed` | 403 | It is set to Closed. |
| `not_allowed` | 403 | Not allowed by your settings, or the key is read only or limited to other sources. |
| `denied` | 403 | You said no. |
| `not_answered` | 502 | No answer yet from you or from the machine. |
| `unavailable` | 503 | The machine is offline. |
| `busy` | 503 | Cohort is busy. Wait as long as `Retry-After` says, then try again. |
| `too_many` | 429 | A limit was reached. |
| `too_large` | 413 | Too much data in one call. |
| `invalid` | 400 | A field is missing or wrong. |
| `not_found` | 404 | It does not exist, or is not yours. |
| `unauthorized` | 401 | The key is missing, revoked or expired. |
| `paused` | 423 | The key is paused in Cohort. Resume it there. |

## Find things

### whoami

Shows the key you are using and your limits. Good for testing a key.

**Request**

```http
POST /api/actions/whoami

{}
```

**Response**

```json
{
  "name": "n8n at home",
  "kind": "key",
  "read_only": false,
  "sources": null,
  "expires_at": "2027-03-15T10:00:00.000Z",
  "limits": {
    "max_calls_per_minute": 60, "max_calls_per_day": 5000, "max_data_out_mb_per_day": 100,
    "max_asks_waiting": 5, "notifications": false, "max_notifications_per_hour": 10
  }
}
```

`kind` is `key` or `app`. `sources` is `null` unless the key is limited to
some sources.

### sources

Lists your machines and cloud accounts.

**Request**

```http
POST /api/actions/sources

{}
```

**Response**

```json
{
  "sources": [
    { "id": "m-1a2b3c4d5e6f7a8b9c0d", "name": "Work laptop", "kind": "machine",
      "here": true, "system": "macOS 15.2", "search": "home" },
    { "id": "src-6f7a8b9c0d", "name": "Google Drive 1", "kind": "google_drive",
      "here": true, "system": null, "search": "whole" }
  ]
}
```

- `name`: the source's display name, the one you set in Cohort. Until you
  set one, a machine's is its own name and a Google Drive's is `Google
  Drive 1` and so on. `machines`, `stats`, `alarms` and events use
  the same names.
- `id`: a machine has the same `id` here and in `machines`.
- `kind`: `machine` or `google_drive`.
- `here`: `true` if it is online now.
- `search`: how far the key may search: `off`, `home` or `whole`.

A source set to Closed is not listed.

### browse

Lists one folder.

**Request**

```http
POST /api/actions/browse

{"source": "Work laptop", "folder": "~/notes"}
```

**Response**

```json
{
  "source": "Work laptop",
  "folder": "~/notes",
  "entries": [
    { "id": "a-7c21e0f4b9d35a61", "path": "~/notes/2026", "folder": true,
      "size": null, "modified": "2026-12-14T08:12:00.000Z", "kind": null, "artifact": null },
    { "id": "a-0b8d4e6f1a2c3b57", "path": "~/notes/plan.md", "folder": false,
      "size": 2048, "modified": "2026-12-15T07:30:00.000Z", "kind": "text",
      "artifact": "a-0b8d4e6f1a2c3b57" }
  ],
  "truncated": false
}
```

| Field | Meaning |
| --- | --- |
| `source` (required) | The source's name or id. |
| `folder` | `~` for home (the default), `/` for the top, or a folder's `id` from an earlier response. |

Up to 500 entries. Use an entry's `id` to browse into it or to read it.

### find

Searches your sources for a name or a path.

**Request**

```http
POST /api/actions/find

{"name": "plan.md"}
```

**Response**

```json
{
  "found": [
    { "source": "Work laptop", "source_id": "c-1a2b3c4d5e",
      "matches": [
        { "id": "a-0b8d4e6f1a2c3b57", "path": "~/notes/plan.md", "folder": false,
          "size": 2048, "modified": "2026-12-15T07:30:00.000Z", "kind": "text",
          "artifact": "a-0b8d4e6f1a2c3b57" }
      ] }
  ]
}
```

Add `"source": "Work laptop"` to search one source only.

### list

Lists the files, folders and logs a key can reach (set to Open or Ask
first).

**Request**

```http
POST /api/actions/list

{"kind": "log"}
```

**Response**

```json
{
  "artifacts": [
    { "id": "a-91e2d3c4b5a69788", "name": "nginx access", "kind": "log",
      "flow": "live", "format": "log", "where": "build-box", "access": "open" }
  ]
}
```

`kind` is optional: `file`, `folder`, `log` or `traffic`. `access` is
`open` or `ask`. Up to 500.

### describe

Tells you what a file or log is, and which fields you can filter on in a
[query](/docs/api/queries/).

**Request**

```http
POST /api/actions/describe

{"file": "~/logs/app.log"}
```

**Response**

```json
{
  "artifact": "a-5d6e7f8091a2b3c4",
  "name": "app.log",
  "kind": "text",
  "format": "log",
  "size": 1843200,
  "view": "log",
  "fields": ["time", "level", "source", "message"],
  "access": "open"
}
```

For a live log you get `live: true` and `described`: how many lines are
kept, how far back they go, and how fast they come.

## Read

Everything you read is passed through its mask first, on the machine
that holds it. Hidden values come back as `********`.

### read

Reads a file, a folder or a live log.

**Request**

```http
POST /api/actions/read

{"file": "~/notes/plan.md", "lines": {"from": 1, "to": 3}, "why": "weekly summary"}
```

**Response**

```json
{
  "artifact": "a-0b8d4e6f1a2c3b57",
  "name": "plan.md",
  "kind": "text",
  "text": "# Plan\n- Ship the API docs\n- Server key: ********",
  "lines": { "from": 1, "to": 3, "of": 42 }
}
```

| Field | Meaning |
| --- | --- |
| `file` (required) | The file, folder or live log. |
| `path` | A file inside the folder named by `file`. |
| `lines` | For text: `{"from": 1, "to": 200}`. Leave it out to read all. |
| `why`, `ask` | See [fields many actions use](#fields-many-actions-use). |

The response depends on what you read:

| You read | You get |
| --- | --- |
| Text | `kind: "text"`, `text`, `lines` |
| A PDF | `kind: "pdf"`, `pages`: `[{"page": 1, "text": "..."}]` |
| An image | `kind: "image"`, `content_type`, `base64` |
| A packet capture | `kind: "capture"`, `result` (the packets) |
| A folder | `folder: true`, `files`: `[{"path", "kind", "size", "modified"}]` |
| A live log | `live: true`, `result` (the newest lines) |

Videos, sounds, archives and other binary files cannot be read. Use
`download`.

### ask

Asks a question of a file or a log, such as "errors in the last hour,
grouped". Only the answer leaves the machine. See
[Queries](/docs/api/queries/) for everything a query can say.

**Request**

```http
POST /api/actions/ask

{
  "file": "~/logs/app.log",
  "query": {
    "range": { "since": "1h" },
    "where": { "level": ["error"] },
    "shape": { "group": { "by": "template", "top": 3 } }
  }
}
```

**Response**

```json
{
  "artifact": "a-5d6e7f8091a2b3c4",
  "name": "app.log",
  "result": {
    "view": "log",
    "groups": [
      { "key": "upstream timed out after <n>s upstream=<id>", "count": 37,
        "first": { "n": 10012, "time": "2026-12-15T08:44:10.000Z" },
        "last": { "n": 10230, "time": "2026-12-15T09:41:03.000Z" },
        "example": "upstream timed out after 30s upstream=payments" }
    ],
    "summary": { "scanned": 10231, "matched": 37, "hidden": 0 },
    "next": 10231
  }
}
```

### download

Gets a file as it is, in base64. Works only if **Download whole** is on
for that file. Up to 25 MB.

**Request**

```http
POST /api/actions/download

{"file": "~/reports/q4.pdf"}
```

**Response**

```json
{
  "artifact": "a-2c3d4e5f60718293",
  "name": "q4.pdf",
  "content_type": "application/pdf",
  "size": 48213,
  "base64": "JVBERi0xLjcKJ..."
}
```

The mask still applies. A PDF whose mask hides parts of it cannot be
downloaded; read it instead.

### follow

Gets the newest lines of a live log, then the lines after them on each
next call.

**Request**

```http
POST /api/actions/follow

{"file": "nginx access", "after": 10231}
```

**Response**

```json
{
  "artifact": "a-91e2d3c4b5a69788",
  "name": "nginx access",
  "result": {
    "view": "log",
    "records": [
      { "n": 10232, "time": "2026-12-15T09:41:05.000Z", "level": "info",
        "fields": { "source": "nginx" }, "text": "GET /api/cart 200 21ms" }
    ],
    "next": 10232
  }
}
```

Leave out `after` the first time. Then pass the last `next` as `after`.
You can also add a `query` to filter the lines.

## Get told when something happens

Things that happen on your machines and data sources are events: a
machine going away and coming back, a file changing, CPU busy, an error in
a log, and the ones you make. A program registers to the events it wants
and reads what happened with `receive`. You see what each key is
registered to on its page in Cohort (**Woken by**), and can add or remove
any there.

### events

Lists the events your key may register to.

**Request**

```http
POST /api/actions/events

{}
```

**Response**

```json
{
  "events": [
    { "id": "a-5d6e7f8091a2b3c4", "name": "Away and back", "about": "The machine no longer reaches Cohort, and reaches it again",
      "source_id": "m-4b5c6d7e8f9a0b1c2d3e", "source": "build-box", "condition": "away-back",
      "module": "os", "level": "info", "lasts": true, "system": true, "paused": false, "registered": false },
    { "id": "a-6e7f8091a2b3c4d5", "name": "CPU busy", "about": "CPU above 90% for 5 minutes",
      "source_id": "m-4b5c6d7e8f9a0b1c2d3e", "source": "build-box", "condition": "cpu-busy",
      "module": "cpu", "level": "warning", "lasts": true, "system": true, "paused": false, "registered": true }
  ]
}
```

- `system`: one of the machine's default events. Every machine's **File
  changes** and **Away and back** are open to every key that reaches the
  machine. Its other default events are open only where its **Stats and
  events** is on ([settings](/docs/api/settings/)). An event you made is
  open only where the key may read it.
- `level`: `info`, `warning` or `critical`.
- `lasts`: it is raised, then back to normal. If false, each time it
  happens is a moment.
- `registered`: your key is registered to it.

### subscribe

Registers your key to an event. Name it by `event` (its id or its name;
add `machine` where several machines have one of that name), or:

- `artifact` alone: that file's or folder's changes only (its source's
  **File changes**).
- `machine` alone: that machine going away and coming back.

**Request**

```http
POST /api/actions/subscribe

{"event": "CPU busy", "machine": "build-box"}
```

**Response**

```json
{"event": "a-6e7f8091a2b3c4d5", "name": "CPU busy", "subject": null}
```

A key can be registered to 50 events at once. A registration stands until
you or the program ends it. One the program has not read for 30 days is
ended by itself.

### unsubscribe

Ends a registration, named as in `subscribe`.

**Request**

```http
POST /api/actions/unsubscribe

{"artifact": "a-7c21e0f4b9d35a61"}
```

**Response**

```json
{"ended": "a-8091a2b3c4d5e6f7", "subject": "a-7c21e0f4b9d35a61"}
```

### receive

Returns what was told to your key after `after`. If nothing is there yet,
it waits up to 20 seconds (`wait`, 0 to 20) for something, then answers
with nothing. It is not counted in your calls a minute or a day: a key may
make 120 of these a minute.

**Request**

```http
POST /api/actions/receive

{"after": 0}
```

**Response**

```json
{
  "events": [
    { "id": 412, "woken_by": "event", "at": "2026-12-15T09:42:10.000Z",
      "text": "File changes on build-box: notes changed: plan.md",
      "event": { "event": "a-8091a2b3c4d5e6f7", "name": "File changes", "source": "build-box",
        "subject": "a-7c21e0f4b9d35a61", "about": "notes", "state": "said", "level": "info",
        "message": "notes changed: plan.md", "files": ["plan.md"], "at": "2026-12-15T09:42:09.000Z" } },
    { "id": 413, "woken_by": "event", "at": "2026-12-15T09:50:02.000Z",
      "text": "Away and back on build-box: Away",
      "event": { "event": "a-5d6e7f8091a2b3c4", "name": "Away and back", "source": "build-box",
        "about": "machine", "state": "raised", "level": "info", "message": "Away",
        "files": [], "at": "2026-12-15T09:50:01.000Z" } }
  ],
  "after": 413
}
```

Pass the returned `after` in your next call, and you never miss or repeat
anything. `woken_by` is `event` (an event you are registered to),
`ask` (your answer to a `request`), `question` (your answer to
`choose`), `write` (what became of a write that stopped waiting) or
`proposal`. Only `event` carries `event`: its `state` is `raised`,
`normal` (back to normal) or `said` (a moment), and `value`, `threshold`
and `message` where it has them. A log's line in `message` is under the
mask your key reads that log by.

Each state of an event is told every time. A moment is told at most once
a minute; the ones between are counted in the next ("and 3 more since").
What was told is kept for a week.

## Write

A program can write to a file only where you set **Write** to **Ask each
time** or **Allow always**, on the file or a folder it is in. Never with
a read only key. The machine that holds the file checks every write
itself. Up to 100 writes a day.

With **Ask each time**, the call waits for your answer (up to 10 minutes).
If you have not answered by then, the call ends with `not_answered`, and
the program is told what happened later through `receive` (`woken_by` is
`write`). If you deny it, the call ends with `denied`. If as many asks and
writes wait for you already as you allow, it ends with `too_many`.

Both answers say `how` the file was written: `create`, `replace` or
`append`.

### save

Creates a file, or replaces a file's whole content.

**Request**, to replace a file:

```http
POST /api/actions/save

{"file": "summary.md", "text": "# Summary\nAll good."}
```

**Request**, to create or replace a file in a folder:

```http
POST /api/actions/save

{"folder": "reports", "name": "2026/summary.md", "text": "# Summary\nAll good."}
```

**Response**

```json
{"artifact": "a-7c21e0f4b9d35a61", "name": "reports/2026/summary.md", "how": "create", "size": 20}
```

| Field | Meaning |
| --- | --- |
| `file` | The file's id, or its name if only one of your files has that name. |
| `folder` and `name` | Or the folder (id or name) and the file's path inside it. |
| `text`, `lines` or `base64` | The content: text, a list of lines, or bytes in base64. |

Up to 8 MB. Names with `..`, links, and secret names such as `.env` are
refused. A file in a folder is created where it is not there yet; its
folders are made with it.

### append

Adds to the end of a file, on a new line.

**Request**

```http
POST /api/actions/append

{"file": "deploys.log", "lines": ["2026-12-15 09:45 deployed v1.4.2"]}
```

**Response**

```json
{"artifact": "a-a1b2c3d4e5f60718", "name": "deploys.log", "how": "append", "size": 33}
```

Give `text` or `lines`. Up to 256 KB of text. The file must be there.

## Machines

`stats` and `alarms` work only on machines where you turned on **Stats and
alarms**.

### machines

Lists your machines.

**Request**

```http
POST /api/actions/machines

{}
```

**Response**

```json
{
  "machines": [
    { "id": "m-4b5c6d7e8f9a0b1c2d3e", "name": "build-box", "system": "Ubuntu 24.04.3 LTS",
      "here": true, "last_seen_at": "2026-12-15T09:41:00.000Z", "stats": true }
  ]
}
```

`stats` tells you whether you can read its stats and alarms, and register
to its default events.

### stats

Gets a machine's CPU, memory, disk and network over a time span.

**Request**

```http
POST /api/actions/stats

{"machine": "build-box", "from": "2026-12-15T08:00:00Z", "to": "2026-12-15T09:00:00Z"}
```

**Response**

```json
{
  "machine": "build-box",
  "from": "2026-12-15T08:00:00.000Z",
  "to": "2026-12-15T09:00:00.000Z",
  "step": 60,
  "points": [
    { "at": "2026-12-15T08:00:00.000Z", "cpu": 12.5, "cohort_cpu": 0.4,
      "mem_used": 8589934592, "mem_total": 17179869184, "cohort_mem": 157286400,
      "disk_read": 10240.0, "disk_write": 51200.0, "net_in": 120000.0, "net_out": 30000.0 }
  ],
  "cores": 8,
  "volumes": [ { "name": "/", "used": 412316860416, "total": 994662584320 } ],
  "interfaces": [ { "name": "eth0", "net_in": 120000.0, "net_out": 30000.0 } ],
  "processes": [],
  "alarms": []
}
```

- Without `from` and `to`, you get the last five minutes. You can go back
  30 days.
- `step` is the number of seconds between points. A long span is
  averaged, up to 360 points.
- CPU is in percent. Memory and disk sizes are in bytes. Disk and network
  rates are in bytes per second.
- Process names are never sent: `processes` is always empty.

### alarms

Gets a machine's alarms.

**Request**

```http
POST /api/actions/alarms

{"machine": "build-box"}
```

**Response**

```json
{
  "machine": "build-box",
  "alarms": [
    { "artifact_id": "a-6c7d8e9fa0b1c2d3", "title": "CPU busy", "module": "CPU",
      "n": 3, "level": "warning", "state": "raised",
      "about": "CPU above 90% for 5 minutes", "value": 97.2, "threshold": 90.0,
      "peak": 99.1, "message": "CPU at 97%", "times": 1,
      "started_at": "2026-12-15T09:30:00.000Z",
      "normal_at": null, "off_at": null, "off_by": null }
  ]
}
```

`level` is `info`, `warning` or `critical`. `state` is `raised` (still
happening), `normal` (over, not yet turned off) or `off`.

## Start and stop

You can start a log, a traffic capture or an event on a machine where you
turned on **May start** for that kind. Only Cohort's own templates and
conditions can be started, never your own command. Up to 5 at once. A
read only key cannot start anything.

### start

Start a log from a template:

**Request**

```http
POST /api/actions/start

{"machine": "build-box", "template": "service-log", "values": {"unit": "nginx"}, "name": "nginx log"}
```

**Response**

```json
{"artifact": "a-b2c3d4e5f6071829", "name": "nginx log", "kind": "log", "machine": "build-box"}
```

Start an event from a condition:

**Request**

```http
POST /api/actions/start

{"machine": "build-box", "condition": "cpu-busy", "values": {"line": 85, "minutes": 10}}
```

**Response**

```json
{"artifact": "a-c3d4e5f607182930", "name": "CPU busy", "kind": "events", "machine": "build-box"}
```

| Field | Meaning |
| --- | --- |
| `machine` (required) | The machine's name or id. |
| `template` or `condition` | What to start (one of the two). |
| `values` | The template's or condition's settings. Leave out to use the defaults. |
| `name` | A name for it. |
| `clears` | For an event: turn its alarms off by themselves when things are back to normal. |

Templates: `system-log`, `application-log`, `kernel-log`, `service-log`,
`event-log`, `security-log`, `web-server`, `postgresql`,
`packet-capture`. Some conditions: `cpu-busy`, `memory-low`,
`volume-filling`, `process-cpu`, `program-stops`, `log-says`,
`failed-sign-ins`. The full lists are in Cohort, under **New artifact**
(see [Logs](/docs/logs/) and [Events](/docs/events/)).

What you start is like anything else in your realm: it is Ask first until
you open it.

### stop

Stops something you started with `start`. Nothing else can be stopped.

**Request**

```http
POST /api/actions/stop

{"artifact": "a-b2c3d4e5f6071829"}
```

**Response**

```json
{"artifact": "a-b2c3d4e5f6071829", "name": "nginx log", "stopped": true}
```

## Ask you

### request

Asks you for access to a file, folder or log, with a reason. You answer
in Cohort, on your **Overview**.

**Request**

```http
POST /api/actions/request

{"file": "~/reports/q4.pdf", "why": "add Q4 numbers to the summary", "wait": true}
```

**Response**

```json
{"artifact": "a-2c3d4e5f60718293", "name": "q4.pdf", "ask": "aa-1f2e3d4c5b", "status": "granted"}
```

`status` is `waiting`, `granted` or `denied`. With `"wait": true`, the
call waits up to 10 minutes for your answer. Without it, it returns at
once, and your answer comes later as an event.

### choose

Asks you to pick from options, and waits for your pick (up to 10
minutes). You answer in Cohort, on your **Overview** under **Waiting on
you**.

**Request**

```http
POST /api/actions/choose

{
  "question": "Which report should I update?",
  "options": [{"label": "Q3"}, {"label": "Q4", "detail": "draft"}],
  "why": "two reports match"
}
```

**Response**

```json
{"question": "q-9a8b7c6d5e", "status": "answered", "picked": [1], "words": null}
```

`picked` lists the indexes of the options you chose (from 0). `words` is
what you typed, if you wrote your own answer. Add `"multiple": true` to
allow several picks, or `"other": false` to stop you typing your own.

If the call stops waiting before you answer, your answer comes later as an
event, with `woken_by` set to `question`.

### notify

Sends you a short notification. Works only if you turned on
**Notifications**. Up to 10 an hour.

**Request**

```http
POST /api/actions/notify

{"text": "Nightly backup finished: 2.1 GB"}
```

**Response**

```json
{"sent": true}
```

1 to 300 characters.

## Not in the API

Collaborations, comments and messages with other people are not part of
the API. Neither are your settings, your keys, or answering requests.
These stay with you.
