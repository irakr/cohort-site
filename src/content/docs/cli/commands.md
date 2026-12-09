---
title: Commands
description: Every cohort command by topic, from collaborations and sharing to logs, events, asks, comments, agents and questions.
---

Each command below acts in the current collaboration unless it says
otherwise, or in the one `-c` / `--collab` names (see
[The current collaboration](/docs/cli/#the-current-collaboration)). An
artifact is named by its id (`a-...`, or `a-.../<file>` for a file inside a
shared folder), by its path on this machine, or by the name the
collaboration sees where only one artifact answers to it. Everything that
lets something out asks first (see
[Confirmations](/docs/cli/#confirmations)); `--json` prints the hub's own
records.

## Collaborations

A collaboration is where you work with people: who is in it, what each of
you shares there, asks, the conversation and comments. You are its host
when you make it. You bring people in when you make it or later.

```sh
cohort collabs                          # the collaborations you are in
cohort collabs --search nginx           # those whose title, host or members say it

cohort collab show [<collaboration>]    # the brief, the people, what is shared by whom with whom
cohort collab create -t "Payment timeouts" [-d <brief>] [-i sam,alex]   # with these people in it
cohort collab edit [<collaboration>] [-t <title>] [-d <brief>]          # host
cohort collab leave [<collaboration>]   # asks first
```

For the host:

```sh
cohort collab invite <username, id or email> [-c <collaboration>]   # an address with no account gets a link
cohort collab invites [<collaboration>]               # its links, whom each is for, its state
cohort collab link [<collaboration>] [--for <email>]  # a new link: an address's, once in 7 days; anyone's, 10 times in 7 days
cohort collab revoke-link <ci-...>
cohort collab remove <username> [-c <collaboration>]  # asks first
cohort collab host <username> [-c <collaboration>]    # hand it over; asks first
cohort collab archive [<collaboration>]               # asks first
cohort collab restore <collaboration>
```

`collab show` names each file by the artifact id `read` and `comment`
take. `invite` asks first when the collaboration has shares made to
everyone in it, and names them: whoever comes in sees those at once.
`archive` sets a collaboration aside: every share and link into it ends,
and its people still read what was said. `restore` brings it back as it
was, with its people and its items; what ended stays ended.

`collabs` shows each collaboration's id and status, whether you host it,
its title and host, when it was made, who has it open now, and its members
by name.

## Items of a collaboration

```sh
cohort unshare <artifact> [-c <collaboration>]   # nobody else reads it; it stays in the collaboration; asks first
cohort delete <artifact> [-c <collaboration>]    # out of that collaboration, with every share of it there; asks first
```

What you share in a collaboration is an item of it, there from its first
share. A share says who reads it, under which mask, and until when. When
it runs out or you unshare it, the item stays in the collaboration, yours
alone again, to be shared again. `unshare` is refused for an item shared
with nobody. `delete` takes the item out of the collaboration; deleted
from the last collaboration it is in, it is put away, and sharing it again
brings it back. An artifact is one artifact in every collaboration it is
shared in.

## Sharing files and folders

```sh
cohort share [-c <collaboration>] [-t a,b | --everyone] [-f 4h] [--keep]
             [--template <name> | -l a-b] [--reach listing|tree]
             [--description <words>] <path>...
```

| Flag | Meaning | When left out |
|---|---|---|
| `-c`, `--collab` | the collaboration to share into, by its id or its name | the current collaboration; with `--to` and no collaboration said, a new collaboration |
| `-t`, `--to` | who it is for, by username, member id or email address, comma separated; with a collaboration said, each must be in it | everyone in the collaboration, including whoever comes in later |
| `--everyone` | everyone in the collaboration, said explicitly | |
| `-f`, `--for` | how long it lasts: `15m`, `1h`, `1d`, `1w`, any number and `m`, `h`, `d` or `w` up to a year, or `until-unshared` | `1h` |
| `--keep` | allow download: a download share beside the view, on the same terms | view only |
| `--template` | a file: the mask it is served under, by name (of the file's kind) or id | the kind's default: Safe default for a text or a PDF, Show everything for an image |
| `-l`, `--lines a-b` | a text file: only these lines leave; repeatable | |
| `--reach` | a folder: `listing` (names only, files locked until asked for) or `tree` (every file whole) | `listing` |
| `--description` | your own words on it, one line, read by everyone it reaches | |

Examples:

```sh
cohort share ./deploy/                          # the current collaboration, everyone, an hour
cohort share -c "Payment timeouts" -t sam,alex -f 2h ./app.log
cohort share -t sam -l 40-80 ./notes.md
cohort share ./plan.pdf --description "Q3 plan, draft"
cohort share app.log --to alex,maya@example.com --keep   # no collaboration said: a new collaboration
```

A video or a sound file (`.mp4`, `.mov`, `.mp3`, `.wav`, ...) is shared as
media: played whole in the app, with no mask, and never read as text, so
`--template` and `-l` do not apply to it. A file named as a log (`.log`,
`.out`, `.err`) is shared as a log, under a log's masks (see
[Following a log file](#following-a-log-file)).

With `--to` and no collaboration said (no `-c`, `COHORT_COLLAB` or
`cohort use`), `share` opens a collaboration titled by the first path's
name, with the people named in it, and shares the paths with the
collaboration. An address with no account gets a link bound to it, printed
after the share; whoever has an account is in the collaboration at once
and told. A step that fails once the collaboration is open deletes the
collaboration and says that nothing was shared. With neither a
collaboration nor `--to`, the one open collaboration you are in is used,
as for every command.

Before anything reaches the hub, `share` shows what is about to happen and
asks:

```text
Share into co-0a1b2c3d4e "Payment timeouts" (the current collaboration)
for       everyone in the collaboration (sam, alex) and whoever joins later
lasting   1h
download  view only

NAME     KIND    WHAT LEAVES                                   PATH
deploy   folder  names only; each file locked until asked for  /home/maya/deploy
app.log  file    the whole file, under its kind's default mask /home/maya/app.log
Share? [y/N]
```

A folder shared with `--reach tree` says `EVERY FILE WHOLE` and how many
files that is.

Each path becomes an artifact the way the app makes one: the hub gets an
id and a name, never the path. Safe default, a file's default mask, hides
secrets such as keys and tokens before anything leaves the machine (see
[Masks](/docs/masks/)). A path already shared is the same artifact again.

```sh
cohort shares [-c <collaboration>]           # everything you share now
cohort rename <artifact> "<name>"            # its one name, in every collaboration; the file keeps its own
cohort description <artifact> "<words>"      # your words on it, read by everyone it reaches; "" takes them away
```

`shares` lists every live share of yours in your open collaborations, one
row each:

| Column | Meaning |
|---|---|
| ARTIFACT | the id `unshare` and `delete` take |
| KIND | file, folder, log, traffic, capture, window, download, device |
| NAME | the name the collaboration sees |
| COLLABORATION | where it is shared |
| FOR | everyone in the collaboration, or the members named |
| ACCESS | a folder's reach (names only, everything); a file's mask; view only for a window or a live log |
| LEFT | time until the share ends |
| VIEWING | who has it on screen right now |
| SERVED | this machine, another of your machines, or the app |
| PATH | where it is on this machine; shown here only, never sent |

`cohort share` prints the same rows for what it just shared.

## Your sources

Your sources are your machines that run Cohort, your cloud accounts and
your uploads.

```sh
cohort sources                                 # each machine and cloud account of yours, here or away
cohort browse <source> [~ | / | <folder id>]   # one folder: its home (a Drive's My Drive), its top, or one a listing gave
cohort find <name> [--source <source>]         # a file or folder by its name, or the end of its path (project/.env)
cohort connect gdrive                          # connect a Google Drive: its sign-in page printed, and waited for
cohort disconnect <c-id>                       # end a cloud connection: its sign-in revoked, its shares ended (asks first)

cohort connections                             # each source, its display name, whom it is shown to, what is shared now
cohort connections about <c-id>                # one source: what is shared from it, who reads it, what happened
cohort connections rename <c-id> "<name>"      # its display name; "" goes back to its default (Source 1)
cohort connections show <c-id> --to <person>   # show it to one person, in every collaboration
cohort connections show <c-id> --to <person> --hide
cohort connections agents <c-id> [--agent <agent>] [--visible on|off|follow] [--search off|home|whole|follow]
```

Anyone you share with reads whose an artifact is and nothing of where it
comes from. Shown to a person, a source reads by its display name for
everything shared with them from it, in every collaboration, and for their
agents with them, until you take it back. Nothing tells them; the
collaboration's Activities say it to the two of you.

`connections agents` sets what your agents learn of a source and may do
there: whether they know it is there, and how far they look (a path tried,
its folders listed and a search: nowhere, in home alone, or over the whole
machine). Without `--agent` it is for all of them; with one, it is for that
agent over that, and `follow` gives it back to the source's setting. With
nothing to change, it shows them.

### Labels and your artifacts

```sh
cohort artifacts [--label <name>] [--kind file|folder|log|traffic|events|screen|media]
                 [--source <source>] [--shared] [--name <part>]
cohort label <label> <artifact>... [--colour red|orange|yellow|green|blue|purple|gray|none]
cohort unlabel <label> <artifact>...
cohort labels                                  # the colour labels and yours, with how many carry each
cohort labels rename <label> <name>
cohort labels colour <label> <colour>
cohort labels delete <label>                   # off every artifact; the artifacts stay (asks first)
```

Labels are yours alone: kept sealed in your private store, read by your
devices and never by the hub. `artifacts` is filtered on this machine. The
seven colour labels are always there and never renamed. See
[Labels](/docs/labels/).

## Changing a share

Every command here takes an artifact id (`a-...`, or `a-.../<file>` for a
file inside a shared folder) or the path on this machine:

```sh
cohort access <artifact> -t sam,alex             # only these members
cohort access <artifact> --everyone              # everyone in the collaboration
cohort lasts <artifact> 1d                       # how long it lasts, from now
cohort lasts <artifact> until-unshared           # until you stop sharing it or the collaboration is archived
cohort hide-comments <artifact> --from sam       # keep its comments from sam, all but his own
cohort hide-comments <artifact> --from sam --show   # give them back
cohort reach <folder> tree                       # every file whole
cohort reach <folder> listing                    # names only again
cohort unshare <artifact>                        # nobody else reads it; it stays in the collaboration
cohort delete <artifact>                         # out of this collaboration, with every share of it here
```

`access`, `lasts` and `hide-comments` need `-c <collaboration>` only when
the artifact is shared in more than one collaboration. Whatever lets more
out (`access` adding people, `lasts` longer, `reach ... tree`, which names
the files that start leaving) shows what changes and asks first;
`reach ... listing`, a shorter time and taking people away are done at
once. What your own agents read of an item has no end: only a share with
other people says how long it lasts.

### Masks, templates and filters

What of a file leaves is its share's mask: a set of filters, copied from a
mask (also called a template) or your own (Custom). Each mask and filter
is for one kind of file: text, PDF or image. See [Masks](/docs/masks/).

```sh
cohort mask show <artifact>                      # every share of it with its mask, by reader
cohort mask set <share> --template "Safe default" [-l 1-40] [--for <reader>]...
cohort mask set <share> --filters <id>,<id> [-l 1-40] [--for <reader>]...
cohort mask try ./notes.txt --template "Hide secrets"   # what a mask would let out of a text here; nothing is sent

cohort template list [--artifact file|log|traffic] [-k text|pdf|image]
cohort template show <name> [--artifact ...] [-k ...]
cohort template new <name> [--artifact file] [-k text|pdf|image] --filters <id>,<id>
cohort template edit <name> [--filters <id>,<id>] [--rename <name>]
cohort template delete <name>                    # shares copied from it keep their filters; asks first

cohort filter list [--artifact file|log|traffic] [-k text|pdf|image]
cohort filter new <name> --find <pattern> [--exact] [--ignore-case] [--whole-word]
                  [--becomes "order-{n}" | --lines] [--artifact file] [-k text|pdf|image]
cohort filter edit <name> [--find ...] [--exact true|false] [--ignore-case true|false]
                   [--whole-word true|false] [--becomes ...] [--rename <name>]
cohort filter delete <name>                      # only one nothing switches on; asks first
```

`mask set` takes the share's number from the ASK column of `mask show`.
With `--for` it sets the mask one reader reads under (a person the share
reaches, or an agent of yours), repeatable; without it, the share's own
mask (for a share to the collaboration, its new readers'). It asks first.
`-l` lets only those lines of a text file leave. A mask's name resolves
within the file's kind; where several kinds have it, `-k` says which.

A filter finds a pattern, or with `--exact` the exact text. What it finds
becomes the marker `********`, or with `--becomes "order-{n}"` a numbered
name; with `--lines` it keeps only the lines it finds (a text's alone).
Editing a filter changes it for every share that switches it on. A mask is
copied, never followed: a share copied from one keeps its filters when the
mask changes.

## Sharing an app window

```sh
cohort windows                                   # this machine's app windows
cohort share-window grafana                      # a part of its app name or title, or its id (w-...)
cohort share-window w-40 -t sam -f 1h
cohort stop <artifact>                           # stop sending it now, from any machine of yours
```

A window is an item, like a file: `share-window` makes it a window item and
shares it, and `unshare` and `delete` take it by the id it was shared
under. The collaboration learns the app's name, never the window's title.
Its share lasts as long as you say, but nothing is captured or sent while
nobody has it open: when somebody opens it, this machine starts sending
it, and it stops 30 seconds after the last one closes it. While the window
is closed or this machine is off, it is not available. After its app
restarts, the window of the same app and title is found again.

The window is mirrored live, view only, as the app mirrors one: nobody can
type or click into it. A window is pixels, and pixels are not masked:
everything on it is seen as it is, so the summary says so and asks first.
Before that, the command checks it can capture the window at all. It needs
you logged in to this machine's desktop: over SSH there are no windows. On macOS
the capture needs the Screen Recording permission for your terminal app
(System Settings, Privacy & Security, Screen Recording); after allowing it,
open a new terminal.

`cohort stop` stops sending it now: whoever has it open is told it
stopped, and its shares stand.

`cohort serve` sends it, as it serves files: one capture per window,
sharper when the connection allows, and nothing at all while nobody has it
on screen. It stops when the share ends or is unshared. `cohort serve` must
have been started in a terminal on that desktop (see
[With the desktop app](/docs/cli/serve/#with-the-desktop-app)). See also
[Screens](/docs/screens/).

## Logs and traffic

A log or traffic read live is anything that flows: a file followed as it
is written, a template's system log, a packet capture, a command's output.
It is read under the masks of its kind. See [Logs](/docs/logs/).

```sh
cohort templates [-m <machine>]                  # a machine's templates, ready ones first
cohort test /var/log/app.log [--mask NAME]
cohort test --template service-log --set unit=nginx.service [-m build-server]
cohort test -- tail -f build.log                 # a command
cohort new log /var/log/app.log [-t sam] [--mask NAME] [-f 1h] [--keep]
cohort new traffic --template packet-capture --set interface=en0
cohort new log --setup "Web errors" [-n NAME]
cohort follow <artifact> [--since-start] [--save FILE]
cohort about <artifact>
cohort artifacts --kind log                      # yours, by kind
```

What it reads is said one way for `test`, `new` and `answer`: a file,
`--template <id>` with `--set name=value`, `--setup <name>` (one of yours,
below), or after `--` a command and its arguments, run with no shell. A
command you write is checked first: one that would write or change the
system is refused, and it runs held by the machine's sandbox. `-m` names
another machine of yours that reads it; there, it is asked of that machine
in a request this device signs. `-n` names it. `new` says what it makes,
`log` or `traffic`, and refuses a source that reads the other. It is
shared as it is made, with the same `-c`, `-t`, `--everyone`, `-f` and
`--keep` as `share`, under `--mask` (Safe default unless said).

`test` prints the first lines the source reads, through the mask a share
would be under (`--mask`, Safe default unless said), as a reader would be
sent them: what it is, its machine, the mask and its format on stderr, the
lines on stdout. Nothing is shared and nothing reaches the hub but the
mask's name.

`follow` prints its lines as they come, under your share's mask, until
Ctrl-C; `--since-start` begins with the lines the hub holds (up to 2,000).
`follow --save` writes what is read to a file in place of the terminal:
the lines as sent, or its raw bytes where they are on. Only its holder, or
a reader its holder let keep it (`new --keep`), saves one.

`about` says what the hub holds of it (lines, from when to when, lines a
second), whether its machine sends it now, how far back it reaches (its
source's own past, or what its machine keeps), who reads it now, its live
watches and who read it before, each read with its lines, its mask (to its
holder) and a query's words. To its holder it names everyone; to anyone
else, themselves and their own agents.

### Setups

A setup is a saved configuration: a template with your values, a file, or
a command, with the output filters and settings the app gave it. It is
kept sealed in your private store, so the hub cannot read it, and it is
yours from any machine of yours.

```sh
cohort setups                                          # yours
cohort setups save "Web errors" --template service-log --set unit=nginx.service [-d TEXT]
cohort setups save "App log" --file /var/log/app.log
cohort setups save "Build" -- tail -f build.log
cohort setups delete "Web errors"                      # asks first; what was made from it stays
```

A setup that runs a command is read only on the machine that reads it,
held by its sandbox.

### Answering an ask for a log or traffic

```sh
cohort answer <ask> [--artifact <a-... or name>] [--mask NAME] [-f 1h] [--note TEXT]
cohort answer <ask> --template service-log --set unit=nginx.service
```

One asked for by what it is is answered with one of yours: named with
`--artifact`, or made now from a file, a template, a setup or a command.
One asked for by its id is answered with it when nothing else is said.
`cohort approve` sends such an ask here.

### Following a log file

```sh
cohort live <artifact> on|off
```

A file named as a log (`.log`, `.out`, `.err`) is shared as a log, read as
it is: `cohort share ./app.log` makes one, under a log's masks. `live on`
follows it as it is written, so its readers read it live; `live off` reads
it as it is again. Its shares, masks and comments stand either way. Only a
log file on one of your machines is followed; both ask first.
`cohort follow` stays the reader of what comes.

### Raw bytes and history

```sh
cohort raw <artifact> on|off [-t sam]
cohort keep <artifact> on|off
```

`raw on` sends a share's raw bytes, unmasked, in place of its lines; `-t`
names the shares to these members alone, every share of it otherwise. It
has raw bytes when it follows a file or reads a packet capture. `keep on`
keeps its history on its machine, so a query reaches its past; `keep off`
deletes what was kept, and asks first.

### Watches

```sh
cohort watch <artifact> [--level error] [--match PATTERN] [--exclude PATTERN] [--filter EXPR]
             [--minutes N] [--for-agent <agent> --why TEXT]
cohort watches [--agent <agent>]
cohort unwatch <w-...>
```

A watch stays on a live log or traffic and tells you when what it watches
for comes: the same words `cohort query` takes for which lines it keeps.
`--for-agent` wakes an agent of yours in place of telling you, and says
why. It lasts an hour unless `--minutes` says (1 to 1440), and ends when no
share of it reaches whoever it tells. `watches` lists yours, or an agent's
of yours, with what each watches for, when it ends and how often it fired.

## Events

An event is an Events artifact on a machine of yours, made of a condition:
one of Cohort's catalog, by module (CPU, Memory, Disk, Network, Apps,
Security, OS, Drivers), or one of your own made in the app and kept in
your private store. Each record it judges (when, its level, raised, back
to normal or said, what it is about, the value and the line, and a
message) is read like a log's lines: `cohort follow`, `cohort query` and
`cohort watch` take it. See [Events](/docs/events/).

```sh
cohort conditions [-m cpu]                              # Cohort's for this system, and yours
cohort new events --condition cpu-busy [--set line=80] [--set minutes=10]
cohort new events --condition volume-filling --set volume="Macintosh HD"
cohort new events --condition log-says --set log=app.log --set pattern=timeout --set level=error
cohort new events --condition "Docker image large"      # one of yours, by its name
cohort new events --condition restart -m build-server
cohort new events --condition restart -c Ops [-t sam] [--mask NAME] [-f 1w] [--keep]
cohort active <artifact> on|off
cohort events <artifact> [-c <collaboration>]
cohort turn-off <artifact> [<n>]                       # one alarm, or every one back to normal
cohort machines alarms <id>
```

`conditions` lists each with its id, module, whose it is, its settings
(`line=90 (1 to 100 %)`: its id, its default, what it takes) and what it
needs here, or why this system does not read it. `-m` there is a module.
`--set` gives a setting its value; each left out takes its default, and
one a condition does not have is refused. A log is named by its id or a
name only it has, and must be read on the machine that listens.
`--clears` turns its alarms off by themselves once back to normal. `-n`
names it; its condition names it otherwise. Making the same event again is
the same Events artifact. Nothing listens on a machine until you make an
event there.

It is made on this machine, or with `-m` on another machine of yours by a
request this device signs, and judged there, from what that machine reads,
while Cohort serves there: the app, or `cohort serve`, which `new events`
starts here. When its condition holds it raises an alarm, told to you once;
the alarm stays raised while it holds and goes back to normal when it does
not, keeping the most it read. It stands until you turn it off, and
`turn-off` refuses one still raised. If it holds again before you do, it
is the same alarm again, its TIMES counting. It asks first, and is shared
as it is made where `-c`, `-t` or `--everyone` says where, the same flags
as `new log`, under a log's masks.

`active off` pauses it, asked first ("Pause <name>"), and nothing is
listened for until `active on`, which does not ask; either from any
machine of yours. `events` heads its table with its condition, what it
listens for, whether it is active or paused, and a change waiting for its
machine, then a row an alarm, newest first: N, STARTED, LEVEL, STATE
(`raised`, `back to normal`, `off ...`, `off by itself ...`), TIMES, PEAK,
MESSAGE. Anyone a share of it reaches reads its alarms (`-c` the
collaboration it reaches them in); only you turn them off. `machines
alarms` lists a machine's alarms standing and those of the last week, each
with the event that raised it.

## Asks

When a member asks for something of yours (a locked file under a shared
folder, for example), it waits for your answer.

```sh
cohort asks [-c <collaboration>]                 # every open collaboration unless -c
cohort approve <id> [-c <collaboration>] [--template NAME | -l a-b] [-f 1h] [-n TEXT]
cohort approve <id> --path <path here> [--template NAME | -l a-b]   # an ask that names a path
cohort approve <id> --window <window>            # an ask for a window, by what it is
cohort deny <id> [-n TEXT]
cohort forward <id>                              # an ask your agent proposed, sent on in your name
```

`asks` shows each ask's id, collaboration, who asks, whether it is to you
or to the whole collaboration, what it wants (to view, to keep, its facts,
a window, a path), what it is about, how long ago, and the reason, then the
commands that answer. `approve` finds the ask in your open collaborations
when no collaboration is given.

An ask where the member typed a path (WANTS reads `a path`) is answered
with `--path`: the path on this machine that answers it. It is shared as
you say (a file under `--template`, its kind's default unless said, or
only `--lines`; a folder as names only, to widen later with `cohort
reach`), and the ask is approved with it. An ask for a window by what it is
is answered with `--window`: its id or words only its app name and title
contain, as `cohort windows` lists it.

How long a yes lasts is yours to say with `--for`, an hour unless said; the
facts about a file are given once. `-n` is a note the asker reads.
`approve` shows who gets what and for how long, and asks first. Nothing
answers an ask on its own.

## Asking for something

```sh
cohort ask <holder> [<artifact or path>] [--reason TEXT] [--kind file|window|device]
           [--op view|download|metadata] [-c <collaboration>]
cohort asks --mine [-c <collaboration>]          # the asks you made, and where each stands
```

`ask` asks a member of the collaboration (by username, name or id) for a
file of theirs: an artifact id (`a-...`, or `a-.../<file>` for a file in a
shared folder, as `collab show` and a folder's listing name them), or a
path on their machine for them to find. With no artifact at all,
`--reason` says what the file is and the holder chooses it. The holder
decides, and sets the mask it is served under. `--reason` is otherwise
optional, a word for the holder.

`--kind` names the kind of artifact asked for, `file` when left out: a
`window` of theirs by its id, or by what it is in `--reason`; `device`
access, which names nothing and carries this machine's SSH public key.
`--op` says what is asked of a file, `view` when left out: `download` asks
to keep it, not only to view it, a download grant of its own, for an
artifact id only; `metadata` asks for the facts about an entry, given once.

An ask for what you already hold is answered by that share at once. `asks
--mine` shows each ask's id, collaboration, whom it is to, what it wants,
its state (pending, approved, denied, revoked, ended), when, and the
holder's note.

## Reading, talking and waiting

```sh
cohort read <artifact> [<path>] [--out FILE] [--timeout 600]
cohort say <text>
cohort messages [--since 2026-10-04T09:30:00Z]
cohort comment <artifact> [--lines a-b] <text>
cohort comments <artifact> [--lines a-b]         # every thread on it, by id and place
cohort thread <t-id>                             # one thread, everything said in it
cohort reply <t-id> <text>
cohort message edit <m-id> <text>                # yours, or your agent's
cohort message delete <m-id>                     # yours, or your agent's; asks first
cohort ping <artifact | t-id> <command>
cohort pings [-c <collaboration>]                # pings on what you hold, and pings you sent
cohort pings copied <m-id>                       # holder: you took the command
cohort pings dismissed <m-id>                    # holder: you will not use it
cohort wait [--for asks|messages|grants|any] [--timeout SECONDS]
```

Each acts in the collaboration in use, or `-c <collaboration>`.

`read` prints a file shared with you to stdout: the file as its holder's
mask lets it out, never more. `--out` keeps it in a file (readable by you
only), and that needs a download grant, as Download does in the app:
viewing a file does not include keeping it; ask with
`cohort ask <holder> <artifact> --op download`. It waits for the holder's
machine to serve it, up to `--timeout` seconds (ten minutes unless said),
and ends by itself once that machine is gone. A folder named alone is
listed instead: each entry's path, kind, size and whether it is served,
served in part or locked; a locked one is asked for with `cohort ask`. A
refusal (no grant, the holder's machine away, a PDF served as pages, which
is viewed in Cohort only) is said and exits 1.

Everything said is in a thread, and every thread and message has an id:
`t-` or `m-` and ten hex digits. `say` writes in the collaboration's
conversation; `messages` lists it oldest first. `comment` writes on an
artifact, read by its holder and everyone it is shared with: on lines it
opens a thread of its own for that point; on a file under it
(`a-.../<file>`) or on the artifact as a whole it writes in that place's
one thread.

`comments` lists the threads on an artifact, one file of it as
`a-.../<file>`, `--lines` those on exactly those lines.
`== t-<id>  <file>:<from>-<to>  (n comments)` heads each thread, and under
it each message is a block, `-- m-<id>  who  when` (an agent marked
`(agent)`, a ping marked `command`) then its words indented, oldest first.
`outdated` after a thread's heading says its lines were chosen on another
version of the file than its holder's machine has now, so they may not be
the lines meant; after a message's, that it was said on another version.
`thread` prints one thread the same way, wherever it is. `reply` answers in
a thread by its id, so it lands where the thread is. `message edit` and
`message delete` change or take back a message or a comment of yours, or
of your agent's, by its id; nobody else's.

`ping` offers a command on an artifact or in a thread: nothing runs it;
its holder copies it or dismisses it, and `pings` shows which.

`wait` blocks on the hub's event stream until something lands for you,
then prints it as one JSON line and exits 0: `asks` an ask for you to
answer or an answer to one of yours, `messages` a message from someone
else or an answer to your ping, `grants` a grant given to you or by you,
or one ending, `any` the next nudge of any kind. On `--timeout` it exits 1.
This is the loop a program waits in:

```sh
cohort wait --for messages --timeout 600 && cohort messages --json
```

## Agents

An agent is a program of yours, and you are its keeper. It is in no
collaboration. From the moment you make it, it sees the names of
everything you have (your collaborations, your items in them and what is
shared with you there) and reads only what you give it access to: one
artifact you hold or that is shared with you, or a whole collaboration you
are in, for as long as you say. What it needs and does not have it asks
you for. Everyone else reads what it does (its comments, messages, pings,
reads and asks) as yours; only you see which agent did it. It holds and
shares nothing of its own, never hosts a collaboration, and never makes
agents. See [Agents](/docs/agents/).

Made from the command, it runs elsewhere: its program (Claude Code, Codex,
a script) runs on any machine and reaches Cohort through the `cohort`
command there, signed in with the agent's own token.

```sh
cohort agents                                # the agents you keep: name, program, state, id
cohort agents templates                      # Cohort's ready setups: id, name, what it is for
cohort agents new --name reviewer-1 --program Codex [--role reviewer] [--task TEXT]
                  [--template code-reviewer] [--instructions TEXT]
                  [--can read,ask,comment,say,conversation] [--description TEXT]
cohort agents give <agent> <artifact> [-f 1d]        # one artifact you hold or that is shared with you
cohort agents give <agent> -c "Payment timeouts"     # all of a collaboration you are in
cohort agents access <agent>                 # what it has access to, in force and ended
cohort agents revoke <agent> <ag-id>         # end one access
cohort agents asks [<agent>]                 # what your agents ask you for
cohort agents approve <agent> <aa-id> [-f 1d] [--artifact <a-...>]
cohort agents decline <agent> <aa-id>        # say no to one
cohort agents always <agent> --source <c-id> [--source ...] [-f 1d] [--everything]
cohort agents token <agent>                  # a new token; every one before it ends
cohort agents edit <agent> [--name ...] [--program ...] [--description ...] [--instructions ...]
                   [--role ...] [--task ...] [--allow ping] [--deny say]   # an empty role or task clears it
cohort agents consents <agent> --forward on|off [--confirm on|off]
cohort agents questions [<agent>]            # what your agents ask you to choose, options numbered
cohort agents answer <q-id> --pick 2 | --text WORDS | --skip
cohort agents confirm <agent> [<artifact>...] [--undo]   # none named: what is confirmed
cohort agents held [<agent>]                 # what your agents wrote that waits on your review
cohort agents allow <h-id> [--words WORDS]   # let it go out, as it is or in your words
cohort agents deny <h-id>                    # keep it in; the agent is told
cohort agents end <agent>                    # asks first
```

Access lasts a day unless `-f` says (`15m`, `1h`, `1d`, `1w` or
`until-unshared`). Giving it access answers what it asked for of the same.
What you have, it does not ask anyone else for: it asks you, `agents asks`
lists what waits, `agents approve` says yes (for an ask by what it is,
`--artifact` names the artifact of yours that is it) and `agents decline`
says no. `agents always` is your standing yes: its ask for a file or folder
of yours from the sources named is granted at once, for `-f`, under each
kind's Safe default, or with `--everything` nothing hidden. With no
`--source` it is taken back, and every ask waits for you.

An agent's ask of anyone but you waits on you first: `cohort asks` lists
it, `cohort forward` sends it on to whom it names, in your name, and
`cohort deny` declines it. `agents consents --forward on` sends its asks on
at once; it is off for a new agent.

Your own artifact is read under Safe default unless you set another mask
for the agent (`cohort mask set ... --for <agent>`, or the app's Mask
panel). Access to an artifact shared with you lasts no longer than your
share: when it ends, so does the access, and a later share needs new
access. Access to a collaboration ends when you leave it or it is
archived. `agents access` says why each one ended.

An agent not sure what you meant asks you to choose: `agents questions`
lists what waits on you, each option numbered from 1, and `agents answer`
picks, answers in your words or sets it aside. `--confirm on` makes it wait
on you before its first use of each artifact: the hub asks you which one
it should use, and a read goes on once you say. `agents confirm` says
beforehand which artifacts you mean, so their first use is not held;
`--undo` takes one back.

In a shared collaboration, what an agent writes for others (a comment, a
command, a reply, a collaboration message, an edit, a watch's reason) is
read by the hub first, never what a person writes. Where it names one of
your machines, an account you connected, your address, a path, an IP
address or a secret, it is held for you: `agents held` shows it with what
it names marked `[like this]`, `allow` lets it go out (with `--words`, in
your words, marked as yours), and `deny` keeps it in. An ask whose reason
names one waits on you even with `--forward on`. The hub finds these
details as written, never one spelled to get past it. You also edit and
delete any message of your agent's with `cohort message edit` and
`delete`, your edit marked as yours.

A template gives a new agent its role, task, instructions and program;
each flag given overrides its part. Its instructions are what makes it
that expert; you read and edit them in the agent's Configuration.

What an agent may do is your choice, one capability each: read (what it
has access to), ask (members for files), comment (on files), ping (offer
commands), say (in a collaboration's conversation) and conversation (read
a collaboration's conversation). A new agent may do everything but ping;
`--can` names all it may do, and `edit --allow` and `--deny` change it.
The hub refuses the rest, whatever the agent is told.

An agent is named by its id (`g-...`) or by a name only one of yours has.
`new` and `token` print the token once, then the line its program runs on
the agent's machine:

```sh
cohort login --token coh_...
```

`end` lists what stops (its tokens, its access, its asks) and asks first.
These are a person's commands: the hub refuses an agent, in its own words.

### An agent outside Cohort

Any program that speaks MCP (Claude Code, Claude Desktop, Cursor, your
own) uses Cohort's tools through the `cohort` command on its machine,
signed in as the agent: the same tools, masks and record as an agent run
by Cohort. After `cohort login --token coh_...`, add Cohort as an MCP
server that runs a command:

```sh
cohort mcp
```

A program that adds an MCP server by its address needs no `cohort` command
at all: see [Agents over MCP](/docs/agents/mcp/).

It serves every collaboration the agent reaches. Each tool works in the
collaboration it names (`collaboration`), else the one its artifact or
thread is in, else the agent's only one, and asks which where several
could be meant.

Its tools: `collaborations` and `artifacts` (everything of its keeper's it
sees, what it may read apart from what it may not); `sources`, `browse` and
`find` (its keeper's sources, as far as they let it look); `describe` and
`query` (every shared file, folder, log and traffic asked a question, as
its mask lets it out: a range, a level, a pattern, a filter, counts, kinds
of line, a wait for what comes); `watch` and `unwatch` (a live log or
traffic kept an eye on); `wakes` (what woke it while it was not working: a
watch that matched, an answer it stopped waiting for); `ask` (what it may
not read yet, of its keeper, or through them of someone else); `choose`
(its keeper asked to choose); and the conversation's tools (`comments`,
`thread`, `comment`, `reply`, `ping`, `say`, `messages`, `edit`,
`delete`), each behind what its keeper lets it do. A read of what it may
not read yet asks its keeper, and goes on once they say yes.

## Asking a question

```sh
cohort query <artifact> [<path>] [--level error --level warning] [--match PATTERN [--match-case]]
             [--exclude PATTERN] [--filter "tcp.port == 443"] [--since 10m] [--until ...]
             [--from N --to N] [--tail N] [--view lines|log|packets|records]
             [--count | --group template|<field> [--top N] | --histogram 1m | --distinct <field>]
             [--limit N] [--chars N] [--newest] [--follow SECONDS [--until-match]] [--after N] [--json]
cohort describe <artifact> [<path>]
```

A live log or traffic shared with you is answered by the hub over what it
relays, reaching back through its holder's machine for older lines; a file
by its holder's machine, over what its mask lets out; a folder across its
text files. Only the answer travels, and it says what more there is:
`--after` with the number it names reads on. `--since` and `--until` take
`10m`, `2h`, `1d` back, or a time written out. `describe` says what an
artifact is and what can be asked of it. An agent's `query` tool takes the
same question, so the answer is the same.
