---
title: Screens
description: Show an app window of one of your machines live to people in a collaboration. They can only watch, and it is sent only while someone watches.
---

You can show one app window of a machine, live, to people in a
collaboration. They can watch it. They can never click, type or control
anything in it. In the app, a shared window is called a **Screen**.

- A window is sent only while someone has it open. When the last person
  stops watching, the machine stops sending it 30 seconds later.
- Others see the window and its app's name, for example "Terminal". The
  window's title is never sent to Cohort.
- Closing the app, putting the machine to sleep or closing the window does
  not end the share. When the window is back and someone watches, it is
  sent again.

## Share a window

In the desktop app, from inside a collaboration:

1. On the collaboration's Overview, click **Share**, then **App window**.
   Or open the **Screens** tab and click **Share**.
2. Pick the window from the list of this machine's windows.
3. Choose who sees it (everyone in the collaboration, or only some
   people) and how long the share lasts.
4. Click **Share**.

### Prepare a window first

You can also make a Screen before you share it, or take a window from
another of your machines:

1. Click **New artifact**.
2. Choose the machine, then **Screens**.
3. Pick the window and click **Create**.

The window is listed on that machine's **Screens** page. You can open the
page from any of your devices and watch the window yourself. To share it,
tick it there and click **Share**.

### When someone asks for a window

Someone can ask you for a window with **Ask**, then **App window**. When
you click **Approve**, you pick the window to share.

## Watch a window

Open it from the collaboration's **Screens** tab. The window's bar has:

| Button | What it does |
| --- | --- |
| **Fit** | Fits the window to the pane |
| **Actual size** | Shows it at the window's own size |
| **Pop out** | Opens it in a separate window (desktop app) |
| **Bring forward** | Brings the real window to the front. Only for you, on the machine it is on |

If the machine cannot be reached, the picture is dimmed with a message
and **Try again**.

Like any artifact, a window has one conversation, shown under it. See
[Collaborations](/docs/collaborations/).

## Stop and unshare

- **Stop**, on the window's bar, stops sending the window to everyone
  watching, right away. You can do it from any of your devices. The share
  stays. Watchers see **Stopped**, with **Open again**.
- **Unshare** ends the share.

If you quit the app and start it again, Cohort finds the window again by
its app and title. A machine's **Screens** page shows each window's
state:

| State | Meaning |
| --- | --- |
| **Open** | The window is there |
| **Reopened** | Cohort found it again after the app restarted |
| **Closed** | The window is closed |
| **Unsure** | Several windows of that app have the same title |

## By system

- **macOS:** the first time you share a window, macOS asks for Screen
  Recording permission. Allow Cohort in **System Settings**, **Privacy &
  Security**, **Screen Recording**. Then quit and reopen Cohort.
- **Windows:** you need Windows 10 version 1903 or later.
- **Linux:** window sharing works under X11. On Wayland (Ubuntu's
  default), only some windows are listed, and Cohort tells you so. To
  share any window, choose "Ubuntu on Xorg" from the gear on the login
  screen.

## The web app

A browser cannot capture a window. In the web app, **App window** says
you need the Cohort desktop app, with **Install Cohort**. A window is
always captured and sent by Cohort running on its own machine.

From the web app you can still:

- make a Screen of a window on one of your machines with **New
  artifact**,
- watch windows shared with you,
- watch and stop your own.
