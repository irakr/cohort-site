---
title: Collaborations
description: Work with other people - invite them, share files and logs, ask for what you need, and talk about it.
---

A collaboration is a place where you work with other people. Nothing is in
it until someone shares it, and each share lasts only as long as the person
who shared it says.

## Who is who

| Role | Who it is | What they can do |
| --- | --- | --- |
| **Host** | The person who made the collaboration. | Invite and remove people, edit the name and brief, archive, restore and delete it. Being host gives no access to other people's files. |
| **Member** | A person in the collaboration. | See what is shared with them, share their own things, and ask for more. |
| **Guest** | Someone who joined by a link with only a name, no account. | Read what is shared with them, comment and talk, in that one collaboration only. A guest cannot share. |
| **Holder** | The person a shared file or log belongs to. | Decide who reads it, under which mask, and for how long. |

People are always shown by name. You see only the collaborations you are in.
There is no list of collaborations to browse or join.

## Example

Sam has a server problem and wants help from Alex.

1. Sam makes a collaboration called **Checkout errors** and invites Alex.
2. Sam shares `app.log` with Alex for **1 day**, under the **Safe default**
   mask. Passwords and email addresses in the log are hidden.
3. Alex reads the log, selects lines 40 to 52 and adds a comment: "The
   timeout starts here."
4. Alex asks Sam for `nginx.conf`. Sam picks **1 day** and clicks
   **Approve**. Alex can now open it.
5. After a day, both shares end on their own. The comments stay.

## Make a collaboration

1. In the sidebar, click **+** beside **Collaborations**.
2. Enter a **Name**. You can add a **Description** (this is the brief).
3. Under **People**, add people by username or email.
4. Click **Create**.

You can also start from the files you want to share:

1. Open a source's **Files** and tick the files.
2. Click **Share**.
3. Choose **New collaboration** or **Existing collaboration**, then click
   **Next**.

The collaboration opens with its **Share** dialog, and your files are
already ticked.

## Invite people

Open the collaboration's **...** menu, then **Members**. The host can:

- **Invite** a person by username or email.
  - A person with an account is in at once.
  - An email address with no account gets a link. The link works once,
    for 7 days, and only for that address. The person shows under
    **Not yet in** until they join.
- **Copy link**: a link anyone can use. It works for a week and for up to
  ten people. **Revoke** ends a link.
- **Hand over**: make another member the host.
- **Remove**: take a person out.

A person who opens a link needs nothing installed. The link opens in the
web app. If they are not signed in, they can register, sign in, or click
**Join as a guest** and give a name.

If a link has expired, been used up, been revoked, or points to an archived
collaboration, it shows the same message in each case. It does not say which.

## Share something

You can open the **Share** dialog in several ways: from the **...** menu
(**Share**), from the **Share** button on the Overview or on a tab, or from
an item's own **...** menu.

1. **Share with:** choose **Everyone in the collaboration** (this includes
   people who join later), or **Only these** and type the people's names.
   The host can name people who are not in the collaboration yet. They are
   invited first.
2. **Items:** tick what to share. Each file has its own mask. See
   [Masks](/docs/masks/). Files that masks do not work on, such as an
   archive, are marked **No mask, download only**.
3. **Share duration:** choose how long the share lasts (see the table
   below).
4. Click **Share**.

If a step fails, the dialog says which one. Click **Share** again to go on
from that step.

| Share duration | Ends |
| --- | --- |
| 15 min, 1 hour, 1 day, 1 week | After that time. |
| **Custom** | After the time you set, from 1 minute to 1 year. |
| **Until unshared** | Only when you end it. Cohort asks you to confirm. |

### End a share

Only the holder can end a share. Each way takes one click:

- On the item's bar, change who has it, or change the time left.
- **...**, **Unshare**: ends the item's shares with people here. The item
  stays in the collaboration, visible only to you. You can share it again
  later.
- **...**, **Delete**: removes the item from this collaboration and ends
  every share on it here. If the item is then in no collaboration, Cohort
  puts it away.

A share also ends:

- when its time runs out,
- when the host archives the collaboration,
- when the holder leaves the collaboration.

Ended shares show under **Ended** on the Overview. The person who had it
can click **Ask again**. The holder can click **Share again**.

### Download a copy

Being able to read a file does not mean you can keep a copy.

1. In the file's **...** menu, click **Download**.
2. Cohort asks the holder first.
3. Once the holder approves, you can download the file for as long as they
   allow.

You get the file as it is shared, with its mask applied. A PDF whose mask
hides something is shown as pages, and cannot be downloaded.

## Ask for something

1. On the Overview, click **Ask**, then **File or folder**, **App window**
   or **Device access**. Each tab also has its own **Ask** button. The Logs
   and Traffic tabs ask for a log or for traffic.
2. Choose whom to ask: one person, or the whole collaboration. If you ask
   the whole collaboration, anyone who has the file can answer, each with a
   share of their own.
3. Give the file's name or path. If you do not know either, describe the
   file.
4. Say why you need it.
5. Click **Request access**.

You do not choose how long you get it. The holder does.

## Answer an ask

Asks to you show in the requests strip, under the collaboration's name. Each
one shows who asks, what they want, and why.

1. Choose the file. Only you decide which file the ask means.
   - **Find** looks for it on all your machines.
   - **Browse** lets you pick any file instead.
2. Choose the **Share duration** and the **Content mask/filter**.
3. Optional: click **Preview** to see the file as the other person will see
   it. The Mask panel opens, so you can change exactly what they get.
4. Click **Approve** to share it, or **Deny** to say no.

An ask to the whole collaboration also has **Dismiss**. It removes the ask
from your strip, and nobody is told.

Cohort never answers an ask for you.

## Tabs in a collaboration

| Tab | What it shows |
| --- | --- |
| **Overview** | What is shared here, grouped by kind. **Live now**, the latest activities and messages, your asks still waiting (**Waiting**), and shares that ended (**Ended**). |
| **Brief** | What the collaboration is about. |
| **Activities** | Who shared what with whom, who opened what, and what ended. Each line has quick actions. See [Who opened what](#who-opened-what). |
| Files, Logs, Traffic, Screens, ... | One tab for each kind of thing shared here. |
| **Conversation** | The collaboration's chat. |
| **All comments** | Every comment thread on files here, newest first. |
| **Search** | Names, comments, messages and people you can already see. Press `/` to open it. |

## Who opened what

**Activities** has a line each time somebody receives something of yours, or
you receive something of theirs: a file opened or downloaded, the facts
about it, a log followed, a question asked of a log.

- Only the two of you see the line: the person who read it and the holder.
- The same thing opened again within an hour stays one line, with how many
  times: "opened app.log, 14 times". Point at the time for the first and
  the last.
- A line is there from the first bytes sent, so a download stopped half way
  also shows.
- A log that is followed shows its line at once, and its number of lines
  each minute.
- Lines are kept for 90 days, also in an archived collaboration.
- The newest 50 are shown. **Show older reads** brings the next 50.

One person can have 100 files on their way at once, and ask for 600 a
minute. Past that you see **Too many files at once**. Wait a little and
click **Retry**.

One signed-in app or browser can have 32 logs and windows open at once. The
next one says **Too many open at once**. Close one, then click
**Try again**.

## Comments and commands

Select lines in a text file. Then click:

- **Comment** to start a thread on those lines. Everyone the file is shared
  with can read and answer it. If the file changes later, the comment is
  marked **Older version**.
- **Command** to suggest a command to the holder, for example
  `sudo systemctl restart nginx`. Cohort never runs it. The holder copies it
  and runs it themselves, or dismisses it. Its status is sent, copied or
  dismissed, never "ran". If an agent suggests a command that is hard to
  undo, it is marked, and Cohort asks before you copy it.

Type `@` in any message or comment to mention a person or a file. The
person is told, if they can read the message.

## Archive, restore, leave, delete

| Action | Who | What happens |
| --- | --- | --- |
| **Archive** | Host | Every share, ask and link in it ends. Guests leave. The people, items and conversation stay, read only. |
| **Restore** | Host | The collaboration opens again. Nothing that ended comes back. Share again what you want shared. |
| **Leave collaboration** | Member | Your shares here end, and what you shared leaves with you. |
| **Delete collaboration** | Host | The collaboration is gone for everyone. |

Archived collaborations are under **Archived** in the sidebar.
