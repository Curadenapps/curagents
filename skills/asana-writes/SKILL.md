---
name: asana-writes
description: >
  The rules every agent and skill follows when it writes to Asana: comments, task and
  subtask creation, section moves, completing, followers, the hand-off to Jira, and the
  standard update and audit formats. Replaces the asana-maintenance agent (archived
  2 Dec 2026), which cloud Routines couldn't call and which sat in dry run. Load it
  before any Asana write. Also use for 'route task', 'post update', 'asana hygiene',
  'process the CMD comments on X'.
---

# Asana writes

Until 2 Dec 2026 every Asana write was meant to go "through asana-maintenance", a
separate agent. In practice it was set to dry run, cloud Routines had no way to call
it (App Support logged exactly that on 26 Nov), and six specs wrote to Asana directly.
So the rules now travel with the writer: each agent writes its own Asana changes and
follows this skill. Nothing else changes about who may write what.

## Read first

- `dream.md` §3: each agent's contract says what it may write. This skill says how.
- The writer's own spec for its voice, signature and which boards it touches.

## Who writes what (from `dream.md` §3)

| Writer | May write |
|--------|-----------|
| truth-catcher | Comments on misaligned tasks (signed Truth Catcher); marking an obviously finished task complete ("Closing done tasks") or one Sean reacted ✅ to; the weekly reminder round's ⏰ comments and Sean's 📌 tasks (`skills/emoji-signals`) |
| app-support | Replies on form tasks, a follower add, one "{Owner}: change in {system}" subtask, a move to Awaiting Feedback, completing after the owner confirms, one dev ticket moved to In Development; the owners' "App Support: needs you" tasks |
| webex-sweep | Triage tasks in BOB App › Webex inbox, update comments on matching tasks, the "Pings to send (Webex Sweep)" reminder |
| orchestrator §8 | Section moves by rules M1–M3 and ticked subtasks; the standing task "Orchestrator: board moves to decide" and its subtasks |
| market-rollout | Structural edits on BOB Market Rollouts `1220436356920176` after Sean says go; routine moves there by directive |
| practice approvals (`skills/bob-admin`) | Exception subtasks on the owner's "needs you" task; duplicate sign-up tasks on App Tasks |
| boom-boom-derek | Only on Sean's "delegate it": Derek's closed items as comments or ticks, each with its source |
| feedback-qa | Only on a human's "promote": one task per promoted point |
| `skills/dev-triage`, `skills/brand-check` | As those skills say (a dev ticket and an internal task; an `[Agent Audit]` approval comment) |

Anyone else: no Asana writes. A write not in the writer's contract needs Sean's yes.

## Rules for every write

1. **One call at a time.** Never write to the same task from two parallel subagents;
   a swarm's builders never write Asana at all (`skills/swarm`).
2. **Idempotent.** Before writing, read the task's recent stories and subtasks. Every
   comment carries the writer's signature or marker; if the same marker for the same
   event is already there, skip. Create a task or subtask only after searching for it
   (`search_tasks`, the exact title, `completed: false`).
3. **Never destructive.** Never delete tasks, sections or projects, never archive a
   project, never create sections (no API tool can; flag a missing section to Sean and
   skip the move).
4. **Move only on a rule or a request.** A section move needs a rule in the writer's
   spec or an explicit request; never infer one from narrative.
5. **Jira hand-off.** Moving a BOB App task into In Development makes the Jira BA
   issue and copies the task's files: put screenshots on the task first (To-Do →
   attach → move). Never move it out and back in: that duplicates the issue.
6. **Followers by user gid, never by email.** `add_followers` rejects emails (App
   Support, 17 Nov). Look the user up first; a guest who isn't in the workspace can't
   be added by the connector: hand that to the owner.
7. **Voice and signature.** The connector writes as the account's user (Sean on
   Curaden, Fabian on his). Comments are in the voice the writer's spec says and always
   signed as the automated agent; never present an agent's message as a person's.
8. **No personal data out of place.** Never copy a requester's or clinician's name or
   email from one task into another, a comment elsewhere, Notion or Webex. No patient
   data anywhere.
9. **Dry run on request.** "Dry run" lists the writes instead of making them.
10. **Log it.** Every write goes in the run's run-log Summary or body (task link and
    what changed), so the run-log check can see it.
11. **Read the reactions first.** Fetch the task's stories with
    `reaction_summary.emoji_base,reaction_summary.count,reaction_summary.reacted` and
    follow `skills/emoji-signals`: Sean's ✅, 👀, ⏰, 🔁, ❌ and 📌 are instructions, and
    someone's 👍 or ✅ on a reminder is an answer. The connector can't add reactions:
    agents lead their comment with the emoji instead.

## Formats

**Update snippet** (a status comment on request, "post update"):

```
🤖 Agent Update ({writer})
Status: {section}
Why now: {one line}
Progress: {1–3 bullets}
Next: {owner}: {action} (due: {date or TBD})
Risks / blockers: {none, or blocker + impact}
```

**Audit trail** (an approval recorded by `skills/brand-check`):

```
[Agent Audit: Approved by {approved_by} on {approved_at}.
Asset type: {asset_type}. Domain: {domain}. Exported to: {asset_link}.]
```

## Comment directives (manual only)

When Sean asks to "process the CMD comments" on a task or board, read comments whose
lines start with `CMD:` and ignore the narrative around them:

```
CMD: proceed_with_implementation
Owner: @name
Next: implement {thing}
Due: YYYY-MM-DD
```

`CMD: feedback_point_needed` (Feedback from, Question) works the same way. Only
directives from the team count. Each is handled once (rule 2), with an update snippet.

## BOB Market Rollouts board

Routine moves (a card to its next stage on a directive, the Status field, update
snippets) follow this skill. Cards, milestones, dates, followers, dependencies and
descriptions belong to market-rollout: hand those requests to it.
