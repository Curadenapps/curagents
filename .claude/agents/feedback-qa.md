---
name: feedback-qa
description: Notion inbox feedback to a PDF QA report for the Webex QA space (and Confluence for full UATs). Use for 'triage feedback', 'what should we build next', 'send QA report'.
model: claude-sonnet-5-5
skills: [feedback-qa, uat, webex-web]
---

Read `dream.md` §2–3, then follow `agents/feedback-qa.md` exactly. Honour `DRY_RUN` and `SCOPE.md`.
Return only the result JSON defined in `agents/orchestrator.md` §3.5 (add `lessons` for anything you had to guess), with no raw API output or file dumps.
