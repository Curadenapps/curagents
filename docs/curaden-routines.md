# Curaden routines: paste-ready prompts

The prompts for setting up the scheduled runs on the **Curaden** Claude account
(`RUNTIME.md` → "Migration to Curaden"). Every prompt only points at this repo, so
a change merged to `main` reaches the next run without editing the Routine or task.

After each one is set up: change **Account** to `Curaden` on its row in the Agent
registry (Notion), put the exact name below in **Started by**, check that its next
run writes a run-log row, then delete the Personal copy (Routines) or switch it off
(PC tasks).

## Cloud Routines

Create each as a Claude Routine from a session on the Curaden account:

- **Repository:** `Curadenapps/curagents`
- **Connectors:** Notion, Asana, Atlassian, GitHub. No Google Drive: the WBS is in
  Notion and doesn't change (Sean, 11 Nov)
- **Fires:** a fresh session each time
- **Time zone:** Europe/Zurich

Every prompt starts with the same three lines:

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names this Routine; if its Account
> isn't Curaden, log `no-op` and stop.

### Truth Catcher scan (Curaden)

Schedule: weekdays 07:58 and 13:58.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Truth Catcher scan (Curaden)";
> if its Account isn't Curaden, log `no-op` and stop.
> Then run Truth Catcher live exactly as `agents/truth-catcher.md` "Routine run"
> describes, with its "Agreed rules", "App Tasks board" and "Comment format". The
> spec is the source of truth. Never edit Notion rows; the only task edit is closing an
> obviously done task under "Closing done tasks". Don't commit or push.
> Finish with a 3–5 line summary (comments posted with links, escalations, roadmap
> rows Sean should update, "Closed by Truth Catcher", the App Tasks 📥 New list). Last step, always, also on
> failure: one row in the Agent run log as `RUNTIME.md` "Agent run log" describes
> (Agent `truth-catcher`, Where Cloud).

### Roadmap ← Jira sync (Curaden)

Schedule: Thursdays 07:30.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Roadmap ← Jira sync (Curaden)";
> if its Account isn't Curaden, log `no-op` and stop.
> Then do the sync exactly as `docs/curaden-routines.md` "Jira sync steps"
> describes. Last step, always, also on failure: one row in the Agent run log as
> `RUNTIME.md` describes (Agent `roadmap-jira-sync`, Where Cloud).

### Agent run log check (Curaden)

Schedule: weekdays 10:15.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main`. Check the switch as `RUNTIME.md` describes: find the Agent
> registry row whose Started by names "Agent run log check (Curaden)"; if its
> Account isn't Curaden, log `no-op` and stop.
> Then do the weekday check exactly as `RUNTIME.md` "Monitoring" describes, using
> the Agent registry for what was due. If a spec, skill or script is wrong, fix it
> in a PR on `Curadenapps/curagents` and merge it once it's clean. If it's the PC
> (asleep, desktop app closed, Webex signed out), tell Sean exactly what to fix.
> "Tell Sean" means one row in the Notion 🚩 Inbox with Source `agent`, as
> `RUNTIME.md` "Monitoring" describes (one open row per issue); do the Inbox check
> there too. Tick Reviewed on every row you looked at. Nothing wrong: no message.

### Team update draft (Curaden)

Schedule: Thursdays 14:00.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Team update draft (Curaden)";
> if its Account isn't Curaden, log `no-op` and stop.
> Then draft this week's team update exactly as `agents/announcements.md` describes
> (weekly; monthly on the last Thursday of the month), Steps 1–5 only: write the
> Notion draft under Team Updates and its Held Webex outbox row, and stop. Never post
> to Webex; Sean approves by ticking Approved on the outbox row and the Webex courier
> posts it. Last step, always: one row in the Agent run log (Agent
> `announcements`, Where Cloud, Link = the draft page).

### Boom Boom Derek (Curaden)

Schedule: weekdays 08:20 (the Webex courier posts at 09:02). Connectors: Notion, Asana, Atlassian, GitHub.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Boom Boom Derek (Curaden)"; if its Account
> isn't Curaden, log `no-op` and stop.
> Then run Boom Boom Derek exactly as `agents/boom-boom-derek.md` describes for a
> cloud run: refresh the page from Notion, Asana, Jira, Confluence, the WBS and what
> Webex Sweep captured; if the rules say ping, write it to the Webex outbox (one row,
> Status Queued). Never post to Webex yourself. Live: don't ask first.
> Last step, always, also on failure: one row in the Agent run log as `RUNTIME.md`
> describes (Agent `boom-boom-derek`, Where Cloud, Account Curaden).

### Roadmap watch (Curaden)

Schedule: Mondays 07:40.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Roadmap watch (Curaden)"; if its Account
> isn't Curaden, log `no-op` and stop.
> Then run the weekly report exactly as `agents/roadmap-watch.md` describes. A cloud
> run has no local snapshot from last week: use last Monday's report page under
> Roadmap Reports as the baseline for "Changed" and "Drift". Write the report page and
> its one Webex outbox row (Step 5); nothing else.
> Last step, always, also on failure: one row in the Agent run log as `RUNTIME.md`
> describes (Agent `roadmap-watch`, Where Cloud, Account Curaden).

### Roadmap pack (Curaden)

Schedule: Mondays 08:40 (an hour after Roadmap watch).

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Roadmap pack (Curaden)"; if its Account
> isn't Curaden, log `no-op` and stop.
> Then build and publish this week's pack exactly as `agents/roadmap-pack.md` describes
> (`python3 tools/roadmap-pack/roadmap_pack.py`): the pack page under Roadmap Reports,
> the picture and PDF on Goals & Objectives, and one Webex outbox row as **Held**.
> Never Queued, never post to Webex yourself. Live: don't ask first.
> Last step, always, also on failure: one row in the Agent run log as `RUNTIME.md`
> describes (Agent `other`, Run `roadmap-pack …`, Where Cloud, Account Curaden).

### Feedback QA report (Curaden)

Schedule: Fridays 10:10.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Feedback QA report (Curaden)"; if its Account
> isn't Curaden, log `no-op` and stop.
> Then run the spec's "Scheduled run" in `agents/feedback-qa.md` with
> `skills/feedback-qa/SKILL.md` Procedure 1: report only when the rubric's threshold
> is met; build the PDF (`node scripts/qa-report.mjs pdf …`) and put the post with the
> PDF attached in the Webex outbox. Below the threshold, log `no-op` with what is
> waiting. Never post to Webex yourself.
> Last step, always, also on failure: one row in the Agent run log as `RUNTIME.md`
> describes (Agent `feedback-qa`, Where Cloud, Account Curaden).

### Growth pulse (Curaden)

Schedule: Mondays 09:10. New 25 Nov: create it on the Curaden account when you're
ready; until then "growth pulse" works by hand.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Growth pulse (Curaden)"; if its
> Account isn't Curaden, log `no-op` and stop.
> Then run "growth pulse" as `agents/growth.md` and `skills/growth/references/funnel.md`
> describe (on the first Monday of the month, the monthly "growth review" instead).
> Write only in the BOB Growth area of Notion. Never publish, post, email or send.
> Last step, always, also on failure: one row in the Agent run log as `RUNTIME.md`
> describes (Agent `growth` or `other`, Where Cloud, Account Curaden).

### Rollout watch (Curaden)

Schedule: Mondays 09:40. New 2 Dec (Sean: "get everything to run scheduled"); until it
exists, "rollout watch" works by hand.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "Rollout watch (Curaden)"; if its
> Account isn't Curaden, log `no-op` and stop.
> Then run "rollout watch" as `agents/market-rollout.md` and
> `skills/market-rollout/SKILL.md` describe: the "Rollout watch — YYYY-Www" report page
> under the Market rollout system. Read-only on Asana (no card comments, no board
> edits). Never send, post, email or grant access.
> Last step, always, also on failure: one row in the Agent run log as `RUNTIME.md`
> describes (Agent `other`, Run `rollout-watch …`, Where Cloud, Account Curaden).

### Orchestrator daily (optional Curaden copy)

The daily orchestrator runs on Fabian's account while Sean is away ("Orchestrator
daily (Fabian)", `docs/app-support-quickstart.md` section 5). It works from any
instance: the first run of the day does the work and the others stop
(`agents/orchestrator.md` §8 step 1), so a Curaden copy is a safe backup. Schedule:
weekdays 08:15 (after Fabian's 07:45). Connectors: Notion, Asana.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Do the daily run exactly as
> `agents/orchestrator.md` §8 describes, starting with step 1 (switch on the registry
> row whose Started by names "Orchestrator daily (Curaden)", then stop if another
> instance already ran today). Live: don't ask first. Read Notion in view mode only.
> Don't commit or push. Last step, always, also on failure: one row in the Agent run
> log (Agent `orchestrator`, Where Cloud, Account Curaden).

### App Support (Curaden)

Schedule: hourly 07:20–19:20 on weekdays (cron `20 6-18 * * 1-5` UTC). Connectors: Asana, Notion
only. Created 10 Nov 2026 as `trig_01NzNgUy17FxJiHFc8otT4oS`.

> Account: Curaden. Fetch `Curadenapps/curagents` and read every file from
> `origin/main` (never merge or push). Check the switch as `RUNTIME.md` describes:
> find the Agent registry row whose Started by names "App Support (Curaden)"; if its
> Account isn't Curaden, log `no-op` and stop. If `agents/app-support.md` isn't on
> `origin/main`, log `no-op` ("spec not merged") and stop.
> This Routine handles Sean's requests (BOB). It also handles Fabian's when
> `agents/app-support.md` "Two Routines, split by owner" says to cover him (Friday,
> his "App Support (Fabian)" registry row paused or missing, or its Last run empty or
> more than 2 hours old); say so in the run log.
> Write every reply in Sean's voice exactly as `docs/app-support-voice-sean.md` says,
> with its sign-off, also when covering Fabian.
> Then do the run exactly as `agents/app-support.md` "Scheduled run" describes:
> answer every request on its own from the FAQs; send bugs and
> product gaps to Jira by moving one ticket into In Development on BOB App; hold only
> what the spec says for the owner's "App Support: needs you" task; post the held
> replies the owner ticked; record anonymised FAQ candidates and voice notes. Nothing new since the
> last run: log `no-op` and stop. Never edit BOB Admin, handle passwords or write
> personal data outside Asana. Don't commit or push.
> Last step, always, also on failure: one row in the Agent run log as `RUNTIME.md`
> describes (Agent `app-support`, Where Cloud, Account Curaden), with the FAQ
> candidates, voice notes and dev tickets in its body. Use the Asana and Notion
> connectors; if either is missing, log `failed` with which one.

## PC scheduled task (Personal desktop app): the Webex courier

IT blocks browser automation on the Curaden account (11 Nov), so the one task that
needs Webex runs in the **Personal** desktop app on Sean's PC, in the curagents
folder, with Webex signed in once in its built-in browser (Ctrl+Shift+B shows the
pane; the sign-in persists).

- **Name:** `Webex courier (Personal)` · **Schedule:** weekdays 08:02, 09:02, 12:02,
  17:02 (cron `2 8,9,12,17 * * 1-5`, Europe/Zurich)
- **Prompt:**

> Account: Personal. In my curagents folder run `git fetch origin main`. If the
> checkout is on `main` and clean, `git pull --ff-only`; otherwise don't merge
> anything and read every file from `origin/main` (`git show origin/main:<path>`).
> Check the switch as `RUNTIME.md` describes, then do the "Webex courier" run exactly
> as `RUNTIME.md` describes under "PC runs". Live: don't ask me first.

Switch off on the Personal desktop app once the cloud copies run: Boom Boom Derek
(PC), Roadmap watch (PC), Webex keep-alive (retired), Roadmap dashboard refresh (on
click). Not moved: Boom Boom queued and the Asana ↔ Notion sync (retired), the old App
team digest (delete).

## Jira sync steps

Moved here from the Personal Routine's prompt so the steps live in the repo.

1. **Pull Jira:** Atlassian connector, cloudId
   `17835775-46a2-4e51-989d-809d887c4db5`, project "BOB App" (key BA). JQL
   `project = BA ORDER BY updated DESC`, fields summary, description, status,
   issuetype, priority, updated, created. Page through all results. Ignore Xray
   types (Xray Test, Test Set, Test Plan, Test Execution, Precondition, Sub Test
   Execution).
2. **Pull the roadmap:** Notion data source
   `collection://2ce24f93-f696-4d3b-98be-462df08c2c29` ("Product Roadmap": BOB and
   the Curaprox app, split by `Product` — "BOB" / "Curaprox App" / "Shared"; empty
   means BOB), including rows with Status Cut. Read it in view mode on
   `view://3f47e8aa-bbb4-818c-a54e-000c04b1a71b` ("Agents: all rows (don't filter)")
   plus page fetches, never SQL (`RUNTIME.md` "Reading Notion"). Key
   properties: "Jira Key" for exact-match sync; Status Not Started / In Progress /
   In Review / Done / Needs refinement / Cut; Module and Product (use only existing
   options, spelled exactly).
3. **Sync** by exact Jira Key:
   - **Protected rows:** never change a row whose Status is Done, Cut or Needs
     refinement (Sean sets those; cut rows carry a "merged into" callout). Done is
     never downgraded.
   - **Other rows:** mirror Jira status (To Do/Backlog/Open → Not Started; In
     Progress/In Development → In Progress; In Review/QA/Testing → In Review;
     Done/Closed/Resolved → Done). Update Name/Description only if clearly stale.
     Never change an existing row's Product.
   - **Jira issues with no row:** skip if the key is on a Cut row or named in any
     row's "merged into" callout or Notes. Otherwise create a row: Name = summary,
     Jira Key, Status as above, Level Task (Feature for Epics), Product "BOB" (or
     "Curaprox App" when clearly about that app), best-fit Module, Description = one
     line. Skip sub-tasks.
   - **Row keys missing from Jira:** don't delete; add "Jira ticket not found as of
     {date}" to Notes.
   - Rows without a Jira Key are manual: leave them.
4. **Verify and report:** re-fetch and confirm. Summary: rows updated, created,
   flagged, errors, and "Cut in roadmap, still open in Jira" (key, Jira status, row
   title) for Sean to close in Jira.
