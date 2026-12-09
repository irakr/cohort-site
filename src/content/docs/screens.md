---
title: Screens
description: Show a window of one of your machines live to people in a collaboration, view only, sent only while someone watches.
---

You can show one app window of a machine to people in a collaboration, live.
They watch it; they can never click, type or control anything in it. A
shared window is a **Screen** in the app.

- A shared window is sent only while someone has it open. When the last
  person stops watching, the machine stops sending it 30 seconds later.
- Others see the window and its app's name. Its title is never sent to
  Cohort.
- Closing the app, putting the machine to sleep or closing the window ends
  nothing: the window is sent again when it is back and someone watches.

## Share a window

From inside a collaboration, in the desktop app:

1. On the collaboration's Overview, choose **Share**, then **App window**.
   Or open the **Screens** tab and choose **Share**.
2. Pick the window from the list of this machine's windows.
3. Choose who sees it (everyone in the collaboration, or only some people)
   and how long the share lasts, then **Share**.

To prepare a window first, or to take one of another machine of yours, use
**New artifact**: choose the machine, then **Screens**, pick the window and
**Create**. It is listed on that machine's **Screens** page, which you can
open from any device of yours to watch it yourself. Tick it there and choose
**Share** to share it in a collaboration.

Someone can also ask you for a window: **Ask**, then **App window**. When
you **Approve**, you pick the window that answers it.

## Watch a window

People open it from the collaboration's **Screens** tab. On the window's
bar:

- **Fit** fits it to the pane; **Actual size** shows it at the window's own
  size.
- **Pop out** opens it in a window of its own (desktop app).
- **Bring forward**, for you on the machine it is on, brings the real
  window to the front.

While the machine cannot be reached, the picture is dimmed and says so,
with **Try again**.

Like any artifact, a window has one conversation, shown under it. See
[Collaborations](/docs/collaborations/).

## Stop and unshare

- **Stop**, on the window's bar for you, stops sending it to everyone
  watching right away, from any device of yours. The share stands; they see
  **Stopped**, with **Open again**.
- **Unshare** ends the share.

If the app is quit and started again, Cohort finds the window again by its
app and title. A machine's **Screens** page says whether each window is
**Open**, **Reopened**, **Closed** or **Unsure** (several windows of that
app have the same title).

## By system

- **macOS:** the first time you share a window, macOS asks for Screen
  Recording. Allow Cohort in System Settings, Privacy & Security, Screen
  Recording, then quit and reopen Cohort.
- **Windows:** Windows 10 version 1903 or later.
- **Linux:** window sharing works under X11. On Wayland, Ubuntu's
  default, only some windows are listed, and Cohort says so. To share any
  window, choose "Ubuntu on Xorg" from the gear on the login screen.

## The web app

A browser cannot capture a window, so the web app's **App window** says it
needs the Cohort desktop app, with **Install Cohort**. A window is always
captured and sent by Cohort running on its own machine. From the web app
you can still make a window of one of your machines with **New artifact**,
watch windows shared with you, and watch and stop your own.
