---
title: Masks
description: Decide exactly what of a file or a log leaves your machine, for each person who reads it, with Cohort's masks or filters of your own.
---

A mask decides what of a shared file or log leaves. It is applied where
the bytes are: on the machine that holds the file, before anything is
sent. What the mask hides never leaves that machine. For what you
uploaded from the web app or keep in Google Drive, Cohort's hub applies
the same mask, since that is where it is read.

- A **filter** is one instruction: hide one kind of value (Stripe keys,
  IPv4 addresses, email addresses), or keep only some lines (errors and
  warnings).
- A **mask** is a set of filters switched on, Cohort's or your own.
- Every share is read under a mask, and **every reader under their own**:
  Alex and Maya can read the same file, each under a different mask.

A hidden value becomes the marker `********`. Line counts are kept, so
line numbers still match.

## Cohort's masks

Each mask is made for one kind of artifact and file: a text, a PDF, an
image, a log, traffic. The pickers show only the masks that fit the file
in hand, the ones made for its format first.

| Mask | What leaves |
|---|---|
| **Safe default** | Everything, with secrets, network details and personal values hidden. The default for every kind. |
| **Hide secrets** | Everything but keys, tokens and passwords. Made for source and config files. |
| **Show errors and warnings only** | Only error and warning lines, with Safe default's filters. Made for logs. |
| **Show errors only** | Only error lines. For a log. |
| **Show stack traces only** | Only stack traces. |
| **Hide all values** | A config file's keys, with every value hidden (`.env`, INI, TOML, YAML, JSON). |
| **Show header row only** | A CSV's or TSV's header row. |
| **Show everything** | The file as it is. |
| **Hide everything** | Nothing. The file is listed but cannot be opened. |

Cohort's filters are grouped:

- **Secrets:** private keys, passwords and tokens by name, AWS, GitHub,
  Slack, Google, Stripe, Twilio, SendGrid, npm and PyPI keys, JSON web
  tokens, bearer tokens, passwords in URLs and connection strings,
  random-looking strings.
- **Network:** IPv4 and IPv6 addresses, MAC addresses, internal hosts,
  user names in paths.
- **Personal:** email addresses, phone numbers, card numbers, bank
  account numbers.
- **Lines:** show errors and warnings only, show stack traces only.

Windows are not masked: a window is shared view only, pixel for pixel.
Files masks do not work on (documents, videos, archives) are shared
whole, as a download.

## The Mask panel

On a file you share, press **Mask** on its bar (or **...**, **Mask...**
on a row). The Mask panel opens beside the file:

1. **Reader:** choose whose mask you are setting: an ask waiting on this
   file, a person, one of your agents, or **Later** (whoever comes in
   later, for a share to everyone).
2. **Content mask/filter:** pick a mask. **Show everything** is a switch
   at the top of the list.
3. **Filters:** switch single filters on or off. Each one says what it
   finds in this file; click a row to mark its matches. Changing a
   switch makes the mask **Custom**; **Save as mask** keeps it.
4. **See as:** **Me** marks what the mask hides on the file; the
   reader's name shows the file exactly as they would get it.
5. **Apply** sets it for that reader. **Apply this to all members** sets
   it for everyone, **Apply to more** for the readers you tick. **Reset**
   goes back to the file's default.

An ask's **Preview** opens the same panel for that ask alone, so you can
set what they get before you **Approve**.

## Parts of a file

- **Show these parts only:** on an image or a PDF, press **Pick** and
  draw areas (or pick pages). Only those leave; the rest is black.
- On a text, select lines, then **Show only** (only those lines leave)
  or **Hide lines** (those lines leave as markers). Each shows under
  **This file** in the panel, with a cross to undo it. The template's
  name stays, since these are limits laid over it.

## PDFs and images

- An image leaves as pixels: areas not shown are black, and hidden text
  in it is painted over.
- A PDF under **Show everything** leaves as itself, minus its hidden
  metadata. Under any mask that hides something it leaves as pages, with
  the hidden values painted over, so it cannot be downloaded.
- A scanned page or an image is read by the machine's own text
  recognition (Vision on macOS, Windows OCR on Windows, `tesseract` on
  Linux), and filters work on what it reads.
- If a mask needs a file's text and the machine cannot read it, the file
  is refused, never sent as it is.

## Logs and traffic

A live log or traffic is masked line by line on the holder's machine,
with its own masks (Safe default, Show errors only). The Mask on its bar
works the same way, reader by reader. Raw bytes, where a source has
them, are off until the holder turns them on for a share.

## The Masks page

In the sidebar, **Tools**, **Masks**. Down the left are the artifacts and
their kinds: Files (Text, PDF, Image), Logs, Traffic. Then:

- **Masks:** **Your masks** and **Cohort's masks**. Cohort's are never
  edited: **Copy** one to make your own, then **Edit**. **New mask**
  starts one for the kind in view, with **Try on** a sample or a file of
  yours (read on your machine, never sent).
- **Filters:** every filter of that kind, and **New filter**.
- **In use:** every share of yours with the mask it is under.

A mask is copied into a share, never followed. When you change a mask,
the shares made from it keep their switches, and the Mask panel says
"*name* changed" with **Use new** and **Keep**.

## Your own filters

Make one from the Masks page (**Filters**, **New filter**) or from the
Mask panel (**New filter**, beside the search), where it is switched on
for the share at once.

- **Name:** what the filter is called.
- **Match:** **Exact text** (such as `pay-gw.internal`) or **Pattern** (a
  regular expression). **Ignore case** and **Whole word** beside it.
- **Replace with**, on a text:
  - **Marker**: `********`.
  - **Your text**: a fixed text, such as `[hidden]`.
  - **Numbered name**: each different value gets its own stand-in, such
    as `order-1`, `order-2`, the same one wherever it appears, so a
    reader can still tell values apart.
  - **Show only matching lines**: keep the lines that match, hide the
    rest.
- On a PDF or an image, **Paint over** (a black box) or **Show only
  matching lines**.

A filter is for one kind of file, text, PDF or image, chosen when it is
made and never changed. A name is unique per kind, so a text filter and
a PDF filter can share one. **Test** on the Masks page runs it on a text
as you type; in the Mask panel it shows what it finds in the file
beside it.

A filter of yours ends in **...** with **Edit** and **Delete**. A filter
a mask or a share still uses cannot be deleted.
