# Handoff: state of curagents (5 Nov 2026, latest section 25 Nov)

Read this after `CLAUDE.md`, `RUNTIME.md` and `dream.md` when you pick up maintenance
in a new session. Update it (or delete the lines that are done) by PR whenever you
finish one of the items, so the next session starts from the truth.


Older sections (6–23 Nov and the 5 Nov "Where things stand") are in `docs/archive/handoff-history.md`.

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
  Phinamic should answer. Boom Boom chases it in the common chat from Thu 26 Nov (noted
  on its Notion page).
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
- The old `boom-boom-derek` PC task still runs (24 and 25 Nov, no double posts). Switch
  it off.
- The 17:02 and 08:02 slots are often missed (PC asleep or app closed).

## Needs Sean (he can't be done by an agent)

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

| # | What | Why | Where |
|---|------|-----|-------|
| 1 | **App Support** is replaced by the 10 Nov spec (#58) and made autonomous by #59: answers on its own hourly 07:20–19:20 weekdays (Routine `trig_01NzNgUy17FxJiHFc8otT4oS`, Curaden), learns into `docs/app-support-faq.md`, sends bugs and gaps to Jira via In Development. Close PR #53 once #58 merges. Then: check the first live runs in the run log, write `skills/dev-triage/SKILL.md` (the spec inlines its rules until then), and walk Fabian through `docs/app-support-quickstart.md`. **13 Nov:** Sean put a check back in ("we need to validate"): App Support writes every reply on the task, where only the team sees it, and holds a `Review` subtask; the owner edits it if needed and adds the submitter (untick "Also invite to project") to send it, and the next run @mentions them. It never invites or adds followers itself (the connector can't invite new guests anyway). **18 Nov:** each reply now picks a route: one-off answers go by email (the owner sends the ready email from Outlook), anything that needs an answer back stays on the Asana route; runs log whether submitters reply by email or in Asana (`replies_in`) to see if the Asana route works for people who don't log in. **18 Nov:** Fabian owns every request, BOB included, and deploys it on his side (Sean: "I cannot handle this many agents"): his Routine plus a PC task "App Support invites (Fabian)" that adds requesters once he ticks their Review subtask (Claude in Chrome). Sean's Routine only covers Fridays and outages. Setup is one prompt in `docs/app-support-quickstart.md`. Open: does Fabian have BOB Admin access (else BOB Admin change subtasks go back to Sean)? It also researches the board history, Jira BA and Notion before replying, and learns from owner replies. Mail (support@ / info@bobscore.com) waits for IT to approve a mail connector: then fill in the spec's "Mailboxes" status line | #53's email-draft model was superseded by Sean's 10 Nov brief | `agents/app-support.md`, `skills/dev-triage/` |
| 3 | Webex sign-out keeps happening even with a keep-alive. After the PC task is updated, check a week of `webex-keepalive` rows: if it still drops daily, make Claude in Chrome an accepted fallback for scheduled runs (not an error) and say so in the skill | Built-in browser signed out most days; Chrome fallback did the work | `skills/webex-web/SKILL.md`, `RUNTIME.md` |
| 4 | Webex Sweep triage moved to Asana (12 Nov): Sean adds the section **Webex inbox** on the BOB App board once (no API tool creates sections). Until then the sweep files triage tasks in Backlog with a `[Webex] ` prefix and says so in its run-log row. After the first run, check that the open WX rows became a few merged tasks, not twenty | Sean: review in Asana, fewer items, Webex only for Jira tickets | `agents/webex-sweep.md` |
| 5 | Run-log rows from Truth Catcher say Account `unknown`: the Personal routine prompt names no account. Fixed by the Curaden prompt; no action on Personal (its prompt can only be edited from its own session) | Monitoring | `docs/curaden-routines.md` |
| 6 | The Personal "Agent run log check" prompt only expects Truth Catcher and Boom Boom, so it won't flag missed Webex Sweep / team update / Jira sync runs. Fixed by the Curaden version (reads the registry) | Monitoring gap until migration | `docs/curaden-routines.md` |
| 7 | Sean's PC checkout of curagents isn't on `main` (Boom Boom logs it daily). Runs read `origin/main` so it's safe; tidy it when on the PC | Noise in run logs | PC |
| 8 | market-rollout's 30 Oct run edited `skills/market-rollout/references/markets.md` in a local worktree, not committed. Check it's in #51 or redo it | Possible lost Italy edits | `skills/market-rollout/references/markets.md` |
| 9 | Team update draft hasn't run since the Routine went missing; the Markets edition now also needs the launch KPIs from market-rollout. First Curaden run: check the draft picks them up | New dependency (#54) | `agents/announcements.md` |

## Useful IDs

- Agent control room `4157e8aabbb48194bb25e351664b6462`: Agent registry `collection://ca4bcf81-b541-49e6-9da5-1fc8bfd38418` · Agent run log `collection://9b260587-5c0d-4d90-947e-b6e10ba159df` · Webex outbox `collection://f73b099a-ad3e-45ed-bb7e-31da773ab08d`
- Product Roadmap `collection://2ce24f93-f696-4d3b-98be-462df08c2c29` · Inbox `collection://35a7e8aa-bbb4-8126-9b9b-000b4b0a44db` (📥 Open `view://35a7e8aa-bbb4-81b0-ad04-000ce39a2df1`, ✅ Handled `view://4177e8aa-bbb4-8111-848f-000ce8c2e1f6`)
- Markets playbook `4087e8aabbb481e69b5cc1744133076b` · Launch KPIs `40f7e8aabbb48114bdbfe8715c020740`
- Personal Routines: Truth Catcher `trig_01BxmV4KaG4CPbZMU4GmMHa7`, Jira sync `trig_01EREg8Ra4divTV2Jomidy9g`, Run log check `trig_01AN1dTjvTV3YNhhmLAqV4tL`
- Jira cloudId `17835775-46a2-4e51-989d-809d887c4db5` (project BA) · Asana BOB App `1204489225205419`, App Tasks `1200298616652229`, Sean `1207214370347608`
