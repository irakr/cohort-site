---
title: Queries
description: Ask a file or a log a question - errors in the last hour, a count, the most common lines - and get only the answer back.
---

A query is a JSON object you send with `ask` or `follow`. It
says which lines to look at, which to keep, and what to send back. The
machine that holds the file runs it after the mask, so only the answer
leaves the machine.

## Examples

### Errors in the last hour

**Request**

```http
POST /api/actions/ask

{"file": "~/logs/app.log", "query": {"range": {"since": "1h"}, "where": {"level": ["error"]}}}
```

**Response**

```json
{
  "artifact": "a-5d6e7f8091a2b3c4",
  "name": "app.log",
  "result": {
    "view": "log",
    "records": [
      { "n": 10230, "time": "2026-12-15T09:41:03.000Z", "level": "error",
        "fields": { "source": "api" }, "text": "upstream timed out after 30s upstream=payments" }
    ],
    "summary": { "scanned": 1840, "matched": 1, "hidden": 0 },
    "next": 10230
  }
}
```

### How many lines contain "timeout"

**Request body**

```json
{"file": "~/logs/app.log", "query": {"where": {"match": "timeout"}, "shape": "count"}}
```

**Response**

```json
{"result": {"view": "log", "summary": {"scanned": 10231, "matched": 37, "hidden": 0}, "next": 10231}}
```

### The most common errors, grouped

**Request body**

```json
{"file": "~/logs/app.log",
 "query": {"where": {"level": ["error"]}, "shape": {"group": {"by": "template", "top": 5}}}}
```

**Response**

```json
{
  "result": {
    "view": "log",
    "groups": [
      { "key": "upstream timed out after <n>s upstream=<id>", "count": 37,
        "first": { "n": 10012, "time": "2026-12-15T08:44:10.000Z" },
        "last": { "n": 10230, "time": "2026-12-15T09:41:03.000Z" },
        "example": "upstream timed out after 30s upstream=payments" }
    ]
  }
}
```

Grouping by `template` puts lines together that differ only in numbers,
ids, times or addresses.

### Errors per minute

**Request body**

```json
{"file": "~/logs/app.log",
 "query": {"range": {"since": "30m"}, "where": {"level": ["error"]}, "shape": {"histogram": {"every": "1m"}}}}
```

**Response**

```json
{"result": {"view": "log", "buckets": [
  {"start": "2026-12-15T09:40:00.000Z", "count": 4, "levels": {"error": 4}},
  {"start": "2026-12-15T09:41:00.000Z", "count": 1, "levels": {"error": 1}}
]}}
```

### DNS packets to one address

For traffic and packet captures, `filter` uses Wireshark's display filter
syntax:

```json
{"file": "office traffic", "query": {"where": {"filter": "dns && ip.dst == 10.0.4.12"}, "limit": {"records": 50}}}
```

## The parts of a query

All parts are optional.

```json
{
  "range": { "since": "1h" },
  "where": { "level": ["error", "warning"], "match": "timeout" },
  "shape": "records",
  "limit": { "records": 200 }
}
```

### range: where to look

| Field | Meaning | Example |
| --- | --- | --- |
| `since`, `until` | A time span back from now, or a date and time. | `"30s"`, `"10m"`, `"2h"`, `"1d"`, `"1w"`, `"2026-12-15T08:00:00Z"` |
| `from`, `to` | Line numbers, both included. | `1`, `500` |
| `tail` | Only the last N lines. | `2000` |

### where: which lines to keep

| Field | Meaning | Example |
| --- | --- | --- |
| `level` | Keep these levels: `error`, `warning`, `info`, `debug`. | `["error"]` |
| `match` | Keep lines that match this regular expression. | `"timeout"` |
| `exclude` | Drop lines that match this one. | `"healthcheck"` |
| `match_case` | Make `match` and `exclude` case sensitive. | `true` |
| `filter` | A Wireshark-style filter on the fields. | `"source == \"nginx\""`, `"tcp.port == 443"` |

Each line is read as a record with fields. Which fields depends on the
file's format, and `describe` lists them:

| Format | Fields |
| --- | --- |
| Logs (syslog, journald, the macOS and Windows logs, web server logs) | `time`, `level`, `source`, `message` |
| Packets | Wireshark's names, like `ip.addr`, `tcp.port`, `dns.qry.name` |
| JSON lines | Each line's keys |
| Other text | The line itself |

### shape: what to send back

| Shape | You get |
| --- | --- |
| `"records"` (default) | The matching lines. |
| `"count"` | Only the counts. |
| `{"group": {"by": "template", "top": 20}}` | One row per kind of line, with a count. `by` can also be a field name. |
| `{"histogram": {"every": "1m"}}` | How many lines in each time span. |
| `{"distinct": {"field": "source", "top": 20}}` | The values of one field, with counts. |

### limit: how much

| Field | Default | Maximum |
| --- | --- | --- |
| `records` | 200 | 2,000 |
| `chars` | 40,000 | 200,000 |
| `seconds` (time spent looking) | 5 | 30 |
| `newest` | `false`: keep the first matches. `true`: keep the newest. | |

If you ask for more than the maximum, you get the maximum and a note
saying so.

### Reading on

Every answer has `next`. Send it as `after` in your next query to
continue where you stopped, without reading any line twice.

For a live log, `follow` waits for new lines:
`"follow": {"seconds": 30, "until": "match"}` waits up to 30 seconds for
a match (120 seconds at most).

## The answer

| Field | Meaning |
| --- | --- |
| `records` | The lines: `n` (line number), `time`, `level`, `fields`, `text`. |
| `groups`, `buckets`, `values` | Filled for the `group`, `histogram` and `distinct` shapes. |
| `summary` | `scanned` (lines looked at), `matched`, `hidden` (lines the mask hid). |
| `truncated` | Why it stopped early, and how many more there are. |
| `next` | Where to continue. |
| `notes` | Anything worth knowing, like a limit that was lowered. |

## Being told about a log

To be told when a live log says something, make an event on it in Cohort:
on the log's page, filter it with **Find**, then click **New event**. The
event keeps the `where` part of the question, and every new line is
checked against it on the machine that holds the log. A program
registers to that event with `subscribe` and reads what it says with
`receive` ([Actions](/docs/api/actions/#get-told-when-something-happens)).
