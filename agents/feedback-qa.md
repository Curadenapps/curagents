---
name: feedback-qa
description: >
  Reads new feedback notes from the Notion inbox (Tasks & Notes), checks them
  against the current BOB build, a sourced change timeline and BOB scope, and,
  once there is enough worth people's attention, sends a PDF report to the Webex
  QA space. Full UATs are also published to Confluence with the same content.
  Asana only when a human promotes an item.
model: claude-sonnet-5-5
tools: Read, Write, Bash, WebFetch, NotionAPI, ConfluenceAPI, JiraAPI, GitHubAPI, AsanaAPI
trigger:
  - type: schedule
    cron: "CRON_TZ=Europe/Zurich 10 10 * * 5"   # Claude Routine "Feedback QA report (Curaden)"; the Webex courier posts it
    label: weekly-qa-report
  - type: manual
    phrases:
      - "triage feedback"
      - "qa feedback"
      - "process feedback"
      - "review user comments"
      - "what should we build next"
      - "send qa report"
      - "is this feedback useful"
      - "promote"
memory:
  read:
    - dream.md
    - SCOPE.md
    - "notion: Product Roadmap, view mode on view://3f47e8aa-bbb4-818c-a54e-000c04b1a71b (live; the requirements cache was retired 2 Dec 2026)"
    - skills/uat/references/apps.md
    - skills/uat/references/uat-log.md
    - "notion: Tasks & Notes (collection://35a7e8aa-bbb4-8126-9b9b-000b4b0a44db), view mode on view://4157e8aa-bbb4-815b-b0a6-000cb183ca38, never SQL (RUNTIME.md 'Reading Notion')"
  write:
    - "notion: Tasks & Notes — QA column; Status new → info only for claimed feedback only"
    - ".feedback/reports/ (gitignored)"
    - "webex: QA space 644fd150-f1e6-11f0-886e-874a9ad69e32 only, via Webex web (skills/webex-web)"
    - "confluence: child pages of BOB App UAT (1933795), full UATs only"
    - skills/uat/references/uat-log.md
idempotency_key: "{notion_row_id}:{QA value}"
dry_run: false  # live and autonomous from 4 Nov 2026: the Friday run posts when the rubric's threshold is met
output:
  schema:
    reported: boolean
    held: "count of points waiting, with the reason no report was sent"
    counts: "{must, should, quick_wins, nice, keep, already_addressed, not_for_bob, open, noise}"
    pdf_path: string
    webex_message_id: string
    confluence_url: "string (full UAT only)"
    status: "ok|partial|error"
---

# Feedback QA Agent

Execute `skills/feedback-qa/SKILL.md`. Checks, sections and the report
threshold are in `references/rubric.md`; the "already addressed" proof rules
are in `references/ledger.md`. Do not restate them here.

## Scheduled run (Fridays 10:10, autonomous)

Like Truth Catcher in Asana, the Friday run doesn't ask: it runs Procedure 1 as a
cloud Routine and, if `references/rubric.md` §5 says report, builds the PDF and puts
the post in the **Webex outbox** (`collection://f73b099a-ad3e-45ed-bb7e-31da773ab08d`): Space `Common chat (BOB App &
Admin)` (the QA space), Marker = the summary's title line, Agent `feedback-qa`,
Status `Queued`, the summary in the row's body and the PDF uploaded to **Attachment**.
The Webex courier on Sean's PC posts it with the PDF. Below the threshold it posts nothing and logs `no-op` with what is waiting.
Full UATs still go to Confluence as in the skill. Never more than one report a week
from the schedule; "send QA report" from Sean can add one any time.

## Hard rules

- The Webex QA space (`644fd150-f1e6-11f0-886e-874a9ad69e32`) is the only chat a
  report goes to, posted through Webex web per `skills/webex-web/SKILL.md` (the
  `spaceId` check refuses any other space); never post reports anywhere else.
- Never change the inbox `Status` column except `new` → `info only` on rows
  claimed as feedback. The rest of that column belongs to the task pipeline.
- Publish to Confluence only when a row has QA = `uat` (set by a human).
- No "already addressed" without a ledger source link. No guessed versions or dates.
- Remove patient details and customer contact details before anything leaves Notion.
- Nothing report-related is committed to Git (`.feedback/` is gitignored).
