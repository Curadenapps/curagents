# Handoff: state of curagents (latest section 14 Dec 2026)

Read this after `CLAUDE.md`, `RUNTIME.md` and `dream.md` when you pick up maintenance
in a new session. Update it (or delete the lines that are done) by PR whenever you
finish one of the items, so the next session starts from the truth.


Older sections (6–23 Nov and the 5 Nov "Where things stand") are in `docs/archive/handoff-history.md`.

## 14 Dec: plan for a leaner system (goals, skillsets, one orchestrator)

Sean wants a heavy restructure when he's back in January: far fewer agents, proper
skillsets, goals instead of tasks. The proposal is in
[`docs/restructure-2027.md`](restructure-2027.md): five goals with a goal board in
Notion, seven skillsets replacing the 11 agents and 16 skills, three agents (by who
they act as) and four schedules, with one "beat" Routine whose calendar lives in the
repo. Nothing is built yet: Sean answers the five decisions in its section 9 first.
Until then, no new agents; new capability goes in `skills/`.

## 2 Dec (later): emoji signals and the weekly reminder round

Sean: agents may use emojis, reactions can tell them to act, and people forget, so they
get reminded weekly, in steps. `skills/emoji-signals` holds the legend (✅ done / close,
👍 seen, 👀 Sean's on it, ⏰ keep reminding, 🔁 check again, ❌ wrong / not mine, 📌 make
Sean a task) and the round. Truth Catcher acts on reactions in every run and runs the
round on Tuesday's first run (three ⏰ reminders a week apart, then a 🚩 Inbox row for
Sean; at most 15 a round; Phinamic left to Boom Boom). Every Asana writer reads
reactions first (`skills/asana-writes` rule 11).

- The Asana connector reads reactions (`reaction_summary`, checked 2 Dec) but has no
  tool to add one, so agents lead their comments with the emoji. Notion can add
  reactions (`notion-set-comment-reaction`).
- `reacted: true` only says Sean reacted; other people show as a count. On a reminder,
  someone else's reaction is read as the addressee's.
- To check: the first round on Tue 8 Dec (refinements row 6).

## 2 Dec: audit, 19 agents → 11, cheaper scheduled runs

An audit of the run log (18 Nov – 2 Dec, 301 runs: 0 failed, 15 partial, 66% `no-op`)
and of the specs. What changed, in one PR:

- **Agents 19 → 11.** asana-maintenance → `skills/asana-writes` (it sat in dry run and
  cloud Routines couldn't call it; every writer now follows the skill). brand-asset +
  webflow → `skills/brand-check`; release → `skills/release`. notion-sync, figma and
  github retired with `.truth-cache/` syncing, the GitHub Actions workflows (last ran
  Oct / Apr, failing), `scripts/gate.ts`, `scripts/run-agent.sh` and unused `src/`
  clients. Old specs in `docs/archive/agents/`.
- **One Monday roadmap run.** `agents/roadmap-watch.md` now does the Jira → roadmap
  sync (was Thu), the drift report and the pack (`skills/roadmap-pack`). Two outbox rows
  as before (summary Queued, pack Held). The cause of the two partial Mondays (GitHub
  escalations and the Launch KPIs page had no source a cloud run could read) is fixed:
  optional sources are skipped with a line, `partial` only when roadmap or Jira fail.
- **Run-log check** moved into `agents/orchestrator.md` §6a and now writes its own row
  (before, nothing showed it ran).
- **Boom Boom leaves Webex** (Sean, 2 Dec): one digest comment a day on the Boom Boom
  page in Confluence (Phinamic space, page `237568001`) and short nudges on the team's
  own Jira tickets; detail stays on the Notion page. The first digest went on Jira
  BA-350; Sean moved it to Confluence the same day (a digest isn't development work)
  and BA-350 is closed with a pointer. The Personal PC
  backup task is retired: its prompt only logs `no-op`, and Sean keeps it on (no need to
  switch it off). Khanh's Jira account (`khanh.nq`) confirmed by Sean. Jira access from the Curaden cloud works again (2 Dec: 20 open BA tickets
  read), so item 1 below may be stale.
- **Fewer tokens per run:** App Support gate first (only that section is read on a
  quiet hour; `RUNTIME.md` rule 6), rarely used App Support sections moved to
  `docs/app-support-reference.md`, the courier steps to `docs/webex-courier.md`,
  `CLAUDE.md` 9.7 → 4.2 KB, `RUNTIME.md` 315 → ~200 lines, orchestrator §3 swarm detail
  to `skills/swarm`.
- **Swarm system (PR #134), slimmed:** kept the loop, the Brief, the shapes, native
  skill wrappers and the two saved workflows; builder, verifier and skill-smith are
  roles in `skills/swarm` run as general-purpose subagents, not agent files. unslop
  went to its own PR. To do: first live `build-swarm` run on a small package.

## 26 Nov: orchestrator runs daily, automatic practice approval, duplicate sign-ups

Sean asked for the orchestrator to run on its own and for the bob-admin CLI to approve
sensible practice registrations automatically (BA-324), with people who signed up
twice turned into an Asana conversation.

- **CLI** (`tools/bob-admin`): `practices check` (read-only verdicts),
  `practices auto-approve` (approves only what passes every check, notes it as
  automatic; `--max 10` a run) and `practices duplicates` (read-only). Rules and the
  run: `skills/bob-admin/SKILL.md` "Automatic approval" and "Practice approvals run".
  `BOB_ADMIN_AUTO_APPROVE=1` unlocks only auto-approve on prod. 103 tests pass (bob-admin + bob-qa).
- **First read-only run on prod (26 Nov):** 1 pending (84008, BR), held as a strong
  duplicate of the approved 84007 (the double sign-up Sean spotted). 13 duplicate
  groups with a practice from the last 30 days, all strong; 3 are internal (Curaden
  staff addresses), several pair a migrated old-app practice (25–28 Sep) with a new
  sign-up, so those people registered again instead of logging in.
- **The US is approved automatically too** (Sean, 26 Nov: "fine HIPAA-wise"). The
  manual-country list is empty by default; `BOB_ADMIN_MANUAL_COUNTRIES` can add one.
- **Runs on Fabian's PC** ("Practice approvals (Fabian)", weekdays 08:50/12:50/16:50,
  setup `docs/app-support-quickstart.md` section 4): he owns support and BA-324, and
  Sean is away. Exceptions go on his "needs you" task; duplicates become App Tasks
  board tasks that App Support answers through his Review and invite flow.
- **Orchestrator daily** (weekdays 07:45, `agents/orchestrator.md` §8): moves tasks
  only by rules M1–M3 (completed but in an open column; Jira Done; assigned Webex
  Inbox tasks after 2 working days); everything else becomes a subtask on the Asana
  task "Orchestrator: board moves to decide" (Fabian now, Sean from January), and a
  ticked subtask is the OK to move it. It has to work from several instances (Sean,
  26 Nov), so the first run of the day does the work and the others stop. It runs as
  Fabian's Routine "Orchestrator daily (Fabian)"; a Curaden copy is an optional backup.
- **Agent registry rows added 26 Nov:** "Practice approvals (Fabian)"
  (`4247e8aabbb481b09d9ac5793e51c3fa`) and "Orchestrator daily (Fabian)"
  (`4247e8aabbb481449f42d5a28b475b85`), both Account `Fabian`, Run log name `other`
  (the run log's Agent select has no `orchestrator` or `practice-approvals` option yet).
  They have no runs until Fabian sets them up, so the run-log check may call them
  missed once.
- **Open (Fabian):** quickstart sections 4 (practice approvals: install, prod
  sign-in, `BOB_ADMIN_AUTO_APPROVE`, the PC task) and 5 (the orchestrator Routine). Training date and IDB fields are
  placeholders until Phinamic moves that checklist after approval (BA-324). The
  old BOB App task "Practice validation after sign-up: agree the approval logic with
  Suncica" (1220306765390995, In Development) is superseded by 1220905863349438: the
  first daily run will list it under moves to decide.

## 25 Nov: bob-support, the support command line (Fabian)

`bob-support` ships with bob-admin (`tools/bob-admin/agent-harness/cli_anything/bobsupport/`,
skill `skills/bob-support`). It reads the App Tasks board (requests and "Fabian: change in
BOB Admin" subtasks assigned to Fabian), looks the requester up in the Admin Console and
plans the change: practice rename, address, delete, new temporary password, account email.
The split: an hourly sweep on Fabian's PC (every open request on the board, `--all`) is read-only and leaves the facts in Asana (App
Support's replies use them, spec step 3 source 0); every Admin Console change runs through
`bob-support do` on Fabian's yes, then ticks the change subtask so App Support closes the
loop. 25 unit tests; live read-only checks on six real requests.

Open:
- **Fabian:** done 25 Nov: `ASANA_TOKEN` set, hourly sweep installed and running.
- **Sean:** add the Agent registry row "Support sweep (Fabian)" (Account `Fabian`, Where
  PC) so the run log check expects its runs; it writes run-log rows once `NOTION_API_KEY`
  is set on Fabian's PC.
- **Practice name change (Asana 1220494681856181):** the requester was told "All done" on
  18 Nov, but on 25 Nov both practices on her account still had the old names in prod.
  Check what was changed (a new practice?) before closing it for good.
- Brazil (Asana 1220879652754010): nothing is pending in the partner's subsidiary; the
  latest BR registrations were approved by the shared Super User account (two on 23 and
  25 Nov). Brazil has two subsidiaries (17 Curaden Brazil, 90 Campanha Curaden Brazil).

## 25 Nov: OralScan, escalations, Fabian's work, courier

Decisions (Sean, 25 Nov):
- **OralScan moves to Phinamic.** UDevHub won't continue on it. The spike report
  (`4237e8aabbb48193acd1f35ea0155506`, under the roadmap row "Curaprox app: OralScan
  discovery") found the production AI unreliable (score inflated, accuracy 0.40 vs the
  claimed 0.90, unstable scores, no training data or test set handed over). It also found
  patient photos, children's included, some with GPS, in the repository, and photos sent
  to OpenAI: take that to Tino now. A separate session drafts the options, the UDevHub
  hand-over checklist for Thu 26 Nov, the privacy note and a Phinamic brief, as child
  pages of the report. Drafts only until Sean says go.
- **Gently: no escalation.** Fabian handles it. Issue #97 is closed; Truth Catcher
  doesn't re-escalate it.
- **Shopify recommendation** (Asana 1219269079724491, Sony Nguyen, due 17 Nov):
  Phinamic should answer. Boom Boom chases it from Thu 26 Nov (noted on its Notion page;
  in its Confluence digest since 2 Dec).
- **Fabian** runs the form requests with his own App Support agent (#101: his runs reach
  Notion through the API, once his key is set up). Sean's App Support covers him only
  while his registry row has no runs, and stops by itself after his first run. He also
  takes **automatic practice approval (BA-324)** with the bob-admin CLI (Asana
  1220905863349438).
- **Team update:** one round-up from 5 Nov to 26 Nov on Thu 26 Nov, replacing the two
  held drafts (Sean's notes are on Inbox row `4237e8aabbb4814e928bfb5c7a4302d5`).
  Marketing isn't taking BOB on for now; the Product Roadmap covers it. Say it neutrally.
- **Gisèle's account change** was answered by Fabian on 24 Nov; the held Review subtask
  1220715857418450 is closed.

- **New agent: Growth** (`agents/growth.md`, `skills/growth/`). Marketing no longer
  supports BOB, so user acquisition runs from it. Notion home is BOB Growth
  `4237e8aabbb4810f80ede5c7f3decc1f`, with the Growth experiments and Content calendar
  databases. It drafts only. Open for Sean: create the "Growth pulse (Curaden)" Routine
  (prompt in `docs/curaden-routines.md`), then flip its registry row to Curaden. The
  first useful run is "growth plan UAE".
- **Courier double firing is expected** (Sean switches sessions): step 0 in `RUNTIME.md`
  "Webex courier" now claims the slot, and a second copy stops before opening Webex.

Courier and Boom Boom should run on their own. Open on the Personal PC:
- Two courier sessions fired for the 25 Nov 09:02 slot. That's fine now: the slot
  claim (RUNTIME step 0) stops the second copy before it opens Webex.
- The old `boom-boom-derek` PC task: retired 2 Dec (prompt logs `no-op`); Sean keeps it on.
- The 17:02 and 08:02 slots are often missed (PC asleep or app closed).

## Needs Sean (he can't be done by an agent)

0. **From the 2 Dec audit** (each a minute in the app):
   - ~~"App Support (Curaden)" Routine to Fridays only~~: done 2 Dec (cron
     `50 6-18 * * 5` UTC, new prompt; next run Fri 4 Dec 07:50). Before, 117 of its 135
     runs were `no-op`.
   - After this PR merges (a session on the Curaden account can do it with RemoteTrigger):
     disable "Roadmap pack (Curaden)" and "Roadmap ← Jira sync (Curaden)" and set their
     registry rows to `Paused` (both log `no-op` on their own until then), and update
     the "Roadmap watch (Curaden)" and "Agent run log check (Curaden)" prompts from
     `docs/curaden-routines.md`. The Agent registry was cross-checked on 2 Dec (rows for
     the Boom Boom PC backup and the Roadmap pack added, archived agents `Paused`).
   - **Webex from the cloud (the big one):** Cisco's official "Webex for Claude"
     connector (Claude connector directory; servers at `mcp.webexapis.com`, e.g.
     `/mcp/webex-messaging`) posts, replies in threads, attaches files and reads spaces
     and meeting summaries, as Sean through Webex OAuth: no bot, no browser, no DOM. Two
     approvals: the Webex org admin enables the MCP server in Control Hub, and Curaden IT
     allows the connector for the Claude org. Then Sean connects it once on the Curaden
     account, and the courier and Webex Sweep can move into cloud
     Routines; the two Personal PC tasks retire after a week of clean runs.
   - Fabian: sign in to Asana (or connect Claude in Chrome) on his PC (the invite run
     was signed out 4 times, 30 Nov – 2 Dec), and set `BOB_ADMIN_AUTO_APPROVE=1` as a
     Windows user variable (2 Dec practice approvals ran as a dry run).

1. **Reconnect Atlassian** with the curaden-apps account that can see Jira project
   BA. The current login sees no projects: the 5 Nov Jira sync failed ("project = BA
   returned 0 issues") and BA-12 / BA-263 couldn't be closed.
2. **Webex sign-in** in the desktop app's built-in browser keeps dropping (signed out
   29 Oct–5 Nov most mornings). Sign in with Ctrl+Shift+B; Boom Boom fell back to
   Chrome on most days.
3. ~~PC tasks / keep-alive~~ and ~~migration prompts 2 and 3~~: done (Nov); only the
   Webex courier runs on the PC. History in `docs/archive/`.
5. **Decisions in Asana** ("Decide the open WBS items and close BA-12 / BA-263",
   `1220062777709329`): Coach Profile / translations check / "patients use the plan"
   gate, IDB Challenge timing with Blanca, "DP near me" date, and whether the Phase 1
   scope line in `dream.md` should include in-app checkout and OralScan (the WBS
   does).
6. **Launch KPIs** (Notion `40f7e8aabbb48114bdbfe8715c020740`): confirm the targets
   with Fabian and Niklas Strom; decide whether a simple per-clinic step count
   (K1–K6) moves into Phase 1 (reporting is Phase 2, Sep 2027).
7. **Italy rollout page** `4097e8aabbb4800d8cf5ffb8c45bc397`: two sessions wrote it on
   30 Oct; the live version has unsourced market facts. Pick the version.
8. Truth Catcher (5 Nov) suggests updating the Referral Program roadmap row's release
   to match the UAE referral MVP (Mar 2027).
9. **Yogurt**: installed on the PC 25 Nov (v0.3.76, signed by Frigade Inc.) and
   registered as the `yogurt` MCP server in `~/.claude.json`, so every Claude Code
   session on the PC (both accounts) has it. Left for Sean: finish Yogurt's first-run
   setup (models) and turn on **Settings > AI apps**; until then the server answers
   "connecting AI apps turned off". Steps in `docs/yogurt.md`.

## Agent refinements to do (maintenance session)

Reset 2 Dec 2026 (the mid-November table is in git history; its items were done or
overtaken by the migration).

| # | What | Why | Where |
|---|------|-----|-------|
| 1 | After Sean deletes the retired Routines (Roadmap pack, Roadmap ← Jira sync), delete the stub `agents/roadmap-pack.md` and the "Jira sync steps" pointer | They exist only so old Routines log `no-op` | `agents/roadmap-pack.md`, `docs/curaden-routines.md` |
| 2 | Check a week of App Support rows: the gate should end most quiet hours with "gate: nothing new" after reading one section, and nothing should be missed (the first run of the day does a full pass) | New gate, 2 Dec | `agents/app-support.md` |
| 3 | First Monday roadmap run (7 Dec): sync counts, report and pack all in one row; no `partial` from GitHub or KPIs | Merged run, 2 Dec | `agents/roadmap-watch.md` |
| 4 | Courier: only about 17 of 44 slots logged 18 Nov – 2 Dec, the 17:02 slot mostly missing (PC off or app closed). If that holds, drop the 17:02 slot | Missed runs | `docs/webex-courier.md`, PC task |
| 5 | Truth Catcher and the courier could use the same gate as App Support (8 of 20 Truth Catcher runs were `no-op`) | Tokens | `agents/truth-catcher.md`, `docs/webex-courier.md` |
| 6 | First weekly reminder round (Tue 8 Dec, Truth Catcher 07:58): did it stay under 15 comments, skip Phinamic and guest-follower tasks, and read reactions right? Adjust the steps or the cap if people find it noisy | New round, 2 Dec | `skills/emoji-signals`, `agents/truth-catcher.md` |

## Useful IDs

- Agent control room `4157e8aabbb48194bb25e351664b6462`: Agent registry `collection://ca4bcf81-b541-49e6-9da5-1fc8bfd38418` · Agent run log `collection://9b260587-5c0d-4d90-947e-b6e10ba159df` · Webex outbox `collection://f73b099a-ad3e-45ed-bb7e-31da773ab08d`
- Product Roadmap `collection://2ce24f93-f696-4d3b-98be-462df08c2c29` · Inbox `collection://35a7e8aa-bbb4-8126-9b9b-000b4b0a44db` (📥 Open `view://35a7e8aa-bbb4-81b0-ad04-000ce39a2df1`, ✅ Handled `view://4177e8aa-bbb4-8111-848f-000ce8c2e1f6`)
- Markets playbook `4087e8aabbb481e69b5cc1744133076b` · Launch KPIs `40f7e8aabbb48114bdbfe8715c020740`
- Personal Routines: Truth Catcher `trig_01BxmV4KaG4CPbZMU4GmMHa7`, Jira sync `trig_01EREg8Ra4divTV2Jomidy9g`, Run log check `trig_01AN1dTjvTV3YNhhmLAqV4tL`
- Jira cloudId `17835775-46a2-4e51-989d-809d887c4db5` (project BA) · Asana BOB App `1204489225205419`, App Tasks `1200298616652229`, Sean `1207214370347608`
