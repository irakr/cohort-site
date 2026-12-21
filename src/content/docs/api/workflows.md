---
title: n8n and Node-RED
description: Use Cohort in your own n8n or Node-RED workflows - read and search files, save files, and start a workflow when something changes.
---

Cohort has ready-made nodes for n8n and Node-RED. Your workflows stay in
your own n8n or Node-RED. The nodes call the [realm's API](/docs/api/)
with an API key. What the key can reach is set in Cohort (see
[What programs reach](/docs/api/settings/)).

## Before you start

1. In Cohort: **AI**, **Workflows**, **Connect a workflow**. Enter the
   workflow's name, choose n8n or Node-RED, then **Make key**. Copy the
   key (it starts with `coh_`). A key for each workflow lets you pause
   one workflow without stopping the others.
2. Open what the workflow needs: for example, set a folder to **Open** and
   set **Write** to **Ask each time** or **Allow always** for the folder it
   saves into.

## n8n

### Install

In n8n: **Settings**, **Community nodes**, **Install**, then enter
`n8n-nodes-cohort`. Or on the machine that runs n8n:

```sh
cd ~/.n8n/nodes
npm install n8n-nodes-cohort
```

Restart n8n.

### Add the credential

Create a **Cohort API** credential:

- **Hub Address:** `https://hub.example.com` (your hub)
- **API Key:** `coh_your_key`

n8n tests it when you save.

### Example: a daily error report

Every morning, count yesterday's errors in a log and save the result as a
file:

1. n8n's **Schedule Trigger**, every day at 08:00.
2. **Cohort**, **File**, **Ask a Question**:
   - **File:** `~/logs/app.log`
   - **Question:**
     `{"range": {"since": "1d"}, "where": {"level": ["error"]}, "shape": {"group": {"by": "template", "top": 10}}}`
3. **Cohort**, **File**, **Save**:
   - **Save To:** A Folder
   - **Folder:** `reports`
   - **File Name:** `errors-{{ $now.toFormat('yyyy-MM-dd') }}.json`
   - **Save From:** Text
   - **Text:** `{{ JSON.stringify($json.result.groups, null, 2) }}`

Step 2 returns the same JSON as the [`ask`](/docs/api/actions/#ask)
action. For this to work, `app.log` must be **Open** (or you allow it
once), and **Write** must be **Allow always** for `reports` (with **Ask
each time**, each morning's file waits for your yes).

### The Cohort node

| Resource | Operation | What it does | Fields |
| --- | --- | --- | --- |
| File | Find | Search your sources | Name; Source |
| File | Read | Read a file, folder or log | File; Path, From Line, To Line, Why, Ask First |
| File | Ask a Question | Run a [query](/docs/api/queries/) | File, Question (JSON); Path, Why, Ask First |
| File | Request | Ask you for access | File, Why, Wait for Answer |
| File | Save | Create a file, or replace one whole | Save To (A File: File; A Folder: Folder, File Name), Save From (Text or Binary) |
| File | Append | Add to the end of a file | File, Lines |

**File** can be a path (`~/reports/q4.pdf`), a name, or an id
(`a-...`). The output is the same JSON as the API's
[actions](/docs/api/actions/). An image read is put in the item's binary
data.

With **Ask First** on, reading a file set to Ask first waits for your
answer. With it off, the node fails at once.

### The Cohort Trigger

Starts the workflow for each thing Cohort tells the key: an event it is
registered to happened (a file changed, a machine went offline, CPU
busy), or you answered a request. Each item has `id`, `at`, `text`,
`woken_by`, and for an event `event`. When you activate the workflow, it
starts from that moment.

**Listen To** registers the key while the workflow is active: **Nothing
More** (only what the key is registered to in Cohort), **Event** (by its
name or ID; under **Options**, **Machine** where several machines have
one of that name), **File or Folder** (its changes alone) or **Machine**
(that machine away and back).

## Node-RED

### Install

In Node-RED: **Manage palette**, **Install**, then search for
`node-red-contrib-cohort`. Or in your Node-RED folder:

```sh
cd ~/.node-red
npm install node-red-contrib-cohort
```

Restart Node-RED. It needs Node.js 20.3 or later.

### Add the API

Open any Cohort node and add a **Cohort API** with your **Hub address**
and **API key**. Deploy, then click **Check** to test it.

### Example: know when a machine goes offline

1. **cohort in**, with **Listen to** set to **Machine** and **What** to
   `build-box`.
2. **debug** (or a node that sends you a message).

When the machine goes offline, **cohort in** sends:

```json
{"topic": "event", "payload": "Away and back on build-box: Away",
 "cohort": {"id": 413, "at": "2026-12-15T09:50:02.000Z", "woken_by": "event",
   "event": {"name": "Away and back", "source": "build-box", "state": "raised", "level": "info"}}}
```

When it comes back, the payload is `Away and back on build-box: Back`.

### The cohort node

| Operation | Input | Output in `msg.payload` |
| --- | --- | --- |
| Find | `msg.file` (a name or path), `msg.source` | The matches |
| Read | `msg.file`, `msg.path`, `msg.lines` (`{"from": 1, "to": 50}`), `msg.why` | The text, pages, image or files |
| Ask a question | `msg.file`, `msg.path`, `msg.query`, `msg.why` | The answer |
| Save | `msg.file`, or `msg.folder` and `msg.filename`; `msg.payload` | The file, how it was written and its size |
| Append | `msg.file`, `msg.payload` (text or lines) | The file, how and size |
| Request | `msg.file`, `msg.why`, `msg.wait` | The request and its status |

A `msg` value replaces the value set in the node.

### The cohort in node

Sends one message for each thing Cohort tells the key. What happens while
Node-RED is stopped is not sent.

**Listen to** (optional) registers the key when you deploy, and ends that
when the node stops: **Event** (**What** is its name or ID, **On
machine** where several machines have one of that name), **File or
folder** (its changes alone), **Machine** (away and back), or **Nothing
more** (only what the key is registered to in Cohort).

## Errors

Both tools show Cohort's error message and its code, such as `closed`,
`not_allowed`, `denied`, `unauthorized` (check the key) or `paused`
(resume the key in Cohort). All codes are
listed on [Actions](/docs/api/actions/#errors).

## See and pause your workflows

The nodes tell Cohort which workflow is calling. In Cohort, **AI**,
**Workflows** lists every workflow seen with your keys: its tool, its
key, when it last called and its calls in the last 24 hours. Click a
workflow to see its calls.

**Pause** stops every call with that workflow's key until you click
**Resume**. Calls fail with the code `paused`. If several workflows use
the same key, all of them stop.

## Without these nodes

Any tool that can send HTTP requests works the same way:

```sh
curl -X POST https://hub.example.com/api/actions/receive \
  -H "Authorization: Bearer coh_your_key" \
  -H "Content-Type: application/json" \
  -H "Cohort-Tool: script" \
  -H "Cohort-Workflow: Nightly%20check" \
  -d '{"after": 412}'
```

Register once with `subscribe`, then call `receive` in a loop, passing the
last `after`, to get every event.
