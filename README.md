# Curadenapps Agents

Automated agents and invokable skills for Curaden's BOB App and cross-tool workflows.
Works with Claude Code and any model that reads markdown agent definitions.

---

## System Architecture

```
README.md          ← You are here. System overview and entry point.
CLAUDE.md          ← Claude Code instructions (auto-loaded by Claude)
SCOPE.md           ← Hard boundaries: what this system can and cannot do
RUNTIME.md         ← Where each agent runs (PC vs cloud), schedules, run log, monitoring
│
├── skills/        ← SKILL & SCOPE — invokable on demand by any session
│   └── curaden-communications/
│       ├── SKILL.md            ← Main entry point (3 procedures)
│       └── references/         ← Procedure-level config (JQL, templates, repo details)
│
├── agents/        ← Agent specs (single source of truth, incl. model tier)
├── .claude/agents/← Thin Claude Code subagent wrappers → agents/*.md, with the skills each preloads;
│                    plus the swarm roles builder, verifier, skill-smith
├── .claude/skills/← Native skill registration: generated wrappers → skills/*/SKILL.md
│                    (scripts/sync-skill-wrappers.sh) and vendored skills (unslop)
├── .claude/workflows/ ← Saved multi-agent workflows: attention-swarm, build-swarm
│
├── src/           ← API integrations (Notion sync, Asana read/write, Figma poll)
├── scripts/       ← gate.ts (cheap pre-run change checks), run-agent.sh (headless CI runner),
│                    render-pdf.ps1 (team update PDF); webex-post.js, webex-read.js,
│                    webex-meetings.js (all Webex work via the browser, see skills/webex-web)
├── templates/     ← team-update.html: Curaprox-styled PDF report for the announcements agent
├── .github/       ← GitHub Actions: sync-and-scan, figma-diff
└── .planning/     ← GSD project planning docs (roadmap, requirements, state)
```

---

## Skill & Scope

Skills are invokable by any Claude session. Trigger by phrase — no manual setup.

### `curaden-communications` → [`skills/curaden-communications/SKILL.md`](skills/curaden-communications/SKILL.md)

| Trigger phrase | Procedure | What it does |
|----------------|-----------|-------------|
| "sync revolvenote" | RevolveNote Weekly Sync | Stage + push latest RevolveNote app to `github.com/Curadenapps/revolvenote` |
| "sync BOB to Notion" | Jira-Notion BOB Sync | Mirror all open BOB Jira issues into Notion pages (create or update) |
| "run BOB broadcast" | Moved to the announcements agent | The BOB weekly is part of the Thursday team update |

Config details for each procedure: [`skills/curaden-communications/references/`](skills/curaden-communications/references/)

### `growth` → [`skills/growth/SKILL.md`](skills/growth/SKILL.md)

User acquisition for BOB since marketing stopped supporting it (25 Nov 2026), used by the
`growth` agent. Notion home: BOB Growth (Growth experiments + Content calendar), under the
BOB App hub. Phrases: "growth plan {market}", "content calendar", "draft post {topic}",
"partner kit {market}", "event prep {event}", "website check", "store listing check",
"new experiment {idea}", "growth pulse", "growth review".

### `market-rollout` → [`skills/market-rollout/SKILL.md`](skills/market-rollout/SKILL.md)

Rollout support for the 2027 markets: UAE (Apr 2027) and Switzerland, the main market (May, waiting on Higi); then Slovenia and South Africa (Aug, on hold), USA and Japan (Sep); Germany self-service, Italy and Brazil parked. Calendar and stages live on the Notion Market rollout system page; to-dos on the Asana board BOB Market Rollouts. Used by the
`market-rollout` agent; Notion home is the BOB Academy, where partners and staff learn
BOB (training modules with their How-to guides, the onboarding tracker, the FAQs, and the
"Partner onboarding: BOB setup and training" page, one flow for every partner and internal
team). The reusable onboarding email is "Template — Partner onboarding email" under
Curaden App Hub → Templates.

| Trigger phrase | What it does |
|----------------|-------------|
| "rollout status [market]" | Gate, people, training, partner rhythm; writes the market page's Rollout status |
| "onboard {person} for {market}" / "super user for {market}" | Onboarding plan, tracker row, Admin Console access request draft for Phinamic |
| "build module {topic}" / "training plan for {market}" | Module draft from the catalogue (M0–M9, C1–C2); market training plan |
| "partner prep {market}" / "partner follow-up {market}" | Agenda and pre-read; decisions, actions, follow-up draft, proposed Asana tasks |
| "what can Blanca take" | Marketing-side items Sean could hand to Blanca |

### `webex-web` → [`skills/webex-web/SKILL.md`](skills/webex-web/SKILL.md)

The one way every agent works in Webex, through Webex web on Sean's own sign-in
(the desktop app's built-in browser, Claude in Chrome as fallback; no bot tokens).

| Need | Script | Recipe |
|------|--------|--------|
| Post a message (with @mention), or a message + PDF | `scripts/webex-post.js` | 1, 2 |
| Read a space, check a post landed once | `scripts/webex-read.js` | 3 |
| Meeting recaps: AI summary, action items, full transcript, recording frames | `scripts/webex-meetings.js` | 4 |

---

## Agent Roster

Agents share a common YAML frontmatter schema (trigger, memory, idempotency_key,
dry_run, output schema) and are invokable by the orchestrator, GitHub Actions,
or Claude Code subagents (`.claude/agents/`). Each has a strictly fenced domain.

### Orchestration

| Agent | File | Role | Trigger |
|-------|------|------|---------|
| Orchestrator | [`agents/orchestrator.md`](agents/orchestrator.md) | Master router for interactive runs: dispatches to the right agent, answers "agent status" and "inbox check-up" from Notion, files escalations in the Inbox | Manual, webhooks (schedules call agents directly) |

### Core Governance

| Agent | File | Role | Trigger |
|-------|------|------|---------|
| Truth Catcher | [`agents/truth-catcher.md`](agents/truth-catcher.md) | Notion vs Asana alignment on BOB App, plus intake tracking on App Tasks, Requests & Feedback (untriaged, unanswered, stuck; live since 12 Oct) | Claude Routine, weekdays 07:58 + 13:58 Zurich |
| Boom Boom Derek | [`agents/boom-boom-derek.md`](agents/boom-boom-derek.md) | Truth Catcher for the Phinamic team (Derek La and Khanh): ledger of what they owe across Webex, Jira, Confluence, recaps and Asana, checked against the roadmap; pings the team in the Webex common chat (QA space) or "Curaden / Phinamic" | Scheduled task on Sean's computer, weekdays 08:45 Zurich (Mon rundown, Tue–Fri nudges) + manual "boom boom"; live, posts through Webex web in the desktop app's built-in browser (no token) |
| Brand Asset | [`agents/brand-asset.md`](agents/brand-asset.md) | RACI approval gates, taxonomy enforcement, audit trail | Asana section_changed webhook |
| Asana Maintenance | [`agents/asana-maintenance.md`](agents/asana-maintenance.md) | Kanban routing, update snippets, directive parsing, audit trail writes | Asana comment webhook / 5-min poll |

### Data & Integrations

| Agent | File | Role | Trigger |
|-------|------|------|---------|
| Notion Sync | [`agents/notion-sync.md`](agents/notion-sync.md) | Owns `.truth-cache/` — fetches Notion requirements, roadmap, brand guidelines | Weekdays every 4h, before truth-catcher (gated on Notion edits) |
| Figma | [`agents/figma.md`](agents/figma.md) | Library monitor, export validator, design diff detection | Weekday CRON (gated) + Figma webhook |
| Webflow | [`agents/webflow.md`](agents/webflow.md) | Publishing gate, brand compliance, clinical claims check, asset sync | brand-asset approval event + manual |
| GitHub | [`agents/github.md`](agents/github.md) | PR/commit linkage to Jira and Asana (Curadenapps org) | GitHub PR + push webhooks |
| Release | [`agents/release.md`](agents/release.md) | Release notes, Notion changelog, GitHub tag, Webflow update | Manual only — "cut release v*" |
| Roadmap Watch | [`agents/roadmap-watch.md`](agents/roadmap-watch.md) | Weekly drift report: Notion BOB + Curated Treatment Plan roadmaps vs Asana and Jira | PC task Mon 08:00 (report + common-chat summary in Webex) + manual "roadmap watch" |
| Market Rollout | [`agents/market-rollout.md`](agents/market-rollout.md) | Rollout partner for BOB (then the Curaprox app) in UAE, CH, Slovenia, South Africa, USA, Japan (Italy parked): audiences, onboarding tracker, Admin Console super users, training modules, partner prep and follow-ups. Drafts only; Sean sends, approves and grants | Manual only — "rollout status", "onboard … for …", "build module …" |
| Growth | [`agents/growth.md`](agents/growth.md) | BOB user acquisition: 90-day plans per market, content calendar and posts in Sean's voice, partner kits, event packs, website and store checks, experiments, funnel G1–G4 against the Launch KPIs. Drafts only; Sean or the partner publishes | Manual + Claude Routine Mon 09:10 "Growth pulse (Curaden)" once created |
| App Support | [`agents/app-support.md`](agents/app-support.md) | Writes the answer to every "App Requests & Feedback" form submission (signed as automated) from the product FAQs and what it has learned; the owner checks it and adds the submitter to send it (since 13 Nov), hands Fabian (owner of every request since 18 Nov; Sean covers) the exact change and anything it can't answer, closes on their confirm; bugs and product gaps to Jira via In Development. Fabian can run it too ([`docs/app-support-quickstart.md`](docs/app-support-quickstart.md)). Mailboxes support@ / info@bobscore.com planned, pending IT | Claude Routine hourly 07:20–19:20 weekdays (Curaden) + manual "app support" |
| Announcements | [`agents/announcements.md`](agents/announcements.md) | Weekly / two-week / monthly team update from meetings, Asana, Notion, Jira, GitHub and agent reports; Notion draft → Webex after approval | Claude Routine Thu 14:00 Zurich (draft) + manual "team update", "post it" |

### Model tiers and swarming

Each agent's `model:` frontmatter is the single source for its tier. Workflows, `package.json`
scripts and `.claude/agents/` wrappers all use the same tier.

| Tier | Agents | Why |
|------|--------|-----|
| Haiku 4.5 | notion-sync, figma, github, asana-maintenance | Mechanical work: poll, diff, link, route |
| Sonnet 5.5 | orchestrator, truth-catcher, boom-boom-derek, webex-sweep, roadmap-watch, webflow, meeting-notes, feedback-qa, announcements, market-rollout, app-support, growth, builder, verifier | Judgement on structured data, building to a Brief |
| Opus 5.5 | brand-asset, release, skill-smith | Approval gates, clinical claims, releases, skills other agents depend on |

Swarms follow [`agents/orchestrator.md`](agents/orchestrator.md) §3: **skills** say how
(single source in `skills/`, registered natively in `.claude/skills/`), **agents** say who
(role, tier, tools, preloaded `skills:`), **workflows** say in what order
(`.claude/workflows/`). Every swarm runs Frame → Scout → Plan → Brief → Dispatch →
Verify → Integrate and learn: builders work in their own worktrees, a verifier checks
each package against its Brief, nothing is pushed, merged or posted without Sean's yes,
and lessons become skill updates so the next run starts smarter.

### Scheduled runs and token budget

| Workflow | Schedule (UTC) | Change check (no LLM) | Claude run |
|----------|----------------|-----------------------|------------|
| `sync-and-scan.yml` | Manual (scheduled scan moved to the Claude Routine) | Notion edits since last sync → Asana events since last token | notion-sync (Haiku) → truth-catcher: `scripts/truth-scan.ts` does the checks and posting, Sonnet only judges unlinked tasks |
| `figma-diff.yml` | Weekdays 07:00 | Figma file `lastModified` | figma (Haiku) |

`.truth-cache/` is saved between runs with `actions/cache`. Every run writes model, turns
and cost to the job summary. Dispatch with `force: true` to skip the change checks.

---

## Core Philosophy

| Layer | Tool | Role |
|-------|------|------|
| **The Constitution** | Notion | Immutable strategic requirements and brand guidelines. Source of truth. |
| **The Frontier** | Asana | Execution layer — feedback, comments, tasks, moving parts. |
| **The Engine** | This repo | Bridges the two. Enforces Notion's truth onto Asana's chaos. Stays self-documented. |

The Truth Catcher exists because the gap between strategy (Notion) and execution (Asana) is where scope creep lives.
Skills exist because recurring sync/broadcast workflows should not require human context-switching.

---

## Governance

See [`SCOPE.md`](SCOPE.md) for hard boundaries — what this system can and cannot do.

Key rules:
- Clinical/medical claims require Legal gate before any asset ships
- Truth Catcher cannot take destructive Asana actions: it comments, and marks a task complete only when it is obviously done (it tells Sean each time)
- `.truth-cache/` is auto-synced from Notion — never edit manually
- Brand assets need `[Agent Audit: Approved by {Name} on {Date}]` before Done transition

---

## Setup

```bash
git clone https://github.com/Curadenapps/curagents.git
cd curagents
npm install
cp .env.example .env   # populate credentials
```

Required environment variables:

| Variable | Purpose | Agent |
|----------|---------|-------|
| `ANTHROPIC_API_KEY` | Claude model access | All |
| `NOTION_API_KEY` | Notion REST API (`ntn_...` internal integration token) | notion-sync |
| `NOTION_ROOT_DATABASE_ID` | `86b68fc172dd43ff8ee3219a3a5435f6` | notion-sync |
| `ASANA_ACCESS_TOKEN` | Asana API | truth-catcher, brand-asset, asana-maintenance |
| `ASANA_PROJECT_GID` | BOB App project GID — App Requests is a section within this project | truth-catcher, asana-maintenance |
| `ASANA_WEBHOOK_SECRET` | HMAC secret for webhook verification | asana-maintenance |
| `FIGMA_API_TOKEN` | Figma REST API token | figma |
| `FIGMA_FILE_KEY` | BOB design system Figma file key | figma |
| `WEBFLOW_API_TOKEN` | Webflow REST API v2 token | webflow |
| `WEBFLOW_SITE_ID` | Curaden Webflow site ID | webflow |

For Claude Code setup: see [`CLAUDE.md`](CLAUDE.md).

---

## Known Gaps

| Gap | Impact |
|-----|--------|
| Figma file key / Webflow site ID not set | figma and webflow agents run in config-error state |
| Asana webhook not registered | asana-maintenance and brand-asset webhooks don't fire; scheduled scan uses the Asana events gate |
| `DRY_RUN=true` everywhere | No live writes to any system |
| roadmap-watch has no CI workflow | Weekly report runs only when triggered manually |
| `NOTION_MEETING_NOTES_DB_ID` not set | meeting-notes writes recaps as child pages of Decision Log & Meeting Recaps; Fireflies is only a fallback (Webex summaries + transcripts come first) |
| Notion AI meeting notes need a Business plan | announcements reads meetings from Decision Log & Meeting Recaps instead |
| Webex bot tokens get culled after a few days | every agent posts and reads through Webex web on Sean's sign-in (`skills/webex-web`); Webex steps need his machine |
| Webex web allows one live tab per browser | with Sean's own Webex tab open, ours is online ~15–20 s per load; `webex-post.js` posts in one call and retries safely with a marker |
| Webex meeting summaries need Sean signed in to Webex in the desktop app's browser | the Thursday Routine can't read them; the "post it" session adds them. Recording playback also needs his `curaden.webex.com` site sign-in |
| Webex needs Sean's PC (IT blocks browser automation on the Curaden account) | cloud Routines on Curaden write Webex posts to the Notion Webex outbox; the one PC task, the Webex courier on the Personal desktop app, posts them 4 times a weekday. PC off or Webex signed out: posts wait (Boom Boom pings expire at 18:00) |
