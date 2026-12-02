# Runtime

Where each agent runs, what starts it, and how runs are checked. Agreed with Sean on
16 Oct 2026.

## The model

| Layer | Lives in | Owned by |
|-------|----------|----------|
| **What** an agent does (specs, skills, scripts) | This repo, `main` | The cloud maintenance session: every change goes through a PR |
| **When** it runs (schedules, triggers) | Claude on Sean's PC (desktop app scheduled tasks) for browser work; Claude Routines in the cloud for connector-only work | Sean sets each one up once |
| **Who** runs it (which Claude account) | The **Agent registry** in Notion (below, "The switch") | Sean flips one field |
| **The run** | A fresh session that reads the specs from `origin/main` and follows them | Automatic |
| **Checking and fixing** | The Agent run log in Notion, read by the run-log check every weekday (`agents/orchestrator.md` §6a) | The run-log check: it fixes specs by PR; the next run picks the fix up |

Why the split (11 Nov): Webex and Outlook have no connector we may use, and IT blocks
browser automation (built-in browser, Claude in Chrome, Remote Control) on the Curaden
account. So **Curaden runs everything that only needs connectors** (Notion, Asana, Jira,
Confluence, GitHub, Drive) as cloud Routines, and **one task on the Personal desktop
app, the Webex courier, does all the Webex work**: it posts what the cloud agents left
in the Notion **Webex outbox** and reads the watched spaces (Webex Sweep). The PC
side stays as small as possible, so losing it costs one task, not the system.

## Accounts and the switch

Sean has two Claude accounts on the same PC (agreed 23 Oct 2026):

| Account | Job | Future |
|---------|-----|--------|
| **Curaden** | Runs every automation that only needs connectors, as cloud Routines | Stays. Everything durable lives here |
| **Personal** | The Webex courier (the one PC task) and anything else that needs a browser (manual "post it", "meeting notes", Outlook web later); building specs and PRs | Kept while IT blocks browser automation on Curaden. Nothing may live only here: its work lands in this repo or Notion |

Both desktop apps read the same task files in `~/.claude/scheduled-tasks/`, but each
app keeps its own schedule and on/off state, and each account has its own cloud
Routines. So a task registered on both accounts would run twice. The switch stops that.

**Agent registry** `49feb8b53b6c41838cf4cb916fcbb205`
(data source `collection://ca4bcf81-b541-49e6-9da5-1fc8bfd38418`), in the
**Agent control room** next to the Agent run log and the Webex outbox ("Where the agent
tables live" below). One row per agent run, with **Account**
(`Curaden`, `Personal`, `Paused`, `On request`), Where, Started by, Schedule, Spec,
Run log name, and **Last run** (rolled up from the run log). It is the full list of
what runs where; the table below is the background.

**The switch.** Every scheduled run starts by checking its registry row:

1. Its prompt names the account it runs on (`Account: Curaden`, `Account: Personal`,
   or `Account: Fabian` for a Routine on Fabian Jöhl's Claude account, see the
   paste-once prompt in `docs/webex-courier.md`). A prompt that names no account is from
   before 23 Oct: skip the check, run as before, and log Account `unknown`. The run-log
   check (`agents/orchestrator.md` §6a) lists those rows so Sean can update the old task.
2. Find the row whose **Started by** names this task or Routine (read the registry in
   view mode, "Reading Notion" below; never SQL). If **Account** is
   `Paused`, or names another account, write a run-log row with Outcome `no-op` and
   Summary `switch: assigned to {Account}`, and stop.
3. If the registry can't be read, write a `failed` row with the reason and stop.
   Running blind could double a run.

Moving an agent to the other account: set up its scheduled task or Routine there with
the account-aware prompt, then change **Account** on its row. The next run on each
side follows the row. Neither account's copy has to be deleted. Runs Sean starts by
asking ("boom boom", "post it") skip the switch and run wherever he asks.

## Migration to Curaden

Done (Nov 2026). The history, runbook and prompts are in `docs/archive/`.

## Where each agent runs

| Agent | Where | Started by | Notes |
|-------|-------|------------|-------|
| `boom-boom-derek` | Cloud + courier | Claude Routine "Boom Boom Derek (Curaden)" (weekdays 08:20 Zurich); "boom boom" any time | Refreshes Derek's page from Notion, Asana, Jira, Confluence, the WBS and the Webex messages Webex Sweep captured; writes the ping to the Webex outbox (common chat by default). The courier posts it at 09:02. Backup, kept on purpose (Sean, 2 Dec 2026: only the Personal account can post to Webex): the Personal PC task "Boom Boom Derek" (weekdays 08:45) posts today's Queued row at once (built-in browser, Claude in Chrome when signed out) and runs the full agent only if the Routine left no run-log row that day. No double post: it posts only a row that is still Queued and the Marker check (`markerCount`) stops a second copy; the courier then finds the row Posted and skips it |
| `announcements` (post) | Courier | Sean ticks **Approved** on the Held outbox row (or says "post it") | The courier posts it on its next run |
| `announcements` (draft) | Cloud | Claude Routine "Team update draft" (Thu 14:00 Zurich) | Writes the Notion draft and a Held outbox row |
| `feedback-qa` (report) | Cloud + courier | Claude Routine "Feedback QA report (Curaden)" (Fri 10:10 Zurich); "send QA report" any time | Builds the PDF in the cloud and puts the post with the PDF attached in the outbox; the courier posts it to the QA space |
| `meeting-notes` | **PC** | "meeting notes" | Reads Webex meeting summaries and transcripts |
| `app-support` | Cloud | Claude Routine "App Support (Curaden)" (`trig_01NzNgUy17FxJiHFc8otT4oS`), hourly 07:50–19:50 Zurich, Fridays only (Sean's cover day; never on Fabian's days, since 26 Nov 2026); Claude Routine "App Support (Fabian)" on Fabian's account, hourly Mon–Thu, every request; desktop task "App Support invites (Fabian)" on Fabian's PC, 09:10/13:10/16:10 Mon–Thu (setup in `docs/app-support-quickstart.md`) (cron in UTC, so an hour later in summer time); "app support" any time | Asana + Notion connectors. Answers on its own; what it can't answer goes to each owner's "App Support: needs you" task in Asana. Most runs are `no-op` (nothing new). Spec "Scheduled run" |
| `truth-catcher` | Cloud | Claude Routine "Truth Catcher scan" (`trig_01BxmV4KaG4CPbZMU4GmMHa7`), weekdays 07:58 + 13:58 Zurich | Asana, Notion, GitHub connectors |
| `roadmap-watch` (the Monday roadmap run) | Cloud + courier | Claude Routine "Roadmap watch (Curaden)" (Mon 07:40 Zurich); "roadmap watch" / "roadmap pack" any time | Since 2 Dec 2026 one run: step 0 Jira → roadmap sync (the only automation that writes roadmap rows from Jira), the drift report page, the pack (`skills/roadmap-pack`: picture and PDF on Roadmap Reports and Goals & Objectives), and two outbox rows for the common chat (Curaden / Phinamic, never App Team): the summary Queued, the pack Held until Sean ticks Approved. The old Routines "Roadmap pack (Curaden)" (Mon 08:40) and "Bob roadmap jira sync" (`trig_01EREg8Ra4divTV2Jomidy9g`, Thu 07:30) log `no-op` and stop until they're deleted |
| Growth pulse, Rollout watch | Cloud | Claude Routines "Growth pulse (Curaden)" (Mon 09:10) and "Rollout watch (Curaden)" (Mon 09:40), **not created yet** (prompts in `docs/curaden-routines.md`; registry rows "On request" until then) | growth and market-rollout, drafts in Notion only |
| Webex courier | **PC (Personal)** | Desktop app scheduled task "Webex courier (Personal)", weekdays 08:02, 09:02, 12:02, 17:02 Zurich | Sign-in check, outbox, Webex Sweep (`docs/webex-courier.md`). The other scheduled Personal PC task is the Boom Boom backup (row above) |
| `webex-sweep` | **PC (courier)** | Inside the Personal task "Webex courier (Personal)" (weekdays 08:02, 09:02, 12:02, 17:02); "check webex" any time | Reads the watched spaces and new meetings (summary, action items, transcript); Inbox log rows (the check-up log), triage tasks in BOB App › Webex inbox, Asana comments, a "New in Jira" note in the common chat |
| `bob-admin` CLI (BOB Admin) | **PC** | "bob admin …", "pending registrations", "create super user …" (`skills/bob-admin`) | Runs on the signed-in user's own session in `%USERPROFILE%\.bob-admin` (Sean or Fabian, each their own login). Not for cloud Routines: they have no sign-in. Writes only after a yes per action; prod writes locked by default |
| `bob-support` CLI (App Support ↔ Admin Console) | **PC** | "bob-support", "support inbox", "check <task>" (`skills/bob-support`); Windows scheduled task "bob-support sweep (Fabian)", hourly 07:30–19:30 Mon–Thu (`bob-support schedule install`) | Ships with bob-admin; uses Fabian's bob-admin prod sign-in and his `ASANA_TOKEN`. The sweep is read-only in the Admin Console, writes internal Asana notes only when they change, and closes Awaiting Feedback tickets whose requester signed in since asking; with `NOTION_API_KEY` it checks registry row "Support sweep (Fabian)" and writes a run-log row (Agent `app-support`, Where PC), without the key it runs and logs to `%USERPROFILE%\.bob-admin\support-sweep.log` only. Admin Console changes only through `bob-support do`, on Fabian's yes, prod unlocked in his own shell |
| Practice approvals (`skills/bob-admin`) | **PC (Fabian and Sean)** | Desktop task "Practice approvals (Fabian)" on Fabian's PC and "Practice approvals (Sean)" on Sean's PC (27 Nov, so approvals don't hang on one PC while both are away), each weekdays 08:50, 12:50, 16:50 (setup: `docs/app-support-quickstart.md` "Setup details" section 4); "practice approvals" any time | `bob-admin practices auto-approve` on prod (the standing yes, Sean 26 Nov; unlocked only by `BOB_ADMIN_AUTO_APPROVE=1`, which each PC's owner sets himself), exceptions as subtasks on his "needs you" task, duplicate sign-ups as tasks on the App Tasks board that App Support answers. Asana connector + Notion API key. Run log Agent `practice-approvals` |
| `orchestrator` (daily) | Cloud, any instance | Claude Routine "Orchestrator daily (Fabian)", weekdays 07:45 Zurich (setup `docs/app-support-quickstart.md` section 5); "board moves" in any session | Asana section moves by its rules M1–M3 (`skills/asana-writes`) and the ticked "moves to decide" subtasks; the standing task "Orchestrator: board moves to decide" (Fabian, Sean from Jan). First run of the day works, later ones stop (`agents/orchestrator.md` §8) |
| `orchestrator` (run-log check) | Cloud | Claude Routine "Agent run log check (Curaden)", weekdays 10:15 Zurich | Missed, failed and double runs, the Inbox check, fix PRs; writes its own run-log row (`agents/orchestrator.md` §6a) |
| `bob-qa` CLI (BOB web app QA) | **PC** | "QA the BOB app", "bob-qa", "run the QA scenario" (`skills/bob-qa`) | Ships with bob-admin; its own coach sign-in in `%USERPROFILE%\.bob-admin\qa-session-<env>.json`. Writes (test patients, scores) on test only, after a yes per run; QA-TEST data cleaned up at the end of each run |
| Everything else | Wherever Sean asks | Trigger phrases in each spec | |

## Rules for every run

0. **Scheduled runs check the switch first** (above). A run that isn't its account's
   turn logs `no-op` and stops before reading anything else.
1. **Fresh session, latest specs.** Start with `git fetch origin main`. If the
   checkout is on `main` and clean, `git pull --ff-only`; otherwise read the files
   from `origin/main` (`git show origin/main:<path>`). Never merge or rebase. On the
   PC the SessionStart hook (`scripts/sync-checkout.sh`) usually has done this
   already, for every session on either account; the steps above are the fallback.
2. **Runs never edit agent specs, skills or scripts.** If a spec is wrong or a step
   fails, say so in the run log's Error column. Fixes go through a PR from the
   maintenance session, so there is only ever one version.
3. **Always write one run-log row, even on failure** (below). A run with no row
   counts as missed.
4. **Never type credentials.** A sign-in prompt is a failed run with the reason
   logged.
5. **Read Notion databases in view mode only** (below). Never SQL or rows mode.
6. **Cheap gate first** (2 Dec 2026). A run that fires more than once a day (App
   Support, Truth Catcher, the courier) checks the switch and "anything new since my
   last run-log row?" before it reads `dream.md` or the rest of its spec. Nothing new:
   one `no-op` row and stop. Most hourly runs end here, so this is where the tokens go.
   App Support's gate is the first section of its spec: read only that section
   (`git show origin/main:agents/app-support.md | sed -n '/^## Scheduled runs: gate first/,/^## Purpose/p'`)
   and open the full spec only when the gate finds work.

## Where the agent tables live

The **Agent registry**, **Agent run log** and **Webex outbox** sit together on the
Notion page **⚙️ Agent control room** `4157e8aabbb48194bb25e351664b6462` (App Hub ›
Agents & Other Projects), moved there on 11 Nov 2026. Before that they sat directly on
Agents & Other Projects; the registry and run log earlier still under Goals & Objectives.

- Every run, on either account (Curaden, Personal, and Fabian's App Support), finds
  them **by their IDs**: the `collection://` and `view://` IDs in this file. Moving a
  database in Notion keeps all of them, so the move changed nothing for any run.
- Never find them by page path or by searching their title, and never create a new
  registry, run log or outbox because one "isn't where it used to be". If an ID stops
  resolving, log `failed` with that ID in the Error column and stop.
- Don't rename, duplicate, delete or move them again without a PR to this section.

The **🚩 Inbox** (`collection://35a7e8aa-bbb4-8126-9b9b-000b4b0a44db`) lives elsewhere
in the workspace but shows on the control room page as the linked view "Inbox: open"
(13 Nov): only rows still open (Status `new`); handled rows show in the Inbox's
"✅ Handled: last 30 days" tab. It is the check-up log: one row per item the agents captured or
flagged (Webex Sweep's log, feedback for feedback-qa, and Source `agent` rows for what
needs Sean; `agents/orchestrator.md` §5). Same rules: found by ID, never recreated.

## Reading Notion (view mode only)

Fabian's App Support runs are the exception: his Notion login is a guest here, so they
use the REST API with the integration "App Support (Fabian)" (read and insert only),
as `docs/app-support-quickstart.md` "Notion through the API" describes.

Notion's SQL and rows-mode queries share one small hourly allowance across the whole
workspace (no Notion Business, Sean 11 Nov). App Support runs every hour, the courier
four times a day, and Sean's own sessions spend from the same allowance. It was used
up by mid-morning on 11 Nov; from then on, a run that reads that way can't even read
its registry row and has to log `failed`. View mode and page fetches don't count
against it (checked 11 Nov: view mode still worked with the allowance used up).

- **Read a database** with `notion-query-data-sources` in **view mode** on the view
  below, paging with `next_cursor` (`page_size` 100). Filter and sort the rows
  yourself. Never SQL mode, never rows mode, not even as a fallback.
- **Read one page or row** with `notion-fetch`.
- **Writing is fine**: creating and updating pages doesn't use the allowance.
- A database not in the table: fetch the database, pick a view with no filter, and
  use view mode on it. If it only has filtered views, say so in the run log's Error
  column so the maintenance session adds an "Agents: … (don't filter)" view.
- The "Agents: … (don't filter)" views are for the agents. Nobody adds filters or
  hides rows there; to look at a slice, use another view.

| Database | View for agents (view mode) |
|----------|-----------------------------|
| Agent registry | `view://4157e8aa-bbb4-8151-9c1a-000c4e4613fc` "Agents: all rows (don't filter)" |
| Agent run log | `view://4027e8aa-bbb4-816e-b040-000cbf51881b` "Command center: latest first (don't filter)"; the newest rows come first, so stop paging once you're past the window you need |
| Webex outbox | `view://4157e8aa-bbb4-813c-a25e-000c3f1f159d` "Agents: all rows, newest first (don't filter)" |
| 🚩 Inbox (Tasks & Notes) | `view://4157e8aa-bbb4-815b-b0a6-000cb183ca38` "Agents: all rows, newest first (don't filter)" |
| Product Roadmap | `view://3f47e8aa-bbb4-818c-a54e-000c04b1a71b` "Agents: all rows (don't filter)" |
| Education Hub Markets | `view://4157e8aa-bbb4-81a8-ac7d-000ccdcaaf8a` "Agents: all rows (don't filter)"; over 100 rows, so page with `next_cursor` |

The registry's **Last run** rollup comes back as a `rollupResult://` reference, not a
date, in view mode and in page fetches. For a row's last run, use its **Runs** relation
(empty = never ran) or the run-log view, newest first.

## Agent run log

Notion database **Agent run log** `a4c371ee506c4d0fa5dde1fb11bd2657`
(data source `collection://9b260587-5c0d-4d90-947e-b6e10ba159df`), in the
**Agent control room**. One row per run, written as the run's last step:

| Column | Value |
|--------|-------|
| Run | `{agent} {YYYY-MM-DD HH:mm}` (Zurich time) |
| Agent | The agent's name (`other` if not listed) |
| When | Date and time of the run |
| Where | `PC` or `Cloud` |
| Account | `Curaden` or `Personal`, from the prompt; `unknown` if the prompt names none |
| Registry | The agent's row in the Agent registry (this fills its **Last run**) |
| Outcome | `posted` (something went out), `ok` (work done, nothing to post), `no-op` (nothing to do), `partial`, `failed` |
| Summary | One or two lines: what it did, with ids |
| Error | The exact error or blocker, or empty |
| Spec commit | `git rev-parse --short origin/main` at the start of the run |
| Link | The page, post or PR the run produced |
| Reviewed | Left empty; the run-log check (`agents/orchestrator.md` §6a) ticks it |

## Monitoring

The weekday run-log check (Claude Routine "Agent run log check (Curaden)", 10:15)
lives in `agents/orchestrator.md` §6a since 2 Dec 2026. It writes its own run-log row.

## Scheduled task prompts (PC) and PC runs

The paste-once prompt for PC tasks, the **Webex courier** run (steps 0–4) and the
manual PC runs ("post it", "send QA report", "boom boom", "meeting notes") are in
`docs/webex-courier.md`. A PC prompt that points at `RUNTIME.md` "PC runs" (the
courier's "do the Webex courier run exactly as `RUNTIME.md` describes", or the Boom
Boom backup's "`RUNTIME.md` ("PC runs" › "Webex courier" and "Manual PC runs")" and
"the courier's step 1 and step 2 from `RUNTIME.md`") means the same sections of
`docs/webex-courier.md`.
