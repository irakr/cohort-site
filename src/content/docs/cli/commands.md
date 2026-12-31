---
title: Commands
description: Every cohort command, grouped by task, with examples.
---

## Before you start

**Collaboration.** Most commands work in the current collaboration. Use
`-c` or `--collab` to name another one, by its id or its name. See
[The current collaboration](/docs/cli/#the-current-collaboration).

**Artifacts.** An artifact is anything you share: a file, a folder, a log,
a window. Name it in one of these ways:

- its id: `a-3f9c0e12ab45cd67`
- a file inside a shared folder: `a-3f9c0e12ab45cd67/src/main.rs`
- its path on this machine (for your own)
- its name, if only one artifact has that name

**How long.** Commands that take a length (`-f` or `--for`, `lasts`)
accept `15m`, `1h`, `1d`, `1w`, any number with `m`, `h`, `d` or `w` up to
a year, or `until-unshared`.

**Asking first.** Commands that send something out ask first. Add `-y` to
answer yes. See [Confirmations](/docs/cli/#confirmations). Add `--json` to
any command to get the hub's records as JSON.

## Your account and devices

```sh
cohort devices                    # your machines and browsers, with their sign-ins
cohort devices let-in <id>        # let in a device that asks, after you compare its check code
cohort devices deny <id>          # refuse it; its sign-in ends
cohort devices remove <id>        # its sign-ins end and it leaves your realm
cohort devices history            # every sign-in and what followed, kept for good
cohort password                   # set a new password; your other devices stay signed in
cohort recovery-key               # save a recovery key, shown once
```

`devices remove` also makes a new realm key for the devices you keep.

### Passkeys and authenticator apps

```sh
cohort factors                    # your passkeys and authenticator apps
cohort factors add-app            # shows the app's secret, then asks for its first code
cohort factors add-passkey        # made in a browser
cohort factors remove <id>
```

`add-app` and `add-passkey` take `--name NAME`. The defaults are
"Authenticator app" and "Passkey".

### API keys

API keys let your own programs call [the realm's API](/docs/api/).

```sh
cohort keys                                   # your API keys and signed-in apps
cohort keys new "my script"                   # shown once
cohort keys new "backup" --read-only --source c-1a2b3c4d5e --days 90
cohort keys revoke <id>                       # a key is refused, or an app signed out
cohort keys woken-by <id>                     # the events it is registered to
cohort keys woken-by <id> --offered           # every event of yours, and whether it is
cohort keys woken-by <id> --add <event id>    # register it to one
cohort keys woken-by <id> --add <event id> --file <artifact>   # one file's or folder's changes alone
cohort keys woken-by <id> --remove <event id> # end that registration
```

| Flag | Meaning | Default |
| --- | --- | --- |
| `--read-only` | No `save`, `append` or `start`. | Off |
| `--source` | Only this source, by its id from `cohort sources`. Repeat for more. | Every source |
| `--days` | How long the key lasts, 1 to 365 days. | 30 |

A key reaches what your realm's API settings allow. The settings are the
same for every key. `--read-only` and `--source` only make a key reach
less.

### Machines

```sh
cohort machines                           # every machine you are signed in on
cohort machines about <id>                # what is shared from it, who reads it, what happened (30 days)
cohort machines alarms <id>               # its alarms not yet turned off, and those of the last week
cohort machines lock <id> everything      # what it accepts from your other devices
cohort machines end <id>                  # sign it out
cohort machines remove-others             # remove every other account's machine from this computer
```

`cohort machines` shows each machine's id, name, system, Cohort version,
state, sign-in, when it was last seen, and how many shares it has.

`machines lock` takes `everything`, `logs` (logs and windows only) or
`nothing`. The machine applies it as an order. From another device, it
needs a passkey.

`machines remove-others` runs on this computer, signed in. It removes the
other accounts' machines from it and deletes what they kept here. Each
person is told, but not by whom.

## Collaborations

A collaboration is where you work with other people. You are the host of
a collaboration you make.

```sh
cohort collabs                                    # the collaborations you are in
cohort collabs --search nginx                     # only those whose title, host or members match
cohort collab show                                # the current one: brief, people, what is shared
cohort collab create -t "Payment timeouts" -d "Why checkout is slow" -i sam,alex
cohort collab leave                               # every share you hold or gave in it ends
```

`collabs` shows each collaboration's id, status, whether you are host or
member, title, host, when it was opened, who has it open now, and its
members by name.

`collab show` lists each shared file by the id that `read` and `comment`
take. `collab show`, `edit`, `leave`, `invites`, `link` and `archive` work
on the current collaboration if you do not name one. `invite`, `remove`
and `host` take `-c` to name another.

For the host:

```sh
cohort collab edit -t "New title" -d "New brief"  # what you leave out stays as it is
cohort collab invite sam                          # by username, member id or email
cohort collab invite sam@example.com              # an address with no account gets a link
cohort collab invites                             # its links, who each is for, and their state
cohort collab link                                # a new link anyone can use
cohort collab link --for sam@example.com          # a new link for one address
cohort collab revoke-link ci-4b5c6d7e8f
cohort collab remove sam                          # every share sam held or gave here ends
cohort collab host alex                           # make alex the host
cohort collab archive
cohort collab restore "Payment timeouts"
```

- A link for one address lets that address in once, within 7 days. A link
  for anyone works 10 times, within 7 days.
- `invite` asks first if something is shared with everyone in the
  collaboration, and lists it. The new person sees it at once.
- `archive` sets a collaboration aside. Every share and link into it
  ends. Its people can still read what was said.
- `restore` brings it back with its people and items. What ended stays
  ended.

## Share files and folders

```sh
cohort share [options] <path>...
```

Examples:

```sh
cohort share ./deploy/                               # the current collaboration, everyone, 1 hour
cohort share -c "Payment timeouts" -t sam,alex -f 2h ./app.log
cohort share -t sam -l 40-80 ./notes.md              # only lines 40 to 80
cohort share ./plan.pdf --description "Q3 plan, draft"
cohort share app.log --to alex,sam@example.com --keep   # no collaboration named: a new one
```

| Flag | Meaning | If left out |
| --- | --- | --- |
| `-c`, `--collab` | The collaboration to share into, by id or name. | The current collaboration. With `--to` and no collaboration, a new one. |
| `-t`, `--to` | Who it is for: usernames, member ids or emails, comma separated. In a collaboration, each must be a member. | Everyone in the collaboration, including people who join later. |
| `--everyone` | Everyone in the collaboration, said on purpose. | |
| `-f`, `--for` | How long it lasts. | `1h` |
| `--keep` | Also let them download it, on the same terms. | View only |
| `--template` | For a file: the mask, by name (for the file's kind) or id. | Safe default for text and PDFs, Show everything for images |
| `-l`, `--lines` | For a text file: only these lines are sent, for example `40-80`. Repeat for more. | The whole file |
| `--reach` | For a folder: `listing` (names only; each file locked until asked for) or `tree` (every file whole). | `listing` |
| `--description` | A line about it that everyone it reaches can read (200 characters at most). | |

Before anything reaches the hub, `share` shows what will happen and asks:

```text
Share into co-0a1b2c3d4e "Payment timeouts" (the current collaboration)
for       everyone in the collaboration (sam, alex) and whoever joins later
lasting   1h
download  view only

NAME     KIND    WHAT LEAVES                                    PATH
deploy   folder  names only; each file locked until asked for   /home/sam/deploy
app.log  file    the whole file, under its kind's default mask  /home/sam/app.log
Share? [y/N]
```

A folder shared with `--reach tree` shows `EVERY FILE WHOLE` and how many
files that is.

What happens when you share:

- Each path becomes an artifact, as in the app. The hub gets an id and a
  name, never the path.
- Safe default, the default mask for a file, hides secrets such as keys
  and tokens before anything leaves the machine. See [Masks](/docs/masks/).
- Sharing a path that is already shared uses the same artifact again.
- A video or sound file (`.mp4`, `.mov`, `.mp3`, `.wav` and so on) is
  shared as media: it plays whole in the app, with no mask. `--template`
  and `-l` do not apply to it.
- A file named like a log (`.log`, `.out`, `.err`) is shared as a log,
  under a log's masks. See [Follow a log file](#follow-a-log-file).

**Sharing into a new collaboration.** With `--to` and no collaboration
(no `-c`, no `COHORT_COLLAB`, no `cohort use`), `share` makes a new
collaboration named after the first path, with those people in it.
People with an account are added at once and told. An address with no
account gets its own link, printed after the share. If a step fails after
the collaboration is made, the collaboration is deleted and nothing is
shared. With neither a collaboration nor `--to`, your only open
collaboration is used, as for every command.

### See and name what you share

```sh
cohort shares                                   # everything you share now
cohort shares -c "Payment timeouts"             # only in one collaboration
cohort rename <artifact> "Build log"            # its name, in every collaboration
cohort description <artifact> "Nightly build"   # a line about it; "" removes it
cohort description <artifact>                   # show the current one
```

`rename` changes the name people see. The file itself keeps its own name.

`shares` (and `share`, for what it just shared) prints one row per share:

| Column | Meaning |
| --- | --- |
| ARTIFACT | The id that `unshare` and `delete` take |
| KIND | file, folder, log, traffic, capture, window, download, device |
| NAME | The name people see |
| COLLABORATION | Where it is shared |
| FOR | Everyone in the collaboration, or the people named |
| ACCESS | A folder's reach (names only, everything), a file's mask, or view only for a window or live log |
| LEFT | Time until the share ends |
| VIEWING | Who has it open right now |
| SERVED | This machine, another of your machines, or the app |
| PATH | Where it is on this machine. Shown here only, never sent. |

## Change a share

Each command takes an artifact id or a path on this machine.

```sh
cohort access <artifact> -t sam,alex          # only these people
cohort access <artifact> --everyone           # everyone in the collaboration
cohort lasts <artifact> 1d                    # how long it lasts, from now
cohort lasts <artifact> until-unshared        # until you unshare it or the collaboration is archived
cohort hide-comments <artifact> --from sam    # sam no longer sees its comments, except his own
cohort hide-comments <artifact> --from sam --show   # sam sees them again
cohort reach <folder> tree                    # every file whole
cohort reach <folder> listing                 # names only again
cohort unshare <artifact>                     # nobody else can read it; it stays in the collaboration
cohort delete <artifact>                      # out of the collaboration, with all its shares there
```

- `access`, `lasts` and `hide-comments` need `-c` only when the artifact is
  shared in more than one collaboration.
- Changes that share more ask first: `access` adding people, `lasts` for
  longer, and `reach ... tree` (which lists the files that start being
  sent). `reach ... listing`, a shorter time, and removing people happen at
  once.
- What your own agents read of your items has no end. Only a share with
  other people has a length.

**Items.** Once you share something in a collaboration, it is an item
there. A share says who can read the item, under which mask, and until
when. When a share runs out or you unshare it, the item stays in the
collaboration, readable by you alone, and you can share it again.

- `unshare` is refused for an item that is not shared with anyone.
- `delete` takes the item out of the collaboration. Deleted from the last
  collaboration it is in, it is put away. Sharing it again brings it back.
- One artifact is the same artifact in every collaboration it is shared in.

## Masks, templates and filters

A share's mask decides what of a file is sent. A mask is a set of filters.
You start it from a template (a saved mask, Cohort's or yours) or pick
filters yourself (Custom). Each mask and filter is for one kind of file:
text, PDF or image. See [Masks](/docs/masks/).

```sh
cohort mask show <artifact>                                # every share of it and its mask, by reader
cohort mask set 12 --template "Safe default"               # 12 is the ASK number from mask show
cohort mask set 12 --filters <id>,<id> -l 1-40 --for <reader>
cohort mask try ./notes.txt --template "Hide secrets"      # what would be sent from a text file here; nothing is sent
```

- `mask set` takes the share's number from the ASK column of `mask show`.
- `--for` sets the mask for one reader (a person the share reaches, or one
  of your agents), by the id in the READER column. Repeat it for more.
  Without `--for`, it sets the share's own mask. For a share to the whole
  collaboration, that is the mask for new readers.
- `-l` sends only those lines of a text file.
- `mask set` asks first.

Templates (saved masks):

```sh
cohort template list                            # Cohort's and yours
cohort template list --artifact log
cohort template list -k pdf
cohort template show "Safe default"
cohort template new "Team notes" -k text --filters <id>,<id>
cohort template edit "Team notes" --filters <id>,<id> --rename "Notes"
cohort template delete "Notes"                  # shares made from it keep their filters
```

- `--artifact` is `file`, `log` or `traffic`. `-k` (`--kind`) is `text`,
  `pdf` or `image`. For `template new`, the defaults are `file` and
  `text`, and the kind cannot change later.
- A template's name is looked up within the file's kind. If several kinds
  have that name, add `-k`.
- A share copies a template's filters. Changing the template later does
  not change the share.

Filters:

```sh
cohort filter list                              # Cohort's and yours
cohort filter new "Order ids" --find "ORD-[0-9]+" --becomes "order-{n}"
cohort filter new "Client name" --find "Acme Ltd" --exact --ignore-case --whole-word
cohort filter new "Errors only" --find "ERROR" --lines
cohort filter edit "Client name" --exact false --rename "Client"
cohort filter delete "Client"                   # only if nothing uses it
```

| Flag | Meaning |
| --- | --- |
| `--find` | What it finds: a pattern, or exact text with `--exact`. |
| `--exact` | Treat `--find` as plain text, not a pattern. |
| `--ignore-case` | Upper and lower case match alike. |
| `--whole-word` | Only whole words, never part of a longer word. |
| `--becomes` | What a match becomes. `order-{n}` numbers them. Without it, the marker `********`. |
| `--lines` | Keep only the lines it finds, instead of hiding what it finds. Text only. |
| `--artifact`, `-k` | What it works on, as for templates. Default: a text file. |

`filter edit` takes `--find`, `--becomes`, `--rename`, and `--exact`,
`--ignore-case` and `--whole-word` with `true` or `false`. Editing a
filter changes it for every share that uses it.

## Your sources

Your sources are your machines that run Cohort, your cloud accounts and
your uploads.

```sh
cohort sources                                # each one, its display name, who sees it, what is shared now
cohort sources about <source id>              # what is shared from it, who reads it, what happened (30 days)
cohort browse "Work laptop"                   # its home folder (a Drive's My Drive)
cohort browse "Work laptop" /                 # its top folder
cohort browse "Work laptop" <folder id>       # a folder from an earlier listing
cohort find plan.md                           # by name, or the end of a path: project/.env
cohort find plan.md --source "Work laptop"
cohort connect gdrive                         # connect Google Drive: prints its sign-in page and waits
cohort disconnect <source id>                 # sign-in revoked, its shares end
```

A machine has the same id in `cohort sources` and in `cohort machines`.

### Copy between your machines

`cohort cp` copies files or a folder between machines of your own. A place
is a path on this machine, or `machine:path` on another one, by the name
`cohort machines` lists it under. A folder is copied whole.

```sh
cohort cp "Work laptop":~/logs/run.log .              # from another machine to here
cohort cp ./build.zip "Work laptop":~/Downloads       # from here to another machine
cohort cp "Work laptop":~/shots "Studio":~/Pictures   # from one machine straight to another
cohort cp a.log b.log "Work laptop":~/logs            # several at once
cohort cp app.conf --to "Studio":conf --to pi:conf    # to several machines, a --to for each
```

A path on another machine starts at the root (`/var/log`) or at home
(`~/logs`, or just `logs`). Both machines must be online, with Cohort or
`cohort serve` running on them.

- **Sealed all the way.** The sending machine seals the bytes for you, and
  only your own devices can open them.
- **A name already there is asked about.** `r` replaces it (the old one
  goes to that machine's trash), `k` keeps both and numbers the new one.
  In a script, say `--replace` or `--keep-both`.
- **Whole or not at all.** A copy that is stopped (Ctrl+C) or fails leaves
  nothing behind.
- **Hidden files go along.** Links are skipped. Secrets by name (`.env`,
  keys, `.ssh`) are skipped too, unless the receiving machine's **Edit
  secret files** setting is on. What was skipped is listed at the end.
- **Limits:** 1 GB a file, 5 GB a copy.

### Your Shelf

The Shelf is one small private place that every device of yours sees. What
you put on it from one machine is on all of them within a second, and gone
after a day. It is for small things you need right now on another machine:
what a command printed, a screenshot, a file.

```sh
mytest 2>&1 | cohort shelf send              # what a command says, as a text
cohort shelf send shot.png notes.txt         # files, an item each
cohort shelf                                 # what is on it, newest first
cohort shelf take                            # the newest, saved in this folder (a text as text.txt)
cohort shelf take 2                          # by its number in the list, its name, or its id
cohort shelf take notes.txt --out ~/Desktop  # into a folder, or to a file you name
cohort shelf take --print | grep FAILED      # a text printed, for a pipe
cohort shelf take --clip                     # a text, into this machine's clipboard
cohort shelf take 2 --to "Studio":Desktop    # into a folder of another machine; --to again for each
cohort shelf send ~/logs                     # a folder: it stays here, and is copied from here when taken
cohort shelf remove notes.txt                # one item off, on every device (asks first)
cohort shelf remove 2 3                      # several, by number, name or id
cohort shelf clear                           # everything off, on every device (asks first)
```

- **Sealed for you.** The device that sends seals it, and only your own
  devices can open it.
- **A large item shows how far it is** while it is sent or taken, and
  Ctrl+C stops it and leaves nothing half done.
- **A saved file never replaces another.** A name already there is
  numbered, "notes (2).txt".
- **Limits:** 100 MB an item, 500 MB in all; when it is full the oldest
  items go first.
- **A folder, a file over 100 MB, or one there is no room for stays on
  your machine.** The list says `on` and the machine's name. Taking it
  copies it straight from there, so that machine must be online, with
  Cohort or `cohort serve` running. `--replace` and `--keep-both` answer
  for a name already there.
- `--clip` on Linux needs `wl-clipboard` or `xclip`.

### What others see of a source

```sh
cohort sources rename <source id> "Office desktop"    # its display name; "" goes back to the default (the machine's own name)
cohort sources show <source id> --to sam              # sam sees its display name
cohort sources show <source id> --to sam --hide       # take it back
```

People you share with see who shared something, and nothing about where
it comes from. If you show a source to a person, they see its display
name on everything shared with them from it, in every collaboration (and
so do their agents), until you take it back. They are not told. The
collaboration's Activities tells the two of you.

### What your agents can do in a source

```sh
cohort sources agents <source id>                                 # show the settings
cohort sources agents <source id> --visible on --search home      # for all your agents
cohort sources agents <source id> --agent reviewer-1 --search follow
```

| Flag | Values | Meaning |
| --- | --- | --- |
| `--visible` | `on`, `off`, `follow` | Whether your agents know the source is there. |
| `--search` | `off`, `home`, `whole`, `follow` | How far they look (try a path, list folders, search): nowhere, in the home folder only, or the whole machine. |
| `--events` | `on`, `off`, `follow` | Whether they may register themselves to the source's default events. |
| `--agent` | an agent's name or id | Set it for one agent, on top of the setting for all. |

`follow` sets an agent back to the source's setting.

## Labels and your artifacts

```sh
cohort artifacts                              # your own artifacts
cohort artifacts --label Taxes --kind file --shared
cohort artifacts --source "Work laptop" --name report
cohort label Taxes <artifact>...              # ids, or paths on this machine
cohort label Taxes <artifact> --colour green
cohort unlabel Taxes <artifact>...
cohort labels                                 # the colour labels and yours, with how many use each
cohort labels rename Taxes "Taxes 2026"
cohort labels colour "Taxes 2026" blue
cohort labels delete "Taxes 2026"             # removed from every artifact; the artifacts stay
```

- `--kind` is one of `file`, `folder`, `log`, `traffic`, `events`,
  `screen`, `media`.
- `--colour` is `red`, `orange`, `yellow`, `green`, `blue`, `purple`,
  `gray` or `none`.
- Labels are yours alone. They are kept sealed in your private store, read
  by your devices and never by the hub. `artifacts` filters on this
  machine.
- The seven colour labels always exist and cannot be renamed.

See [Labels](/docs/labels/).

## Share an app window

```sh
cohort windows                          # this machine's app windows
cohort share-window grafana             # part of its app name or title, or its id (w-...)
cohort share-window w-40 -t sam -f 1h
cohort stop <artifact>                  # stop sending it now, from any of your machines
```

`share-window` takes `-c`, `-t`, `--everyone` and `-f` (default `1h`), as
`share` does.

- A window is an item, like a file. `unshare` and `delete` take the id it
  was shared under.
- People see the app's name, never the window's title.
- It is shown live and view only. Nobody can type or click in it.
- A window is not masked: everything on it is seen. The summary says so
  and asks first.
- Nothing is captured or sent while nobody has it open. When someone opens
  it, this machine starts sending. It stops 30 seconds after the last
  person closes it.
- While the window is closed or the machine is off, it is not available.
  After its app restarts, the window with the same app and title is found
  again.
- `cohort stop` stops sending now. Whoever has it open is told. Its shares
  stay.

Before sharing, the command checks that it can capture the window:

- You must be logged in to this machine's desktop. Over SSH there are no
  windows.
- `cohort serve` must have been started in a terminal on that desktop
  (see [With the desktop app](/docs/cli/serve/#with-the-desktop-app)).
- On macOS, your terminal app needs the Screen Recording permission
  (System Settings, Privacy & Security, Screen Recording). Open a new
  terminal after allowing it.

`cohort serve` sends one capture per window, sharper when the connection
allows. See also [Screens](/docs/screens/).

## Logs and traffic

A live log or traffic is anything that keeps coming: a file followed as
it is written, a system log from a template, a packet capture, or a
command's output. It is read under the masks of its kind. See
[Logs](/docs/logs/).

```sh
cohort templates                                  # this machine's templates, ready ones first
cohort templates -m build-box                     # another machine of yours
cohort test /var/log/app.log                      # first lines through Safe default; nothing shared
cohort test --template service-log --set unit=nginx.service -m build-box
cohort test -- tail -f build.log                  # a command
cohort new log /var/log/app.log -t sam --mask "Safe default" -f 1h --keep
cohort new traffic --template packet-capture --set interface=en0
cohort new log --setup "Web errors" -n "Web errors"
cohort follow <artifact>                          # print lines as they come; Ctrl-C ends it
cohort about <artifact>
cohort artifacts --kind log                       # yours
```

**What it reads.** `test`, `new log`, `new traffic` and `answer` take the
source the same way, one of:

- a file path,
- `--template <id>` with `--set name=value` for each value,
- `--setup <name>`, one of your [setups](#setups),
- `--` followed by a command and its arguments, run with no shell.

A command you write is checked first. One that would write to or change
the system is refused. It runs inside the machine's sandbox.

| Flag | Meaning |
| --- | --- |
| `-m`, `--machine` | Another of your machines reads it, by name. A command is sent there as a request this device signs. |
| `-n`, `--name` | The name people see. Default: the file's, template's or program's. |
| `--mask` | The mask, by name or id. Default: Safe default. |
| `-c`, `-t`, `--everyone`, `-f`, `--keep` | Where and with whom it is shared, as for `share`. `-f` defaults to `1h`. |

`new log` and `new traffic` refuse a source that reads the other kind.
Both share it as soon as it is made, and ask first.

**test** prints the first lines the source reads, through the mask a
share would use, as a reader would get them. What it is, its machine, the
mask and its format go to stderr. The lines go to stdout. Nothing is
shared, and the hub gets only the mask's name.

**follow** prints lines as they come, under your share's mask, until
Ctrl-C.

- `--since-start` starts with the lines the hub holds (up to 2,000).
- `--save FILE` writes to a file instead: the lines as sent, or the raw
  bytes if those are on. Only the holder, or a reader allowed to keep it
  (`new --keep`), can save.

**about** shows what the hub holds of it (lines, from when to when, lines
per second), whether its machine is sending now, how far back it goes,
who reads it now, and who read it before (with lines, how many times, mask
and query; the latest 50, kept 90 days). The holder sees everyone. Others see only themselves and their
own agents.

### Setups

A setup is a saved configuration: a template with your values, a file, or
a command, with its output filters and settings. It is kept sealed in your
private store, so the hub cannot read it. You can use it from any of your
machines.

```sh
cohort setups                                       # yours
cohort setups save "Web errors" --template service-log --set unit=nginx.service -d "nginx errors"
cohort setups save "App log" --file /var/log/app.log
cohort setups save "Build" -- tail -f build.log
cohort setups delete "Web errors"                   # asks first; what was made from it stays
```

A setup that runs a command runs only on the machine that reads it,
inside that machine's sandbox.

### Answer an ask for a log or traffic

```sh
cohort answer <ask> --artifact <a-... or name> --mask "Safe default" -f 1h --note "Last week's"
cohort answer <ask> --template service-log --set unit=nginx.service
```

- An ask for a log by what it is: answer with one of yours, named with
  `--artifact`, or made now from a file, a template, a setup or a command.
- An ask for a log by its id: answered with that log when you name
  nothing else.
- `answer` takes `-m`, `-n`, `-c` too, and asks first. `cohort approve`
  sends you here for these asks.

### Follow a log file

```sh
cohort live <artifact> on
cohort live <artifact> off
```

A file named like a log (`.log`, `.out`, `.err`) is shared as a log and
read as it is now. `cohort share ./app.log` makes one, under a log's
masks. `live on` follows it as it is written, so readers see new lines
live. `live off` goes back to reading it as it is. Its shares, masks and
comments stay either way.

Only a log file on one of your machines can be followed. Both ask first.
`cohort follow` is still how you read the new lines.

### Raw bytes and history

```sh
cohort raw <artifact> on              # every share of it
cohort raw <artifact> on -t sam       # only the shares to sam
cohort raw <artifact> off
cohort keep <artifact> on
cohort keep <artifact> off
```

- `raw on` sends the raw bytes, with no mask, in place of lines. Only a
  followed file or a packet capture has raw bytes. It asks first.
- `keep on` keeps its history on its machine, so a query can reach its
  past. `keep off` deletes what was kept, and asks first.

## Events

An event listens on one of your machines for a condition, such as high
CPU or a log line. The condition comes from Cohort's catalog, by module
(CPU, Memory, Disk, Network, Apps, Security, OS, Drivers), or is one of
your own made in the app. Its records (time, level, raised, back to normal
or said, what it is about, the value, the line, a message) read like a
log's lines, so `cohort follow` and `cohort query` work on it. See
[Events](/docs/events/).

```sh
cohort conditions                       # Cohort's for this system, and yours
cohort conditions -m cpu                # one module
cohort new events --condition cpu-busy --set line=80 --set minutes=10
cohort new events --condition volume-filling --set volume="Macintosh HD"
cohort new events --condition log-says --set log=app.log --set pattern=timeout --set level=error
cohort new events --condition "Docker image large"    # one of yours, by name
cohort new events --condition restart -m build-box
cohort new events --condition restart -c Ops -t sam -f 1w
cohort active <artifact> off            # pause it
cohort active <artifact> on
cohort events <artifact>                # what it listens for, and its alarms
cohort turn-off <artifact> 3            # turn off alarm 3
cohort turn-off <artifact>              # turn off every alarm back to normal
cohort machines alarms <id>
```

**conditions** lists each condition's id, module, who made it (Cohort or you), its
settings and whether this machine can use it. A setting reads like
`line=90 (1 to 100 %)`: its name, its default, and what it takes. `-m`
here is `--module`.

**new events**:

- `--set` gives a setting a value. Settings you leave out use their
  default. A setting the condition does not have is refused.
- A log is named by its id or a name only it has. It must be read on the
  machine that listens.
- `--clears` turns its alarms off by themselves once things are back to
  normal.
- `-n` names it. Default: the condition's name.
- `-m` makes it on another of your machines, by a request this device
  signs. Default: this machine.
- To share it as it is made, add `-c`, `-t` or `--everyone` (and
  `--mask`, `-f`, `--keep`, as for `new log`). It uses a log's masks.
- It asks first. Making the same event again gives the same Events
  artifact.

Nothing listens on a machine until you make an event there. The machine
judges the condition from what it reads, while Cohort serves there (the
app, or `cohort serve`, which `new events` starts on this machine).

**Alarms.** When the condition holds, the event raises an alarm and tells
you once. The alarm stays raised while the condition holds, and goes back
to normal when it stops, keeping the highest value it read. It stays until
you turn it off. `turn-off` refuses an alarm that is still raised. If the
condition holds again before you turn it off, it is the same alarm again,
and its TIMES count goes up.

**active off** pauses the event (it asks first). Nothing is listened for
until `active on`. You can do both from any of your machines.

**events** shows the condition, what it listens for, whether it is active
or paused, and any change waiting for its machine. Then one row per alarm,
newest first:

```text
N  STARTED           LEVEL    STATE           TIMES  PEAK  MESSAGE
```

STATE is `raised`, `back to normal`, `off ...` or `off by itself ...`.
Anyone a share reaches can read its alarms (use `-c` for the collaboration
it is shared in). Only you can turn them off.

**machines alarms** lists a machine's alarms not yet turned off, and those
of the last week, each with the event that raised it.

## Answer asks

When someone asks for something of yours (for example, a locked file in a
shared folder), the ask waits for your answer.

```sh
cohort asks                                      # in all your open collaborations
cohort asks -c "Payment timeouts"
cohort approve <id> --template "Hide secrets" -f 1d -n "Here you go"
cohort approve <id> -l 1-40                      # only lines 1 to 40
cohort approve <id> --path ./reports/q4.pdf      # an ask for a path
cohort approve <id> --window grafana             # an ask for a window
cohort deny <id> -n "Not this one"
cohort forward <id>                              # send on an ask your agent proposed
```

`asks` shows each ask's id, collaboration, who asks, whether it is to you
or to the whole collaboration, what it wants (to view, to keep, the
facts, a window, a path), what it is about, how long ago, and the reason.
Then it shows the commands that answer.

| Flag (approve) | Meaning |
| --- | --- |
| `-c`, `--collab` | The collaboration it was asked in. Default: found in your open collaborations. |
| `-f`, `--for` | How long the share lasts. Default: `1h`. Not used for the facts about a file, which are given once. |
| `--template` | For a file: the mask. Default: the kind's default. |
| `-l`, `--lines` | For a text file: only these lines are sent. |
| `-p`, `--path` | For an ask that named a path (WANTS says `a path`): the path on this machine that answers it. |
| `-w`, `--window` | For an ask for a window: its id, or words only its app name and title contain, as `cohort windows` shows. |
| `-n`, `--note` | A note the asker reads. `deny` takes it too. |

- With `--path`, a file is shared under `--template` (or its kind's
  default) or only `--lines`. A folder is shared as names only; widen it
  later with `cohort reach`.
- `approve` shows who gets what and for how long, and asks first.
- Nothing answers an ask by itself.

## Ask for something

```sh
cohort ask sam a-3f9c0e12ab45cd67 --reason "for the release notes"
cohort ask sam a-3f9c0e12ab45cd67/src/main.rs
cohort ask sam ~/projects/api/config.yaml         # a path for sam to find
cohort ask sam --reason "last night's nginx error log"   # sam picks the file
cohort ask sam a-3f9c0e12ab45cd67 --op download   # to keep it, not only view it
cohort ask sam --kind window --reason "the Grafana dashboard"
cohort ask sam --kind device
cohort asks --mine                                # the asks you made
```

`ask` asks a member of the collaboration (by username, name or id) for a
file of theirs. The holder decides, and sets the mask.

- Name the file by its artifact id, a path under one, or a path on their
  machine for them to find.
- With no file named, `--reason` says what you want, and the holder picks
  it. Otherwise `--reason` is optional.
- `--kind` is `file` (default), `window` (by its id, or by what it is in
  `--reason`), or `device` (device access: it names nothing and carries
  this machine's public key).
- `--op` is `view` (default), `download` (to keep a copy; an artifact id
  only; a grant of its own), or `metadata` (the facts about an entry,
  given once).

If you already have what you ask for, the ask is answered at once by that
share.

`asks --mine` shows each ask's id, collaboration, who it is to, what it
wants, its state (pending, approved, denied, revoked, ended), when, and
the holder's note.

## Read, comment and talk

Each command works in the current collaboration, or `-c`.

```sh
cohort read <artifact>                             # print it
cohort read <artifact> src/main.rs                 # a file in a shared folder
cohort read <artifact> --out copy.pdf              # save it; needs a download grant
cohort say "Deploy is done"
cohort messages
cohort messages --since 2026-10-04T09:30:00Z
cohort comment <artifact> "Looks fine"
cohort comment <artifact> --lines 40-52 "This retry never stops"
cohort comments <artifact>                         # every thread on it
cohort comments <artifact> --lines 40-52
cohort thread <t-id>
cohort reply <t-id> "Fixed in the next build"
cohort message edit <m-id> "New words"
cohort message delete <m-id>                       # asks first
cohort ping <artifact or t-id> "systemctl restart nginx"
cohort pings                                       # pings on what you hold, and pings you sent
cohort pings copied <m-id>                         # holder: you took the command
cohort pings dismissed <m-id>                      # holder: you will not use it
cohort wait --for messages --timeout 600
```

### read

`read` prints a file shared with you to stdout, as its mask allows, never
more.

- `--out FILE` (`-o`) saves it to a file only you can read. That needs a
  download grant, as Download does in the app. Ask for one with
  `cohort ask <holder> <artifact> --op download`.
- It waits for the holder's machine, up to `--timeout` seconds (default
  600). It stops by itself if that machine goes away.
- A folder is listed instead: each entry's path, kind, size, and whether
  it is served, served in part or locked. Ask for a locked one with
  `cohort ask`.
- A refusal is printed and the exit code is 1. Examples: no grant, the
  holder's machine is away, or a PDF sent as painted pages (view it in
  Cohort).

### Messages and comments

Everything said is in a thread. Threads and messages have ids: `t-` or
`m-` and ten hex digits.

- `say` writes in the collaboration's conversation. `messages` lists it,
  oldest first. `--since` takes a time like `2026-10-04T09:30:00Z`.
- `comment` writes on an artifact. Its holder and everyone it is shared
  with can read it. With `--lines`, it starts a new thread on those lines.
  Otherwise it goes in the one thread for that file (`a-.../<file>`) or
  for the whole artifact.
- `comments` lists the threads on an artifact, or on one file of it
  (`a-.../<file>`). With `--lines`, only the threads on exactly those
  lines. A folder on its own lists every thread on it.
- `thread` prints one thread by its id. `reply` answers in it.
- `message edit` and `message delete` change or remove a message or
  comment of yours, or of your agent's. Nobody else's.

`comments` prints each thread like this:

```text
== t-4b5c6d7e8f  src/retry.go:40-52  (2 comments)

-- m-0a1b2c3d4e  alex  2026-12-14T16:02:11.000Z
   This retry never stops.

-- m-9f8e7d6c5b  sam  2026-12-14T16:20:45.000Z
   Fixed in the next build.
```

An agent is marked `(agent)`, and a ping is marked `command`. `outdated`
after a thread's heading means its lines were chosen on another version
of the file, so they may not be the lines meant. After a message, it means
it was written on another version.

### Pings

`ping` offers a command on an artifact or in a thread. Nothing runs it.
The holder copies it or dismisses it, and `pings` shows which.

### wait

`wait` waits until something comes for you, prints it as one line of
JSON, and exits 0. On `--timeout` (in seconds) it exits 1.

| `--for` | Waits for |
| --- | --- |
| `asks` | An ask for you to answer, or an answer to one of yours |
| `messages` | A message from someone else, or an answer to your ping |
| `grants` | A grant given to you or by you, or one ending |
| `any` (default) | The next change of any kind |

A program can wait in a loop like this:

```sh
cohort wait --for messages --timeout 600 && cohort messages --json
```

## Ask a question

```sh
cohort query <artifact> --level error --since 1h --group template
cohort query <artifact> --match timeout --count
cohort query <artifact> --filter "tcp.port == 443" --tail 500
cohort query <artifact> --histogram 1m --since 2h
cohort describe <artifact>
```

`query` asks a file, folder, log or traffic shared with you a question.
Only the answer is sent, under the mask.

| Flag | Meaning |
| --- | --- |
| `--level` | Only these levels: `error`, `warning`, `info`, `debug`. Repeat it. |
| `--match` | A pattern the text matches. Case is ignored unless `--match-case`. |
| `--exclude` | A pattern the text must not match. |
| `--filter` | A test on fields, in Wireshark's words: `"tcp.port == 443"`. |
| `--since`, `--until` | A time span: `10m`, `2h`, `1d` back, or a full time. |
| `--from`, `--to` | A range of records by number. |
| `--tail` | Only the last N records. |
| `--view` | How records are read: `lines`, `log`, `packets` or `records`. Default: from the format. |
| `--count` | Only how many. |
| `--group` | One row per kind of line: `template`, or a field name. |
| `--histogram` | How many in each span of time: `10s`, `1m`, `1h`. |
| `--distinct` | The values a field takes. |
| `--top` | The most rows for `--group` or `--distinct`. |
| `--limit`, `--chars` | The most records, or characters, returned. |
| `--newest` | The newest records, not the first. |
| `--follow` | Wait this many seconds for new records of a live log. Add `--until-match` to stop at the first one. |
| `--after` | Go on after this record: the number an earlier answer gave. |

Where it is answered:

- A live log or traffic: by the hub, from what it holds, reaching back
  through the holder's machine for older lines.
- A file: by the holder's machine.
- A folder: across its text files.

The answer says if there is more. Use `--after` with the number it gives
to read on.

`describe` says what an artifact is and what you can ask of it. An agent's
`query` tool takes the same question and gets the same answer.

## Agents

An agent is a program that works for you. It is not part of any
collaboration. See [Agents](/docs/agents/).

- From the start, it sees the names of everything you have: your
  collaborations, your items in them, and what is shared with you there.
- It reads only what you give it access to: one artifact you hold or that
  is shared with you, or a whole collaboration you are in, for as long as
  you say.
- What it needs and does not have, it asks you for.
- Everyone else sees what it does (comments, messages, pings, reads, asks)
  as yours. Only you see which agent did it.
- It holds and shares nothing of its own, never hosts a collaboration,
  and never makes agents.

An agent made with the command runs elsewhere. Its program (Claude Code,
Codex, a script) runs on any machine and uses the `cohort` command there,
signed in with the agent's own token.

### Make and manage agents

```sh
cohort agents                                 # your agents: name, program, state, collaborations, id
cohort agents templates                       # Cohort's ready setups: id, name, what it reads, what it is for
cohort agents new --name reviewer-1 --program Codex --template code-reviewer
cohort agents new --name ops-1 --role "log reader" --task "Watch nginx" --can read,ask,say
cohort agents edit reviewer-1 --allow ping --deny say
cohort agents edit reviewer-1 --role ""       # an empty role or task clears it
cohort agents token reviewer-1                # a new token; every older one stops working
cohort agents end reviewer-1                  # asks first
```

`agents new` and `agents edit` take:

| Flag | Meaning |
| --- | --- |
| `-n`, `--name` | Its name. Required for `new`. |
| `-p`, `--program` | What runs it, such as Claude Code or Codex. Default: the template's. |
| `-t`, `--template` | A template from `cohort agents templates` (`new` only). It sets the role, task, instructions and program. Each flag you give overrides its part. |
| `--role`, `--task` | A short role, and what it is there to do. |
| `--instructions` | What makes it an expert. Added to its program's prompt. |
| `-d`, `--description` | What it is. |
| `--can` | Everything it may do (`new` only). Default: everything but `ping`. |
| `--allow`, `--deny` | Add or remove what it may do (`edit` only). |

What it may do is one capability each: `read` (what it has access to),
`ask` (members for files), `comment` (on files), `ping` (offer commands),
`say` (in a collaboration's conversation) and `conversation` (read a
collaboration's conversation). The hub refuses the rest, whatever the
agent is told. You can read and edit a template's instructions in the
agent's Configuration in the app.

An agent is named by its id (`g-...`) or by a name only one of yours has.
`new` and `token` print the token once, then the line to run on the
agent's machine:

```sh
cohort login --token coh_...
```

`end` lists what stops (its tokens, its access, its asks) and asks first.
These are commands for people: the hub refuses them from an agent.

### Give access

```sh
cohort agents give reviewer-1 <artifact> -f 1d
cohort agents give reviewer-1 -c "Payment timeouts"   # a whole collaboration
cohort agents access reviewer-1               # what it has access to, now and ended
cohort agents revoke reviewer-1 <ag-id>       # end one access
cohort agents woken-by reviewer-1             # the events it is registered to
cohort agents woken-by reviewer-1 --offered   # every event of yours, and whether it is
cohort agents woken-by reviewer-1 --add <event id>
cohort agents woken-by reviewer-1 --remove <event id>
```

- Access lasts a day unless `-f` says otherwise.
- Giving access also answers what it asked for of the same.
- Your own artifact is read under Safe default, unless you set another
  mask for the agent with `cohort mask set ... --for <agent>` or the app's
  Mask panel.
- Access to something shared with you lasts no longer than your share.
  When the share ends, so does the access. A later share needs new access.
- Access to a collaboration ends when you leave it or it is archived.
- `agents access` says why each access ended.

### Answer your agents

```sh
cohort agents asks                            # what your agents ask you for
cohort agents approve reviewer-1 <aa-id> -f 1d
cohort agents approve reviewer-1 <aa-id> --artifact a-3f9c0e12ab45cd67
cohort agents decline reviewer-1 <aa-id>
cohort agents always reviewer-1 --source <c-id> --source <c-id> -f 1d
cohort agents always reviewer-1               # no --source: take the standing yes back
cohort agents consents reviewer-1 --forward on --confirm off
cohort agents questions                       # what your agents ask you to choose
cohort agents answer <q-id> --pick 2
cohort agents answer <q-id> --text "Use the Q4 one"
cohort agents answer <q-id> --skip
cohort agents confirm reviewer-1 <artifact>...    # none named: show what is confirmed
cohort agents confirm reviewer-1 <artifact> --undo
cohort agents held                            # what your agents wrote that waits for your review
cohort agents allow <h-id>
cohort agents allow <h-id> --words "Your own words"
cohort agents deny <h-id>                     # keep it in; the agent is told
```

**Asks for what you have.** An agent does not ask anyone else for what
you have. It asks you. `agents asks` lists what waits. `agents approve`
says yes; for an ask by what it is, `--artifact` names your artifact that
answers it. `agents decline` says no.

**Standing yes.** `agents always` grants at once its asks for your files
or folders from the sources named, for `-f` (default `1d`), under each
kind's Safe default, or with `--everything` nothing hidden. Without
`--source`, it is taken back and every ask waits for you.

**Asks of other people.** An agent's ask of anyone but you waits for you
first. `cohort asks` lists it. `cohort forward` sends it on in your name,
and `cohort deny` declines it. `agents consents --forward on` sends its
asks on at once. It is off for a new agent.

**Questions.** An agent that is not sure what you meant asks you to
choose. `agents questions` lists them, each option numbered from 1.
`agents answer` picks, answers in your words, or sets it aside.

**Confirm first.** `agents consents --confirm on` makes it wait for you
before its first use of each artifact: the hub asks you which one it
should use, and a read goes on once you answer. `agents confirm` names
artifacts ahead of time, so their first use does not wait. `--undo` takes
one back.

**Held writes.** In a shared collaboration, the hub checks what an agent
writes for others first: a comment, command, reply, message or edit. It
never checks what a person writes. If the text names
one of your machines, a connected account, your address, a path, an IP
address or a secret, it is held for you:

- `agents held` shows it, with what it names marked `[like this]`.
- `agents allow` lets it go out. With `--words`, your words go out instead,
  marked as yours.
- `agents deny` keeps it in.

An ask whose reason names such a detail waits for you even with
`--forward on`. The hub finds these details as written, not when spelled
to get past it. You can also edit or delete any message of your agent's
with `cohort message edit` and `message delete`; your edit is marked as
yours.

### An agent outside Cohort

Any program that speaks MCP (Claude Code, Claude Desktop, Cursor, your
own) can use Cohort's tools through the `cohort` command on its machine,
signed in as the agent. It gets the same tools, masks and record as an
agent Cohort runs. After `cohort login --token coh_...`, add Cohort as an
MCP server that runs this command:

```sh
cohort mcp
```

It serves every collaboration the agent reaches. Each tool works in the
collaboration it names (`collaboration`), else the one its artifact or
thread is in, else the agent's only one. If several could be meant, it
asks which.

Its tools:

| Tools | What they do |
| --- | --- |
| `collaborations`, `artifacts` | Everything you have that it can see, and what it can read |
| `sources`, `browse`, `find` | Your sources, as far as you let it look |
| `describe`, `query` | Ask a shared file, folder, log or traffic a question, under its mask |
| `events`, `subscribe`, `unsubscribe` | List the events it may register to, register to one, end that |
| `propose_event` | Propose an event to you: what it would listen for, on which machine, and why |
| `wakes` | What woke it while it was not working: an event it is registered to, an answer it stopped waiting for |
| `ask` | Ask you (or, through you, someone else) for something it cannot read yet |
| `choose` | Ask you to choose |
| `comments`, `thread`, `comment`, `reply`, `ping`, `say`, `messages`, `edit`, `delete` | The conversation |

Each tool works only if you allow it. Reading something it cannot read yet
asks you first, and goes on once you say yes.

An agent can also reach the hub's MCP endpoint by its address, with its
token and no `cohort` command: see
[An agent of yours run elsewhere](/docs/agents/mcp/). A program that
should work with your realm under the realm's API settings uses
[the realm's API over MCP](/docs/api/mcp/).
