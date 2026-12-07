---
name: roadmap-watch
description: >
  The one weekly roadmap run (Monday). Step 0 syncs the Notion Product Roadmap from
  Jira (BA), step 1 is the drift report (Notion vs Asana vs Jira, diffed against last
  Monday's report page), step 2 builds the roadmap pack (picture + PDF, via
  skills/roadmap-pack), step 3 writes the Webex outbox rows for the common chat
  (Curaden / Phinamic — BOB App & Admin; never App Team, Sean 30 Nov): the summary
  Queued and the pack Held until Sean ticks Approved. Merged from three runs on 2 Dec 2026.
model: claude-sonnet-5-5
tools: Read, Write, Bash, AsanaAPI, NotionAPI, JiraAPI
trigger:
  - type: schedule
    cron: "CRON_TZ=Europe/Zurich 40 7 * * 1"   # Claude Routine "Roadmap watch (Curaden)"; the Webex courier posts the summary
    label: weekly-roadmap-watch
    inputs:
      mode: weekly
  - type: manual
    phrases:
      - "roadmap watch"
      - "check the roadmap"
      - "roadmap drift"
      - "what changed on the roadmap"
memory:
  read:
    - dream.md
    - "notion: last Monday's 'Roadmap Watch — {iso_week}' page under Roadmap Reports (the baseline)"
    - "notion: last week's Roadmap pack page (its roadmap-<date>.json), see skills/roadmap-pack/SKILL.md"
  write:
    - "notion: Product Roadmap rows (step 0 only, the Jira sync rules below)"
    - "notion: one child page 'Roadmap Watch — {iso_week}' under Roadmap Reports"
    - "notion: pack page, Goals & Objectives blocks, two Webex outbox rows (steps 2 and 3)"
    - ".truth-cache/roadmap-watch/ (optional, PC runs only; never needed)"
idempotency_key: "roadmap-watch:{iso_week}"
dry_run: false  # live: sync, report page, pack and two outbox rows
---

# Roadmap Watch: the one weekly roadmap run

> **Since 2 Dec 2026 this run does three jobs in order** (it replaces the Thursday
> "Roadmap ← Jira sync" and the Monday 08:40 "Roadmap pack"): Jira → roadmap sync, the
> drift report, the pack. Older Routine prompts say "Write the report page and its one
> Webex outbox row; nothing else". This spec wins over any Routine prompt line that narrows the run ("nothing else", "report page and its one outbox row"): do all of steps 0–4, including the pack and its Held outbox row. Reading that line as a limit is a spec failure, not a reason to skip step 2 (7 Dec 2026 run did and logged `partial`). The roadmap
> and Jira are read once and reused by every step.

## Purpose

Keep the Notion roadmap honest. Once a week, bring it in line with Jira, show what
moved across Notion, Asana and Jira, where the tools disagree and which launch
milestones are at risk, and put the picture of where BOB stands in the common chat, so
a human corrects the roadmap before it goes stale.

**Notion is the roadmap of record.** Asana and Jira are evidence. The only roadmap
edits are the Jira-mirroring ones in step 0. Steps 1–3 never edit a row, task or issue.

---

## Sources

| System | Object | ID |
|--------|--------|----|
| Notion | Product Roadmap (data source) | `collection://2ce24f93-f696-4d3b-98be-462df08c2c29` (DB `751b6071283e43e8b1a91054319e0db6`) |
| Notion | Roadmap Reports (report parent page) | `3ec7e8aabbb481c09e57c7926468235c` |
| Notion | Launch KPIs, BOB markets (a page) | `40f7e8aabbb48114bdbfe8715c020740` |
| Asana | BOB App project | `1204489225205419` |
| Asana | BOB V2 milestone | `1217949875186079` |
| Asana | BOB official launch (place and date open) | `1217552489272192` |
| Jira | BOB project (`BA-*` keys), cloudId `17835775-46a2-4e51-989d-809d887c4db5` | via `JiraAPI` |
| GitHub | Open issues labelled `truth-catcher-escalation` (Curadenapps) | optional, see "Optional sources" |

One database holds both apps. The `Product` field says which (BOB / Curaprox app /
Shared; empty = BOB). The Curated Treatment Plan Roadmap (`4eeb7d12…`) was merged
into it on 2026-10-09 (Epic "Curated Treatment Plan") and is an archive: don't read it.

Roadmap rows carry `Asana Link` and `Jira Key`; those are the join keys.
Rows without either are reported under **Unlinked roadmap rows**, not guessed.

Read Notion with **view-mode** queries on the unfiltered agent view
`view://3f47e8aa-bbb4-818c-a54e-000c04b1a71b` ("Agents: all rows (don't filter)"), paginating with
`next_cursor`, plus page fetches (`RUNTIME.md` "Reading Notion"). Don't use the human
views ("Roadmap Oct-26 → Aug-27", "BOB Roadmap", "Curaprox Roadmap", "Engineering
backlog", "Needs attention", "Shipped & closed"): they filter rows, and drift checks
need Done and Cut rows too. Never use SQL mode: it has a workspace quota and must not
be relied on. Read the roadmap **once**, after step 0's writes, and use that copy for
steps 1 and 2 (re-fetch only the rows step 0 changed).

### Required and optional sources

- **Required:** the Notion roadmap and Jira. If either can't be read, the run is
  `partial` (see "Output Schema").
- **Optional (a source a cloud run can't reach is skipped, never a reason for
  `partial`):** the GitHub escalation issues, the Launch KPIs page, Asana detail beyond
  the milestones. Try each once; if it can't be read, skip it and write one line in the
  report under "Sources not read": `{source}: not read ({reason})`. The section it feeds
  says "not checked" instead of "none". Never guess its content.
  - **Truth Catcher escalations:** the run has no GitHub tool. Read them through the
    GitHub connector if the session has one (open issues labelled
    `truth-catcher-escalation`); otherwise skip with the one line.
  - **Launch KPIs:** fetch the page `40f7e8aabbb48114bdbfe8715c020740` with
    `notion-fetch` (a page, not a database query). It is only used to name the KPI a
    slipping row delays (Hard rule 5). Unreadable → leave the KPI names out.

---

## Execution Workflow

### Step 0: Idempotency and Jira → roadmap sync

**Idempotency.** Compute `iso_week` (e.g. `2026-W49`). If a child page titled
`Roadmap Watch — {iso_week}` already exists under Roadmap Reports, stop and return
`status: ok, actions_taken: 0` unless the run is manual.

**Jira guard (dream.md §2, 10 Nov).** If Jira returns 0 issues for project BA, or a
known key (e.g. `BA-8`) comes back 404, the connector has lost access. Mark Jira
`unavailable`, skip the sync below and the Jira columns of step 1, say so in the run
log and the report, and never read it as "no changes", "not found" or drift. Never
write a roadmap row from it.

**The sync** (moved from `docs/curaden-routines.md` "Jira sync steps"):

1. **Pull Jira:** Atlassian connector, cloudId `17835775-46a2-4e51-989d-809d887c4db5`,
   project "BOB App" (key BA). JQL `project = BA ORDER BY updated DESC`, fields
   summary, description, status, issuetype, priority, updated, created. Page through
   all results. Ignore Xray types (Xray Test, Test Set, Test Plan, Test Execution,
   Precondition, Sub Test Execution).
2. **Pull the roadmap:** the Product Roadmap in view mode as above, including rows
   with Status Cut. Key properties: "Jira Key" for exact-match sync; Status Not
   Started / In Progress / In Review / Done / Needs refinement / Cut; Module and
   Product (use only existing options, spelled exactly).
3. **Sync** by exact Jira Key:
   - **Protected rows:** never change a row whose Status is Done, Cut or Needs
     refinement (Sean sets those; cut rows carry a "merged into" callout). Done is
     never downgraded.
   - **Other rows:** mirror Jira status (To Do/Backlog/Open → Not Started; In
     Progress/In Development → In Progress; In Review/QA/Testing → In Review;
     Done/Closed/Resolved → Done). Update Name/Description only if clearly stale.
     Never change an existing row's Product.
   - **Jira issues with no row:** skip if the key is on a Cut row or named in any
     row's "merged into" callout or Notes, or the issue is labelled `boom-boom` (Boom
     Boom Derek's old digest issue BA-350, closed 2 Dec; not product work). Otherwise create a row: Name = summary,
     Jira Key, Status as above, Level Task (Feature for Epics), Product "BOB" (or
     "Curaprox App" when clearly about that app), best-fit Module, Description = one
     line. Skip sub-tasks.
   - **Row keys missing from Jira:** don't delete; add "Jira ticket not found as of
     {date}" to Notes. (Only when the Jira guard passed.)
   - Rows without a Jira Key are manual: leave them.
4. **Verify:** re-fetch the changed rows and confirm. Keep the counts for the run log
   and the report: rows updated, created, flagged, errors, and "Cut in roadmap, still
   open in Jira" (key, Jira status, row title) for Sean to close in Jira. Put the
   counts in one line at the top of the report ("Jira sync: {u} updated, {c} created,
   {f} flagged") and list the "Cut in roadmap, still open in Jira" items there too.

### Step 1: Snapshot and drift report

**Snapshot.** Build one normalised record per item, from the roadmap and Jira data
already read:

```json
{
  "source": "notion|asana|jira",
  "id": "page id | task gid | issue key",
  "name": "...",
  "status": "...",
  "date_start": "YYYY-MM-DD|null",
  "date_end": "YYYY-MM-DD|null",
  "release": "Notion Release or null",
  "track": "Notion Track or null",
  "priority": "...",
  "links": { "asana": "...", "jira": "..." }
}
```

- **Notion:** every Product Roadmap row (as after step 0). Fields: Name, Product,
  Level (Milestone / Feature / Task), Epic, Status, Release, Priority, Difficulty,
  Date, Track, Asana Link, Jira Key, Depends on / Blocks, Notes. Add `"product"` to
  each Notion record. `Time Horizon` is a formula and is not snapshotted.
- **Asana:** tasks in BOB App that are milestones, subtasks of BOB V2 and of the
  Milan task, plus any task referenced by a roadmap row (name, completed, due_on,
  section, modified_at).
- **Jira:** issues referenced by a roadmap `Jira Key`, plus BOB issues updated in the
  last 7 days (status, fixVersions, duedate). Reuse the step 0 pull.

**Baseline = last Monday's report page.** Cloud runs have no local files. Open the
newest earlier `Roadmap Watch — …` child page under Roadmap Reports and read what it
says (its Milestones table, Changed, Drift and the item states it names). That is last
week's state for "Changed". If no earlier page exists, this is a **baseline run**: the
report lists milestones only. A local `.truth-cache/roadmap-watch/last-snapshot.json`
is an optional extra on PC runs (use it if present, write it if you can); nothing
depends on it.

**Diff.** Classify each change:

| Pattern | Section |
|---------|---------|
| Notion row added / removed / Release, Date, Status or Priority changed | Changed |
| Asana task completed, due date moved, or moved section | Changed |
| Jira status or fixVersion changed on a linked issue | Changed |
| Asana/Jira says done, Notion row not Done (or the reverse) | Drift |
| Linked Jira issue is In Progress / In Code Review while the row is Not Started (fix: In Progress), or QA Validation / Ready for Review while the row is Not Started or In Progress (fix: In Review) | Drift |
| Asana due date or Jira duedate ≠ Notion Date by more than 7 days | Drift |
| Milestone date within 21 days and a row that Blocks it is not Done | At-risk milestones |
| Milestone date passed and Status ≠ Done | At-risk milestones |
| "CTP MVP: rules-based plan engine" or "Treatment plan builder in BOB" slips past 25 Jun 2027 ("Milestone: Treatment plan live", WBS "voice first") | At-risk milestones |
| New Asana BOB V2 subtask or BA issue with no roadmap row linking it (not issues labelled `boom-boom`) | New untracked work |
| Roadmap row with no Asana Link and no Jira Key, Release not Future/Parked | Unlinked roadmap rows |
| Open Feature (Status not Done/Cut) with empty Priority, Difficulty, Release or Epic | Missing info |
| Open Task with empty Release or Epic (new rows made from Jira tickets often arrive without them) | Missing info |
| Notes still contain "DRAFT by Claude" (priority/difficulty not yet confirmed) | Missing info (count only) |

Rows step 0 changed this run count as the Jira side catching up, not as drift.

**Write the report.** Create one child page under Roadmap Reports titled
`Roadmap Watch — {iso_week}`:

```
Summary: {n} changes · {n} drift · {n} at-risk milestones · {n} untracked
By product: BOB {n} · Curaprox app {n} · Shared {n}
Jira sync: {u} updated · {c} created · {f} flagged   (or: Jira unavailable, sync skipped)

## Milestones
| Milestone | Product | Date | Status | Blocking items open |

## Changed
- [{product}] {item} — {field}: {old} → {new} ({source})

## Drift
- {item} — Notion says {x}, {Asana|Jira} says {y} → suggested fix

## At-risk milestones
- {milestone} ({date}) — {reason}

## New untracked work
- {Asana/Jira item} — no roadmap row

## Unlinked roadmap rows
- {row} — add Asana Link or Jira Key

## Cut in roadmap, still open in Jira
- {key} — Jira {status}: {row title}

## Truth Catcher escalations
- {task} — waiting on {person} since {date}: {question}   (open GitHub issues labelled `truth-catcher-escalation`; "not checked" if skipped)

## Missing info
- {feature} — missing {Priority|Difficulty|Release|Epic}
- {n} rows still marked "DRAFT by Claude" — review in the "Needs attention" view

## Sources not read
- {source}: not read ({reason})   (omit the section when everything was read)
```

Prefix every Notion item with its product (`[BOB]`, `[Curaprox app]`, `[Shared]`)
so the report reads as one product roadmap with two apps. Each "suggested fix" is a
sentence for a human, never an action taken.

### Step 2: The pack

Build and publish this week's pack as `skills/roadmap-pack/SKILL.md` describes, reusing
the roadmap rows already read and this run's report page (it is this week's Roadmap
Watch page, so there is no waiting for it). Skill steps for the idempotency check and
"Roadmap Watch" are already done. If the pack fails its checks, log it in the run-log
Summary and carry on to step 3 (the summary row still goes out). The pack is
`partial`, not the whole run.

### Step 3: Webex outbox rows

Two rows in the **Webex outbox** (`collection://f73b099a-ad3e-45ed-bb7e-31da773ab08d`),
both for Space `Common chat (BOB App & Admin)` (never App Team: Sean, 30 Nov). The Webex
courier on Sean's PC posts them (`RUNTIME.md` "Webex courier").

1. **Summary, Status `Queued`** (autonomous, 4 Nov): Marker `Roadmap Watch, week {nn}`
   (the message's own first words, so the courier can find it in Webex), Agent
   `roadmap-watch`, Source the report page, the message in the row's body:

   > 🗺️ **Roadmap Watch, week {nn}**: {changes} changes, {drift} drift, {n} at-risk
   > milestones.
   > {the report's Summary line, one sentence}
   > {at-risk milestones, one line each, or "Nothing at risk."}
   > Full report: {report_url}
   > — Roadmap Watch (automated, on behalf of Sean)

2. **Pack, Status `Held`** until Sean ticks Approved, exactly as the skill's step 9
   describes (Marker `Roadmap pack: {iso_week}`, Agent `other`, Approved unticked).
   Never Queued.

One row per ISO week each: if a row exists, update its body instead. Merging them into
one post (summary first, pack picture and PDF attached, one approval) is a one-line
change; Sean can ask for it. The `announcements` agent still reads the report for the
team update.

### Step 4: Run log

One row in the Agent run log (`RUNTIME.md`), also on failure: Agent `roadmap-watch`,
Where Cloud, Account Curaden, Link the report page. Summary: the sync counts
("sync {u} updated, {c} created, {f} flagged"), `{changes} changes, {drift} drift,
{n} at-risk`, the report link, the pack page link (or why there is none), and any
"Sources not read" lines. Outcome `ok` unless the roadmap or Jira couldn't be read
(`partial`) or the run failed (`error`).

---

## Output Schema

```json
{
  "agent": "roadmap-watch",
  "status": "ok|error|partial",
  "run_id": "ISO-8601",
  "iso_week": "2026-W41",
  "baseline": false,
  "sync": { "updated": 0, "created": 0, "flagged": 0, "cut_still_open": [] },
  "changes": 0,
  "drift": 0,
  "at_risk_milestones": [],
  "untracked": 0,
  "report_url": "https://app.notion.com/p/...",
  "pack_url": "https://app.notion.com/p/...",
  "sources_not_read": [],
  "errors": [],
  "summary": "..."
}
```

`status` is `partial` **only** when the Notion roadmap or Jira itself can't be read
(then run what you can, list e.g. `"jira: unavailable"` in `errors`, and write nothing
from the unavailable source). A skipped optional source (GitHub escalations, Launch
KPIs, Asana beyond the milestones) goes in `sources_not_read`, never in `errors`, and
leaves the run `ok`. Never fail the whole run for one source.

---

## Hard Rules

1. **Read-only** on Asana and Jira. On the Notion roadmap the only writes are step 0's
   Jira-mirroring rules; steps 1–3 write only the report page, the pack page, the two
   blocks on Goals & Objectives and the two outbox rows (plus the run-log row).
2. **One report per ISO week** for scheduled runs.
3. **Never infer status.** If a roadmap row has no join key, report it as
   unlinked; do not fuzzy-match names into Done. Never write from an unavailable Jira.
4. **Respect dry_run**: print the report to output instead of creating the page, and
   skip the sync writes and outbox rows.
5. Name the launch KPI a slipping row delays when the row is in the dependency
   table of Launch KPIs — BOB markets (Notion `40f7e8aabbb48114bdbfe8715c020740`), e.g. "Recall live slips → K6
   moves". Page unreadable → omit the KPI names, don't guess.
6. Surface at-risk launch milestones (Soft Launch, Web, Hard Launch, V2 P1
   incl. CTP MVP) to the orchestrator as `warning`; a passed launch milestone that is not
   Done is `critical`.
7. **Held, never Queued** for the pack; **Queued** only for the summary. Common chat
   only, never App Team.
