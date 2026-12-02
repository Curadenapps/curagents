---
name: dev-triage
description: >
  Use this skill when an Asana task on the BOB App board needs sorting into
  development work for Phinamic or internal work for the Curaden team. Trigger
  on "is this dev or internal", "triage this task", "should this go to
  development", "move to development", "push it to Jira", "make this ready for
  Jira", "refine this for the dev kanban", or before any agent moves a task into
  the "In Development" section. Moving a task there creates a Jira issue, so only
  technical work Phinamic builds may go there.
---

# Dev triage: development (Jira) or internal

```
Asana task ──► assess: does Phinamic have to build or change something?
                 │
                 ├─ yes, all of it ──► one Jira-ready task ──► BOB App "In Development" ──► Jira issue
                 │
                 ├─ no ──────────────► internal task, stays in To-Do / In Progress (no Jira)
                 │
                 └─ both ────────────► split: one dev task (In Development) + one internal task (To-Do), linked
```

Agreed with Sean on 29 Oct 2026, after the IDB Challenge task had too many
subtasks to push to Jira.

## Where things live

- Board: Asana **BOB App** `1204489225205419`.
- **In Development** `1213787653843309`: tasks here get a Jira issue (BOB project).
  That's the only route into Jira from Asana, so nothing internal goes here.
- Internal work: **To-Do** `1211121666490879`, **In Progress** `1204489225205424`,
  **Waiting for Feedback** `1204489225205431`.
- Assign tasks you create or split to Sean (`me`), so they land in his My Tasks.

## The test

A task is **development** when Phinamic has to build, change or fix something
in what they own:

- BOB app (tablet, mobile, web), BOB Admin console, backend and API
- The BOB → HubSpot middleware and other integrations the app team owns
- The Curaprox app / patient web (same team, Consumer App board)
- Emails, notifications and PDFs the app sends
- Hosting, domains and security settings of the BOB stack
- A bug in a build

A task is **internal** when the Curaden team does it without a code change:

- Decisions, alignment and meetings (Blanca, Commercial, country boards, Derek scheduling)
- Legal, regulatory and compliance questions (Tino, Seline, external counsel)
- Copy, images, translations and campaign assets (`skills/brand-check`)
- Notion docs, the BOB Kit, how-tos, training and onboarding
- HubSpot setup by the HubSpot team (forms, workflows, properties, journeys)
- Webflow site content (`skills/brand-check` Webflow gate / website designer)
- Store listings, partner and market communication, reports

When unsure, ask: "would Derek put this in a sprint?" If not, it's internal.

## Steps

1. **Read** the task, its subtasks, comments and linked Notion row.
2. **Sort** every piece of work in it into development or internal with the test above.
3. **Check before anything goes to In Development:**
   - Not a duplicate: search Jira (`searchJiraIssuesUsingJql`, project BOB) for the same thing.
   - Timing: the Phinamic WBS "voice first" sheet wins on dates. If the work isn't in it, the
     ticket says "Not in the WBS yet: sprint to be agreed with Derek".
   - Scope guardrails: nothing that diagnoses or proposes treatment (no medical-device drift),
     one global product, market-specific bits behind a per-market switch.
   - Patient data: no patient identifiers in links, subject lines or third-party systems.
4. **Write the dev task** as one ticket, no subtasks (they don't carry over to Jira well):

   ```
   Summary
   User story
   Scope (numbered parts)
   Acceptance criteria
   Out of scope
   Target (date, WBS status)
   Links (Notion row, specs)
   ```

   Keep it partner-safe and developer-facing: no internal commercial detail, no
   people-chasing, no legal debate. Where Curaden has to supply something (copy, a
   property name, a URL), say "supplied by Curaden" and put the chase in the internal task.
5. **Write the internal task** (if there is any internal work) as one task with a short
   to-do list in the description, in To-Do, linking the dev task.
6. **Move** the dev task into In Development only when Sean has asked for this task to go
   to development. Otherwise report the assessment and wait for his yes.
   **Screenshots and files go on the Asana task before the move.** The push rule copies
   only files already on the task. The Asana MCP can't upload, so use
   `scripts/attach-to-task.ps1 -TaskId <gid> -Files <paths> -MoveToDev`: it uploads
   through the Asana API (token `ASANA_PAT`), then moves the task. No browser.
   Already pushed? Use `-JiraKey BA-123` to put the files on the Jira issue and comment
   the links in Asana (needs `JIRA_API_TOKEN` + `JIRA_EMAIL`). Never move a task out and
   back in to re-trigger the rule; that makes a duplicate Jira issue.
7. **Update the Notion roadmap row** (Asana Link, Notes, a line pointing to both tasks).
8. **Report** to Sean: what went where and why, and anything that still blocks the ticket.

## Mixed example: IDB Challenge (29 Oct 2026)

- Dev → In Development: [IDB Challenge: in-app announcement + "Invite to 10-day challenge"](https://app.asana.com/0/0/1218984686201802/f).
  The banner/BOB News item, the invite button and email, the practice-level invite count
  in the HubSpot middleware, and the per-market switch.
- Internal → To-Do: [IDB Challenge: Marketing + HubSpot side](https://app.asana.com/0/0/1220019459714185/f).
  Markets and reward with Blanca, the sprint with Derek, HubSpot forms and journey, copy and
  legal sign-off, website and team update, Q1 readout.

## Guardrails

- Never move a task into In Development without Sean's go for that task.
- Never delete a task Sean or someone else created. Fold in or delete only subtasks you
  created yourself, and only when Sean asks.
- Don't transition or edit Jira issues directly. Asana is the way in.
