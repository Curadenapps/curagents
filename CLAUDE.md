# Claude Code — Curadenapps Agents

## System Context

Every session in this repo starts with `scripts/sync-checkout.sh` (SessionStart hook in
`.claude/settings.json`): it keeps the curagents folder on an up-to-date `main` for
both Claude accounts, and says in one "checkout sync:" line when it had to leave it alone.

Read [`RUNTIME.md`](RUNTIME.md) for where each agent runs (PC vs cloud) and the run-log rule every run follows.
Which Claude account (Curaden or Personal) runs what right now lives in the Notion
**Agent registry**, not in memory notes: check it before answering or changing a schedule.

Open work, decisions waiting on Sean and planned agent refinements are in
[`docs/handoff.md`](docs/handoff.md): read it when you pick up maintenance.

Read [`dream.md`](dream.md) FIRST — it is the shared ambient context for all agents and
replaces the need to load sibling agent specs. Then read [`README.md`](README.md) for the
full system architecture.

## Skills

The following skills are available and will auto-load based on trigger phrases. Each
`skills/<name>/SKILL.md` is the single source; `.claude/skills/<name>/SKILL.md` is a
generated wrapper that registers it natively (Skill tool, `/name`, `skills:` in subagents).
After adding or renaming a skill run `bash scripts/sync-skill-wrappers.sh` (`--check` to verify).

- **`skills/feedback-qa/SKILL.md`** — Feedback QA: Notion inbox → checks → PDF report to the Webex QA space (+ Confluence for full UATs)
- **`skills/curaden-communications/SKILL.md`** — RevolveNote sync, Jira-Notion BOB sync, Meeting Notes (Webex → Notion). The BOB weekly broadcast moved to `agents/announcements.md`
- **`skills/market-rollout/SKILL.md`** — Market rollout (UAE Apr 2027 and Switzerland, the main market, May 2027; then Slovenia, South Africa, USA, Japan; Italy parked; board BOB Market Rollouts): audiences, onboarding plans, Admin Console super users, training modules, partner prep and follow-ups. Drafts and tracks in Notion; Sean sends, approves and grants
- **`skills/growth/SKILL.md`**: User acquisition for BOB since marketing stopped supporting it (25 Nov 2026). Plans per market, content calendar and posts in Sean's voice, partner kits, event packs, website and store checks, experiments, weekly pulse and monthly funnel review. Drafts in Notion (BOB Growth); Sean or the partner publishes
- **`skills/webex-web/SKILL.md`** — The only way to work in Webex: post (with @mentions, files), read spaces, read meetings (AI summary, action items, transcript, recording). Webex web on Sean's sign-in in the Claude desktop app's built-in browser (Claude in Chrome as fallback); no bot tokens. Load it before any Webex step

- **`skills/bob-admin/SKILL.md`** — BOB Admin through the `bob-admin` CLI (`tools/bob-admin/`, CLI-Anything format, built from the platform's OpenAPI spec): reports and exports, users and Super Users, roles, practice approvals and staff, products, news, subsidiaries, partner API tokens, and every API endpoint via `call` (chainable: `--all`, `--fields`, `--ids`, `-`). Test or prod; PC only, on the person's own sign-in; writes need a yes, prod writes locked
- **`skills/bob-support/SKILL.md`** — App Support requests (Asana board App Tasks, Requests & Feedback) against the Admin Console through the `bob-support` CLI (ships with bob-admin): `inbox`, `check <task>` (read-only facts and plan), `do <task>` (practice rename, address, delete, new temporary password, account email, on the owner's yes, then ticks the change subtask); an hourly read-only sweep on Fabian's PC leaves the facts in Asana. PC only
- **`skills/bob-qa/SKILL.md`** — QA of the BOB web app (test.bobscore.app) through the `bob-qa` CLI (ships with bob-admin in `tools/bob-admin/`): `qa run smoke` (read-only) and `qa run coach-loop` (QA-TEST patient, temporary-patient score, assign session, score email to the QA inbox, cleanup) with a pass / fail report, plus the calls the coach app makes. Writes on test only, after a yes; Sean's own coach sign-in; PC only
- **`.claude/skills/unslop/`**: unslop by Damir Sokolovsky (CC BY 4.0, vendored from github.com/heydamir/unslop, `UPSTREAM.md`): audit and fix AI-looking UI (spacing, colour, icons, copy, type, layout, details, visuals, motion). On Curaden screens the Curaprox brand is the direction and unslop the craft; story videos and paid image generation only on Sean's yes. Update with `bash scripts/update-unslop.sh`

Trigger phrases are defined in each SKILL.md frontmatter. Skills load their own reference files as needed.

## Agents

All agents share a common YAML frontmatter schema (trigger, memory,
idempotency_key, dry_run, output schema). Each spec's `model:` field sets its tier
(Haiku 4.5 / Sonnet 5.5 / Opus 5.5). The same agents are registered as Claude Code
subagents in `.claude/agents/`. Use those to fan out in parallel, following the swarm
rules in `agents/orchestrator.md` §3 (swarm system: skills first, the Brief, swarm shapes, saved workflows). Load the relevant file for context:

**Orchestration**
- [`agents/orchestrator.md`](agents/orchestrator.md) — Master router and swarm lead; entry point for all activity. §3 is the swarm system: skills first, the Brief every subagent gets, swarm shapes (Scout, Pipeline, Build swarm, Judge panel, Capability loop), verify before done, integrate only on Sean's yes
- Swarm roles (wrappers only, contracts in orchestrator §3): [`builder`](.claude/agents/builder.md) builds one package in its own worktree, [`verifier`](.claude/agents/verifier.md) checks it read-only, [`skill-smith`](.claude/agents/skill-smith.md) turns procedures, lessons and outside skills into repo skills
- Saved workflows in `.claude/workflows/` (interactive, on request): `attention-swarm` ("what needs attention"), `build-swarm` ("build swarm: X", "make a skill for X")

**Core governance**
- [`agents/truth-catcher.md`](agents/truth-catcher.md) — Notion vs Asana alignment on BOB App, plus the App Tasks, Requests & Feedback intake board; comments in Sean's voice, signed Truth Catcher
- [`agents/brand-asset.md`](agents/brand-asset.md) — Brand asset governance and RACI approval gates
- [`agents/asana-maintenance.md`](agents/asana-maintenance.md) — Kanban routing, update snippets, audit trail writes

**Data & integrations**
- [`agents/notion-sync.md`](agents/notion-sync.md) — Owns .truth-cache/; fetches Notion on schedule
- [`agents/figma.md`](agents/figma.md) — Figma library monitor, export validator, design diff detection
- [`agents/webflow.md`](agents/webflow.md) — Webflow publishing gate and asset sync
- [`agents/github.md`](agents/github.md) — PR/commit linkage to Jira and Asana (Curadenapps org)
- [`agents/release.md`](agents/release.md) — Release coordinator (BOB + RevolveNote); manual trigger only
- [`agents/meeting-notes.md`](agents/meeting-notes.md) — Webex meeting (AI summary, action items, transcript, recording frames) → Notion recap page; any Webex call, video chat or recording without a Webex recap comes from Yogurt, the local recorder on the PC ([`docs/yogurt.md`](docs/yogurt.md))
- [`agents/roadmap-watch.md`](agents/roadmap-watch.md) — Weekly roadmap drift report (Notion roadmaps vs Asana/Jira); read-only, plus a Monday summary to the Webex common chat
- [`agents/roadmap-pack.md`](agents/roadmap-pack.md) — Weekly roadmap pack: after Roadmap Watch on Monday, one picture and a PDF of the BOB roadmap (scope since 3 Nov 2026) on a Notion pack page and Goals & Objectives, plus a common-chat post held in the outbox for Sean
- [`agents/feedback-qa.md`](agents/feedback-qa.md) — Feedback QA: reads the Notion inbox, posts the PDF report to the Webex QA space on its own every Friday when there's enough; Confluence for full UATs
- [`agents/announcements.md`](agents/announcements.md) — Team update: week / two weeks / month across every tool → Notion draft → Webex after approval
- [`agents/boom-boom-derek.md`](agents/boom-boom-derek.md) — Boom Boom Derek: Truth Catcher for the Phinamic team (Derek La and Khanh); autonomous, funny-but-clear pings in the Webex common chat (QA space) or "Curaden / Phinamic", details on its Notion page
- [`agents/market-rollout.md`](agents/market-rollout.md) — Market Rollout: Sean's rollout partner for BOB (then the Curaprox app) in the rollout markets; owns the BOB Market Rollouts board's structure (asana-maintenance does routine moves); onboarding tracker, super users, training modules, HQ ↔ partner rhythm. Manual only
- [`agents/app-support.md`](agents/app-support.md) — App Support: writes the answer to every "App Requests & Feedback" form submission on the App Tasks board, hourly in work hours, from the product FAQs, `docs/app-support-faq.md`, the board's history, Jira and Notion (signed as automated); the owner checks each reply (since 13 Nov) and a PC task on Fabian's side adds the approved submitters; Fabian owns every request since 18 Nov (Sean covers Fridays) and gets the changes and anything it can't answer; bugs and product gaps go to Jira via In Development. Fabian's setup: [`docs/app-support-quickstart.md`](docs/app-support-quickstart.md). Mailboxes support@ / info@bobscore.com planned, pending an IT-approved mail connector
- [`agents/growth.md`](agents/growth.md): Growth. BOB user acquisition since marketing stopped supporting it: 90-day plans per market, content calendar, partner kits, event packs, website and store checks, experiments and a funnel (G1 reached → G2 registered → G3 approved = K1 → G4 first BOB). Hands approved clinics to market-rollout. Drafts only
- [`agents/webex-sweep.md`](agents/webex-sweep.md) — Webex Sweep: reads the watched Webex spaces and new meetings (summary, action items, full transcript); logs every item in the Notion Inbox (the check-up log), makes one triage task per item in BOB App › Webex inbox for Sean (chases go on one "Pings to send" reminder instead), comments updates onto Asana tasks; in Webex only a "New in Jira" note in the common chat

## Scope

Before taking any action, check [`SCOPE.md`](SCOPE.md) for hard boundaries.
Never modify `.truth-cache/` directly — it is written only by `notion-sync`.

## MCP Tools Available

| Tool prefix | Service |
|-------------|---------|
| `mcp__cba144a5-138f-455b-8987-f84b72c3c4e9__` | Jira / Atlassian |
| `mcp__58bd2daa-0ddc-4a1b-943b-fea8681cc8c6__` | Notion |
| `mcp__607b64a3-ac1e-4636-a7dd-98ed14f34e34__` | Asana |
| `mcp__github__*` | GitHub (Curadenapps org) |

## Notion Workspace

Root database ID: `86b68fc172dd43ff8ee3219a3a5435f6` (workspace: seandunne)
notion-sync discovers all child page IDs on first run and caches them.
