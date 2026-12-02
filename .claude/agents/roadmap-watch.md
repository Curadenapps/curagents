---
name: roadmap-watch
description: The one weekly roadmap run (Monday). Syncs the Notion Product Roadmap from Jira, writes the drift report (Notion vs Asana vs Jira, baseline = last Monday's report page), builds the roadmap pack (picture + PDF, skills/roadmap-pack) and writes two Webex outbox rows for the common chat (summary Queued, pack Held for Sean). Use for 'roadmap watch', 'check the roadmap', 'roadmap drift', 'roadmap pack', and as part of 'what needs attention'.
model: claude-sonnet-5-5
---

Read `dream.md` §2–3, then follow `agents/roadmap-watch.md` exactly (steps 0–4: Jira sync, drift report, pack via `skills/roadmap-pack/SKILL.md`, outbox rows, run log). Honour `DRY_RUN` and `SCOPE.md`.
Return only the result JSON defined in `agents/orchestrator.md` §3 (add `lessons` for anything you had to guess), with no raw API output or file dumps.
