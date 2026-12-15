---
title: Labels
description: Put your own labels on your artifacts, like tags on files in Finder, and find them again by label.
---

A label is a word or two you put on one of your artifacts, like a tag on
a file in Finder. For example: `taxes`, `client-a` or `to review`. An
artifact can have many labels.

- **Only you see them.** Labels are encrypted on your devices. Nobody else
  sees them, and Cohort's hub cannot read them. A label shares nothing and
  gives nobody access to anything.
- **On all your devices.** A label you set on one device shows on your
  other devices.
- **Labelled artifacts are kept.** Cohort never drops an artifact that has
  a label, however long you leave it unused (see
  [Files](/docs/files/#what-cohort-tracks)).

## Colour labels

Seven labels are always there: **Red**, **Orange**, **Yellow**,
**Green**, **Blue**, **Purple** and **Gray**. Each is shown as a square of
its colour. You cannot rename, recolour or delete them.

## Your own labels

Any other label is your own. It has a name of up to 40 characters and, if
you like, one of the seven colours. It is shown as a tag, in its colour
if it has one.

To make one:

1. Click **+** beside **Labels** in the sidebar (**New label**).
2. Type its **Name**.
3. Pick a colour, or **No colour**.
4. Click **Create**.

You can also type a new name in the Labels dialog (below).

## Add or remove labels

The Labels dialog sets the labels of one artifact or of many at once. You
can open it from:

- **Labels** on the bar of a file open in its source's **Files**.
- **Labels** at the bottom of a source's **Files**, for the entries you
  ticked.
- **Labels** in the **...** menu of an artifact on a machine's **Logs**,
  **Traffic**, **Screens** or other pages, and of your own item in a
  collaboration.
- The bottom of your artifacts list, for the rows you ticked.

In the dialog:

1. Tick the labels to add, and untick the ones to remove.
   - A dash means only some of the chosen artifacts have that label.
   - The number beside each label is how many artifacts have it.
2. To add a new label, type it in **New label**, pick a colour and press
   Enter.
3. Click **Apply**.

A source's **Files** list shows each artifact's labels in its **Labels**
column. A file's **Info** panel lists them too.

## Find by label

The sidebar's **Labels** group lists every label in use, with how many
artifacts have it. The Overview shows the same under **Your labels**.

Click a label to open your artifacts list, filtered to that label. You
can then:

- filter further by **Name**, **Kind**, **Source** and **Shared**,
- switch the **Label** to another label, or to **Any label** to see all
  your artifacts,
- click a row to open it beside the list.

When no artifact has a label any more, it stays listed for seven days,
with the count 0, so you can use it again. After that it goes away. In
the dialog it is marked with a warning sign.

## Rename, recolour or delete a label

Each of your own labels has a **...** menu on its row in the sidebar:

- **Rename:** the new name goes on every artifact that has the label. If
  you rename it to the name of another of your labels, the two become one
  label.
- **Colour:** pick another colour, or none.
- **Delete:** asks you first. The label is removed from every artifact.
  The artifacts stay.

## From the command line

| Command | What it does |
| --- | --- |
| `cohort labels` | Lists your labels |
| `cohort label <label> <artifacts>` | Puts a label on artifacts |
| `cohort unlabel <label> <artifacts>` | Takes a label off artifacts |
| `cohort artifacts --label <name>` | Lists the artifacts that have a label |

Example: put the label `taxes`, in green, on a file on this machine:

```sh
cohort label taxes ~/Documents/receipts-2026.pdf --colour green
```

See [Commands](/docs/cli/commands/).
