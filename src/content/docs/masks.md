---
title: Masks
description: Choose exactly what of a file or a log each person gets, with Cohort's masks or your own filters.
---

A mask decides which parts of a shared file or log another person gets.

The mask runs on the machine that holds the file, before anything is sent.
What the mask hides never leaves that machine. For files you uploaded from
the web app or keep in Google Drive, Cohort's hub applies the same mask,
because that is where the file is read.

- A **filter** does one thing. It hides one kind of value (for example
  Stripe keys, IPv4 addresses or email addresses), or keeps only some lines
  (for example errors and warnings).
- A **mask** is a set of filters that are switched on. Cohort has its own
  masks, and you can make your own.
- **Each reader has their own mask.** Alex and Sam can read the same file,
  each under a different mask.

## Example

This is a log file on your machine:

```text
2026-09-30T10:00:01Z INFO  api started on 10.0.4.17:8080
2026-09-30T10:00:05Z INFO  user dana@example.com signed in from 192.168.1.48
2026-09-30T10:00:09Z DEBUG connecting with password=hunter2 to db.internal
2026-09-30T10:00:12Z ERROR timeout talking to payments at 10.0.4.22
TypeError: cannot read properties of undefined
    at Checkout.submit (checkout.ts:88)
    at main (index.ts:12)
2026-09-30T10:00:15Z WARN  retrying in 5s
```

Under **Safe default**, the reader gets this:

```text
2026-09-30T10:00:01Z INFO  api started on ip-1:8080
2026-09-30T10:00:05Z INFO  user ******** signed in from ip-2
2026-09-30T10:00:09Z DEBUG connecting with password=******** to host-1
2026-09-30T10:00:12Z ERROR timeout talking to payments at ip-3
TypeError: cannot read properties of undefined
    at Checkout.submit (checkout.ts:88)
    at main (index.ts:12)
2026-09-30T10:00:15Z WARN  retrying in 5s
```

- Secrets and personal values become the marker `********`.
- Addresses and internal host names become numbered names (`ip-1`, `ip-2`,
  `host-1`). The same address always gets the same name in one file, so the
  reader can still tell them apart.

Under **Show errors and warnings only**, the reader gets this:

```text
********
********
********
2026-09-30T10:00:12Z ERROR timeout talking to payments at ip-1
********
********
********
2026-09-30T10:00:15Z WARN  retrying in 5s
```

Each hidden line becomes `********`. The number of lines stays the same, so
line numbers still match the original file.

A config file, before:

```text
# payments service
DB_HOST=db.internal
DB_PORT=5432
DB_PASSWORD=hunter2
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
SUPPORT_EMAIL=support@example.com
```

The same file under **Safe default**:

```text
# payments service
DB_HOST=host-1
DB_PORT=5432
DB_PASSWORD=********
AWS_ACCESS_KEY_ID=********
SUPPORT_EMAIL=********
```

## Cohort's masks

Each mask is made for one kind of file: a text, a PDF, an image, a log or
traffic. Cohort shows you only the masks that fit the file you are sharing.
Masks made for the file's format are listed first.

| Mask | What the reader gets |
| --- | --- |
| **Safe default** | Everything, with secrets, network details and personal values hidden. This is the default for every kind of file. |
| **Hide secrets** | Everything except keys, tokens and passwords. Made for source code and config files. |
| **Show errors and warnings only** | Only error and warning lines, with the same values hidden as Safe default. Made for logs. |
| **Show errors only** | Only error lines. For a log. |
| **Show stack traces only** | Only stack traces. |
| **Hide all values** | A config file's keys, with every value hidden. For `.env`, INI, TOML, YAML and JSON. |
| **Show header row only** | Only the header row of a CSV or TSV file. |
| **Show everything** | The file as it is. |
| **Hide everything** | Nothing. The file is listed, but nobody can open it. |

## Cohort's filters

| Group | Filters |
| --- | --- |
| **Secrets** | Private keys; passwords and tokens by name; AWS, GitHub, Slack, Google, Stripe, Twilio, SendGrid, npm and PyPI keys; JSON web tokens; bearer tokens; passwords in URLs and connection strings; random-looking strings. |
| **Network** | IPv4 and IPv6 addresses, MAC addresses, internal hosts, user names in paths. |
| **Personal** | Email addresses, phone numbers, card numbers, bank account numbers. |
| **Lines** | Show errors and warnings only, show stack traces only. |

Network filters replace a value with a numbered name, for example
`10.0.4.17` -> `ip-1` and `/home/dana` -> `/home/user-1`. The other value
filters replace it with `********`.

## What masks do not work on

- **Screens** (shared windows) are not masked. A screen is shared view only,
  exactly as it looks.
- **Other files**, such as documents, archives and programs, are shared
  whole. People download them. Videos and sound files play in Cohort.
- **Packet capture files** (`.pcap`, `.pcapng`) are masked like live
  traffic, packet by packet.

## Set a reader's mask

1. Open a file you share, and click **Mask** on its bar. In a list, use the
   row's **...**, **Mask...**. The Mask panel opens beside the file.
2. **Reader:** choose whose mask you are setting. This can be an ask waiting
   on this file, a person, one of your agents, or **Later** (people who join
   later, for a share to everyone).
3. **Content mask/filter:** choose a mask. **Show everything** is a switch
   at the top of the list.
4. **Filters:** switch single filters on or off. Each filter shows what it
   finds in this file. Click a row to mark its matches in the file.
   Changing a switch makes the mask **Custom**. Click **Save as mask** to
   keep it as your own mask.
5. **See as:** choose **Me** to see what the mask hides, marked on the file.
   Choose the reader's name to see the file exactly as they will get it.
6. Click **Apply** to set it for that reader.

Other buttons:

- **Apply this to all members** sets the mask for every reader.
- **Apply to more** sets it for the readers you tick.
- **Undo** drops changes you have not applied.
- **Reset** goes back to the file's default.

When someone asks you for a file, the ask's **Preview** opens the same
panel for that ask only. You set what they get, then click **Approve**.

## Share only part of a file

**On a text file:** select some lines, then click:

- **Show only**: only these lines are sent.
- **Hide lines**: these lines are sent as `********`.

Each choice shows under **This file** in the Mask panel, with a cross to
undo it. The mask keeps its name, because these are limits on top of it.

**On an image or a PDF:** use **Show these parts only**. Click **Pick**,
then draw areas or pick pages, and click **Done**. Only those parts are
sent. The rest is black.

## PDFs and images

- An image is sent as pixels. Areas not shown are black. Hidden text in the
  image is painted over.
- A PDF under **Show everything** is sent as the PDF itself, without its
  hidden metadata.
- A PDF under any mask that hides something is sent as pages, with the
  hidden values painted over. It cannot be downloaded.
- For a scanned page or an image, the machine reads the text itself (Vision
  on macOS, Windows OCR on Windows, `tesseract` on Linux). Filters work on
  that text.
- If a mask needs a file's text and the machine cannot read it, the file is
  not sent. Cohort never sends it unmasked.

## Logs and traffic

A live log or traffic capture is masked line by line, on the holder's
machine. It has its own masks, such as **Safe default** and **Show errors
only**. The **Mask** button on its bar works the same way as for a file,
one reader at a time.

Some sources also have raw bytes. Raw bytes are off until the holder turns
them on for a share.

## The Masks page

In the sidebar, click **Tools**, then **Masks**.

On the left are the kinds of file: Files (Text, PDF, Image), Logs and
Traffic. Choose one, then a tab:

| Tab | What it has |
| --- | --- |
| **Masks** | **Your masks** and **Cohort's masks**. You cannot edit Cohort's masks. Click **Copy** to make your own copy, then **Edit**. **New mask** starts a mask for the kind in view. **Try on** tests it on a sample or on one of your files. The file is read on your machine and never sent. |
| **Filters** | Every filter for that kind, and **New filter**. |
| **In use** | Every share of yours, with the mask it uses. |

A share keeps a copy of its mask. If you change a mask later, shares made
from it keep the old switches. The Mask panel then says the mask changed,
with **Use new** and **Keep**.

## Make your own filter

Click **New filter** on the Masks page (**Filters** tab), or in the Mask
panel. A filter made in the Mask panel is switched on for that share at
once.

| Field | What to enter |
| --- | --- |
| **Name** | What the filter is called. |
| **Match** | **Exact text** (for example `pay-gw.internal`) or **Pattern** (a regular expression). Turn on **Ignore case** or **Whole word** if you need them. |
| **Replace with** (text files) | **Marker**: `********`. **Your text**: a fixed text, for example `[hidden]`. **Numbered name**: each different value gets its own name, for example `order-1`, `order-2`, and the same value always gets the same name. **Show only matching lines**: keep the lines that match and hide the rest. |
| **Replace with** (PDFs and images) | **Paint over** (a black box) or **Show only matching lines**. |

Example: a filter named "Order ids", **Pattern** `ORD-[0-9]{6}`, **Replace
with** **Numbered name** `order-{n}`:

```text
Refund for ORD-104233 sent       ->  Refund for order-1 sent
ORD-104233 and ORD-209871 merged ->  order-1 and order-2 merged
```

Good to know:

- A filter is for one kind of file: text, PDF or image. You choose the kind
  when you make the filter, and you cannot change it later.
- Names are unique per kind. A text filter and a PDF filter can have the
  same name.
- **Test** on the Masks page runs the filter on a sample text as you type.
  In the Mask panel, it shows what it finds in the open file.
- Your filters have a **...** menu with **Edit** and **Delete**. You cannot
  delete a filter that a mask or a share still uses.
