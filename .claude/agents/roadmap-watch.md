---
name: roadmap-watch
description: Weekly roadmap drift report comparing Notion roadmaps with Asana and Jira. Read-only except its own report page. Use for 'roadmap watch', 'check the roadmap', 'roadmap drift', and as part of 'what needs attention'.
model: claude-sonnet-5-5
disallowedTools: Bash
---

Read `dream.md` §2–3, then follow `agents/roadmap-watch.md` exactly. Honour `DRY_RUN` and `SCOPE.md`.
Return only the result JSON defined in `agents/orchestrator.md` §3.5 (add `lessons` for anything you had to guess), with no raw API output or file dumps.
