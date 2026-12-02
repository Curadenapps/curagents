# Webex courier and manual PC runs

Moved out of `RUNTIME.md` on 2 Dec 2026, so the cloud runs, which never touch Webex,
don't read it. Everything in `RUNTIME.md` still applies (the switch, rules for every
run, reading Notion, the run log).

## Scheduled task prompts (PC)

Set these up once in the Claude desktop app as scheduled tasks on the `curagents`
folder. Each run starts a fresh session, so nothing piles up. The prompts only
point here: what a run does lives in this file and the agent specs on `main`, so a
change merged here reaches the next run without touching the scheduled task.

**Paste-once prompt** (replace `{name}` with the run's name below and `{account}`
with `Curaden` or `Personal`, the account whose desktop app holds the task):

> Account: {account}. In my curagents folder run `git fetch origin main`. If the
> checkout is on `main` and clean, `git pull --ff-only`; otherwise don't merge
> anything and read every file from `origin/main` (`git show origin/main:<path>`).
> Check the switch as `RUNTIME.md` describes, then do the "{name}" run exactly as
> `RUNTIME.md` describes under "PC runs". Live: don't ask me first.

The task files are shared on disk, so give each account's task its own name, e.g.
"Boom Boom Derek (Curaden)", and put that name in the registry row's **Started by**.
Cloud Routine prompts take the same `Account:` first line.

| Scheduled task | When (Zurich) | `{name}` |
|----------------|---------------|----------|
| Webex courier (Personal) | Weekdays 08:02, 09:02, 12:02, 17:02 (cron `2 8,9,12,17 * * 1-5`) | Webex courier |
| Boom Boom Derek (Personal) | Weekdays 08:45 | Backup poster: posts today's Queued Boom Boom row (steps 1–2 of the courier run below for that one row), runs the full agent only if the cloud Routine left no run-log row today. Kept on purpose (2 Dec 2026): only this account can post to Webex |

Roadmap watch, the roadmap pack, Feedback QA report, the team update and the Boom Boom
thinking run as cloud Routines on Curaden (`docs/curaden-routines.md`).


## PC runs

Every PC run reads `RUNTIME.md` and `dream.md` §2–3 first and ends with one row in
the Agent run log. Runs never edit specs or push.

### Webex courier

The one scheduled PC task (Personal desktop app, built-in browser). Sean switches
between sessions and accounts, so more than one copy can fire for the same slot
(25 Nov). That's fine: the first claims the slot and the others stop. In order:

0. **Claim the slot** (before opening Webex). The slot is the scheduled time this
   run belongs to (08:02, 09:02, 12:02 or 17:02 Zurich; a late start still belongs to
   the slot before it). Read the Agent run log for a `webex-courier` row with Run
   `webex-courier {YYYY-MM-DD} {slot}`. If one exists, stop at once: no Webex, no
   browser tab, no row. Otherwise write that row now (Where `PC`, Account `Personal`,
   Outcome `partial`, Summary "running"), then read again. If another row for the same
   slot was created before yours, set yours to Outcome `no-op`, Summary "second
   firing, stopped", and stop. The row you keep is the one you update in step 4.
1. **Sign-in.** Open Webex in the built-in browser (`skills/webex-web/SKILL.md`) and
   check the sign-in. Never type credentials or click sign-in, cookie or consent
   buttons. Signed out: try Claude in Chrome (the skill's fallback). Neither works:
   tell Sean once (`PushNotification`: "Webex signed out in Claude's built-in
   browser. Open Claude desktop, Ctrl+Shift+B, sign in to web.webex.com.") unless a
   run-log row from the last 4 hours already says "Webex signed out"; log `partial`
   with "Webex signed out" and stop. Nothing is lost: the outbox waits.
2. **Outbox.** Read the Webex outbox (`collection://f73b099a-ad3e-45ed-bb7e-31da773ab08d`) in view mode on
   `view://4157e8aa-bbb4-813c-a25e-000c3f1f159d` ("Reading Notion"). For every row with
   Status `Queued`, or `Held` with **Approved** ticked, whose **Post after** has passed:
   - **Expires** passed → Status `Dropped`, Courier note "expired".
   - A `Held` row that was never Approved and whose **Expires** has passed → Status
     `Dropped`, Courier note "expired, never approved" (W48 roadmap pack sat Held
     past its expiry, 30 Nov).
   - Otherwise post it with `scripts/webex-post.js` exactly as the skill's Recipe 1
     says: the row's **Space** (IDs in the skill), **Mentions**, **Marker**, the message
     from the row's page body (the **Message** property is only a preview). With an
     **Attachment**, download it (Notion file URL) and attach it first (Recipe 2).
     Verify with `webex-read.js` (`markerCount: 1`). The Marker must appear word for
     word (same case) in the message; an agent writing a row copies it from the
     message's first line. If it doesn't, use the message's first line as the marker
     and say so in the Courier note.
   - Posted → Status `Posted`, **Posted at** now. Failed after the skill's retries →
     Status stays `Queued`, Courier note with the reason (3 failed runs → `Failed`).
   - Boom Boom rows: before posting, check the space for replies since the row was
     written that answer an item; if one does, set the row to `Held`, Courier note
     "team replied since; say boom boom to refresh", and tell Sean once.
   - After a Boom Boom post, add "posted {HH:MM} in {space}" to the ping history on
     Derek's page. Never post from old local `.boom-boom-derek/outbox/` files.
3. **Webex Sweep.** Run `agents/webex-sweep.md` as its spec says (window from its last
   run-log row; Inbox log rows, triage tasks in BOB App › Webex inbox, Asana
   comments, its "New in Jira" note in the common chat). A space it can't read →
   `partial` with the space name.
4. **Run log.** Update the slot row from step 0: Agent `webex-courier` (or `other`), Where `PC`, Account
   `Personal`, Outcome `posted` (anything went out) / `ok` / `partial` / `failed`,
   Summary "{n} posted, {m} held/expired; sweep: {sweep summary}". Webex Sweep keeps
   its own `webex-sweep` row.

### Manual PC runs

"post it" (posts a Held team-update or meeting-recap row now, same as the courier), "send QA report",
"roadmap watch", "boom boom" and "meeting notes" work from any session on the PC; the
Webex part follows the courier's steps 1–2. Start with the paste-once prompt's fetch
step, read the agent's spec, and end like every PC run (run-log row, no spec edits).
