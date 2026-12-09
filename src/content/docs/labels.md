---
title: Labels
description: Put your own labels on your artifacts, as you tag files in Finder, and find them again by label.
---

A label is a word or two you put on an artifact of yours, like a tag on a
file in Finder. An artifact can carry many labels.

- **Private to you.** Labels are kept sealed on your devices; nobody else
  sees them, and Cohort's hub cannot read them. A label shares nothing and
  gives nobody access to anything.
- **On all your devices.** A label set on one device shows on the others.
- **A labelled artifact is kept.** Cohort never lets go of an artifact that
  carries a label, however long you leave it unused (see
  [Files](/docs/files/#what-cohort-tracks)).

## The colour labels

Seven labels are always there: **Red**, **Orange**, **Yellow**, **Green**,
**Blue**, **Purple** and **Gray**, each drawn as a square of its colour.
They cannot be renamed, recoloured or deleted.

## Your own labels

Any other label is your own: a name of up to 40 characters and, if you like,
one of the seven colours. It is drawn as a tag, in its colour where it has
one.

To make one, choose **+** beside **Labels** in the sidebar (**New label**),
type its **Name**, pick a colour or **No colour**, then **Create**. You can
also type a new name in the Labels dialog (below).

## Put labels on artifacts

The Labels dialog sets the labels of one artifact or many at once. Open it
from:

- **Labels** on the bar of a file open in its source's Files.
- **Labels** at the foot of a source's Files, for the entries you ticked.
- **Labels** in the **...** of an artifact on a machine's Logs, Traffic,
  Screens or other kind pages, and of your own item in a collaboration.
- The foot of your artifacts list, for the rows you ticked.

In the dialog:

1. Tick the labels to put on, untick the ones to take off. A dash means
   only some of the chosen artifacts carry it. The number beside each label
   is how many artifacts carry it.
2. To add a new label, type it in **New label**, pick a colour, and press
   Enter.
3. Choose **Apply**.

A source's Files list shows each artifact's labels in its **Labels**
column, and a file's **Info** panel lists them too.

## Find by label

The sidebar's **Labels** group lists every label in use, with how many
artifacts carry it. The Overview shows the same as **Your labels**.

Click a label to open your artifacts list on it. Filter it further by
**Name**, **Kind**, **Source** and **Shared**, or switch the **Label** to
another one, or to **Any label** for every artifact of yours. Click a row
to open it beside the list.

A label nothing carries any more stays listed for seven days, at 0, so you
can use it again; then it goes. In the dialog it is marked with a warning
glyph.

## Rename, colour, delete

Each of your own labels has a **...** on its row in the sidebar:

- **Rename**: the new name goes on every artifact that carries it. Renaming
  it to the name of another label of yours joins the two.
- **Colour**: pick another colour, or none.
- **Delete**: asks first. The label comes off every artifact; the artifacts
  stay.

## From the command line

`cohort labels`, `cohort label` and `cohort unlabel` list, put on and take
off labels, and `cohort artifacts --label <name>` lists what carries one.
See [the CLI](/docs/cli/commands/).
