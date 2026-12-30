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

The Curaprox Apps design system (DESIGN.md, tokens.json / tokens.css, site logos) is in [`docs/design/`](docs/design/): use it for anything visual.

## Skills

Each `skills/<name>/SKILL.md` is the single source; `.claude/skills/<name>/SKILL.md` is a
generated wrapper that registers it natively (Skill tool, `/name`, `skills:` in
subagents), so its description and trigger phrases are already listed in every
session. After adding or renaming a skill run `bash scripts/sync-skill-wrappers.sh`
(`--check` to verify).

- Work: `feedback-qa`, `curaden-communications`, `market-rollout`, `growth`, `dev-triage`, `uat`, `idea-pooler` (market and competitor research into rated product ideas; the pool is [`docs/idea-pool.md`](docs/idea-pool.md))
- Tools and systems: `webex-web` (the only way to work in Webex; load it before any Webex step), `bob-admin`, `bob-support`, `bob-qa` (PC only, the person's own sign-in)
- Shared rules: `asana-writes` (every Asana write), `emoji-signals` (what reactions mean, the weekly reminder round), `brand-check` (approval gates, clinical claims, Webflow gate), `release` (manual only), `roadmap-pack`, `swarm` (building with subagents)

## Agents

Eleven since 2 Dec 2026, each with its own schedule, voice or permissions; everything
else is a skill (`agents/orchestrator.md` §3). Specs in `agents/`, registered as
subagents in `.claude/agents/`. Archived specs: `docs/archive/agents/`.

- [`orchestrator`](agents/orchestrator.md): router; agent status and Inbox check-up; daily board moves (§8); the weekday run-log check (§6a)
- [`truth-catcher`](agents/truth-catcher.md): Notion roadmap vs Asana (BOB App) and the App Tasks intake board; comments signed Truth Catcher
- [`boom-boom-derek`](agents/boom-boom-derek.md): what the Phinamic team owes; daily digest comment on its Confluence page and Jira ticket nudges (no Webex since 2 Dec)
- [`app-support`](agents/app-support.md): answers every "App Requests & Feedback" submission (Fabian owns, Sean covers Fridays); setup [`docs/app-support-quickstart.md`](docs/app-support-quickstart.md)
- [`webex-sweep`](agents/webex-sweep.md): watched Webex spaces and meetings → Inbox log + Asana triage (inside the PC courier)
- [`meeting-notes`](agents/meeting-notes.md): Webex recap or Yogurt recording ([`docs/yogurt.md`](docs/yogurt.md)) → Notion recap page
- [`announcements`](agents/announcements.md): team update draft in Notion → Webex after Sean's Approved
- [`roadmap-watch`](agents/roadmap-watch.md): the Monday roadmap run: Jira → roadmap sync, drift report, pack, common-chat posts
- [`feedback-qa`](agents/feedback-qa.md): Friday QA report from the Notion inbox
- [`market-rollout`](agents/market-rollout.md): rollout markets, onboarding, super users, training; owns the BOB Market Rollouts board's structure
- [`growth`](agents/growth.md): BOB user acquisition drafts in BOB Growth

## Scope

Before taking any action, check [`SCOPE.md`](SCOPE.md) for hard boundaries.
`.truth-cache/` is gitignored scratch space (manual Truth Catcher script, PC roadmap
runs); agents read Notion live.

## Connectors

Use the session's Notion, Asana, Atlassian (Jira / Confluence) and GitHub connectors.
Their tool prefixes differ per Claude account, so don't hard-code them.

## Notion Workspace

Root database ID: `86b68fc172dd43ff8ee3219a3a5435f6` (workspace: seandunne). The
agent tables (registry, run log, outbox, Inbox) are found by ID: `RUNTIME.md`.
