# Curadenapps Agents

Agents and skills for Curaden's BOB app and the tools around it (Notion, Asana, Jira,
Confluence, GitHub, Webex). They run as Claude Routines in the cloud and as a few
desktop tasks on a PC; every spec lives here and changes only by pull request.

---

## Layout

```
README.md          ← You are here
CLAUDE.md          ← Claude Code instructions (auto-loaded)
SCOPE.md           ← Hard boundaries
RUNTIME.md         ← Where each agent runs, the account switch, rules for every run, the run log
dream.md           ← Shared facts and cross-agent contracts every agent reads
│
├── agents/        ← The 11 agent specs (single source, incl. model tier)
├── skills/        ← Skills any agent or session loads (single source)
├── .claude/agents/    ← Subagent wrappers → agents/*.md
├── .claude/skills/    ← Generated wrappers → skills/*/SKILL.md (scripts/sync-skill-wrappers.sh)
├── .claude/workflows/ ← Saved multi-agent workflows: attention-swarm, build-swarm
├── docs/          ← Routine prompts, handoff, App Support docs, Webex courier, design system, archive
├── scripts/       ← Webex scripts (webex-post/read/meetings.js), PDF rendering, truth-scan.ts,
│                    attach-to-task.ps1, sync-checkout.sh (SessionStart hook)
├── src/           ← Helpers for scripts/truth-scan.ts (roadmap sync, Asana verdict posting)
├── tools/         ← bob-admin (BOB Admin, bob-support, bob-qa CLIs), roadmap-pack
└── templates/     ← team-update.html (Curaprox-styled PDF)
```

---

## Agents (11 since 2 Dec 2026)

An agent exists only when the work needs its own schedule, voice or permissions;
everything else is a skill. Where and when each runs: [`RUNTIME.md`](RUNTIME.md).

| Agent | What it does | Runs |
|-------|--------------|------|
| [orchestrator](agents/orchestrator.md) | Router; agent status and Inbox check-up; daily board moves; weekday run-log check | On request; Routines weekdays 07:45 and 10:15 |
| [truth-catcher](agents/truth-catcher.md) | Notion roadmap vs Asana BOB App, and the App Tasks intake board | Routine weekdays 07:58 + 13:58 |
| [boom-boom-derek](agents/boom-boom-derek.md) | What the Phinamic team owes; a daily digest comment on its Confluence page and nudges on their Jira tickets | Routine weekdays 08:20, delivers itself (no Webex, no PC) |
| [app-support](agents/app-support.md) | Answers every "App Requests & Feedback" submission; bugs to Jira | Routines hourly (Fabian Mon–Thu, Sean Fri) |
| [webex-sweep](agents/webex-sweep.md) | Watched Webex spaces and meetings → Inbox log and Asana triage | Inside the PC Webex courier |
| [meeting-notes](agents/meeting-notes.md) | Webex recap or Yogurt recording → Notion recap page | On request (PC) |
| [announcements](agents/announcements.md) | Team update draft → Webex after Sean's Approved | Routine Thu 14:00 |
| [roadmap-watch](agents/roadmap-watch.md) | Monday roadmap run: Jira sync, drift report, roadmap pack, common-chat posts | Routine Mon 07:40 |
| [feedback-qa](agents/feedback-qa.md) | QA report from the Notion inbox to the Webex QA space | Routine Fri 10:10 |
| [market-rollout](agents/market-rollout.md) | Rollout markets: onboarding, super users, training, partner rhythm | On request (+ Rollout watch, Mon) |
| [growth](agents/growth.md) | BOB user acquisition drafts | On request (+ Growth pulse, Mon) |

Archived on 2 Dec 2026 (dead triggers, no runs): asana-maintenance, brand-asset,
webflow and release became the skills `asana-writes`, `brand-check` and `release`;
notion-sync, figma and github were retired. Specs: [`docs/archive/agents/`](docs/archive/agents/).

## Skills

Listed in [`CLAUDE.md`](CLAUDE.md); each `skills/<name>/SKILL.md` has its trigger
phrases. The ones every agent shares: `webex-web` (the only way to work in Webex),
`asana-writes` (every Asana write), `brand-check` (approval gates and clinical claims),
`swarm` (building with subagents).

## Swarms

Subagents don't save tokens: each reads its own context. They save waiting time and
keep the orchestrator's context small, so the system uses them for read-only fan-out
("what needs attention") and for build-then-verify ([`skills/swarm`](skills/swarm/SKILL.md)),
never inside scheduled runs. Scheduled runs save tokens differently: one run per job,
a cheap "anything new?" gate before reading the big spec (`RUNTIME.md` rule 6), and
short specs.

---

## Governance

See [`SCOPE.md`](SCOPE.md). Key rules:
- Clinical or medical claims need the legal gate (`legal_approved: true`) before anything ships
- Cloud runs never post to Webex: they write to the Notion Webex outbox, and the PC courier posts
- No destructive Asana actions; every Asana write follows `skills/asana-writes`
- Every run writes one row to the Notion Agent run log; the weekday run-log check reviews it

## Setup

```bash
git clone https://github.com/Curadenapps/curagents.git
cd curagents
npm install           # only for scripts/truth-scan.ts
cp .env.example .env  # only for the manual truth-scan script
```

Scheduled runs need no local setup: Claude Routines use the account's connectors
(prompts in [`docs/curaden-routines.md`](docs/curaden-routines.md)); the PC courier is
in [`docs/webex-courier.md`](docs/webex-courier.md); Fabian's setup is
[`docs/app-support-quickstart.md`](docs/app-support-quickstart.md).

## Known limits

| Limit | Effect |
|-------|--------|
| IT blocks browser automation on the Curaden account | Webex work runs on Sean's PC (the courier); posts wait in the outbox when the PC is off or Webex is signed out |
| Webex web allows one live tab per browser | `webex-post.js` posts in one call and retries safely with a marker |
| Notion SQL / rows-mode queries share one small hourly allowance | Agents read databases in view mode only (`RUNTIME.md` "Reading Notion") |
| No mail connector approved yet | App Support's mailboxes stay planned |
