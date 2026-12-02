---
name: emoji-signals
description: >
  What emoji reactions mean to the agents in Asana and Notion, and the weekly reminder
  round that chases people who forget. Sean (and the team) can react instead of writing:
  ✅ done, 👍 seen, 👀 I'm on it, ⏰ keep reminding, 🔁 check again, ❌ wrong or not mine,
  📌 make it a task for Sean. Load it before acting on an Asana task or a Notion comment,
  and for 'emoji legend', 'what does ✅ mean', 'reminder round', 'remind people',
  'who forgot', 'chase the open asks'.
---

# Emoji signals and the weekly reminder round

Sean, 2 Dec 2026: agents may use emojis, and a reaction can tell an agent to act,
remind or check again. Most of the time people simply forget, so the agents remind
them every week, in steps (the round below). Every agent that reads Asana or Notion
comments follows this legend; `skills/asana-writes` points here.

## What the connectors can do

| | Read reactions | Add reactions |
|---|---|---|
| **Asana** | Yes. `get_task_stories` with `opt_fields` `reaction_summary.emoji_base,reaction_summary.count,reaction_summary.reacted` gives each comment's reactions, e.g. `[{"emoji_base": "✅", "count": 1, "reacted": true}]`. `reacted: true` = the connector's own account reacted, which is **Sean** on Curaden (Fabian on his App Support). Task likes: `get_task` (`likes.user.name`, `num_likes`). | **No.** The Asana connector has no reaction or like tool, and the raw API would need a personal token, which agents never handle. Agents put the emoji at the start of their comment instead. |
| **Notion** | Yes. `notion-get-comments` lists each comment's reactions. Sean is the only workspace user, so every reaction there is his. | Yes: `notion-set-comment-reaction`. |

Who reacted: the connector only tells "Sean" (`reacted: true`) from "someone else"
(`count` minus Sean's one). On an agent's reminder, read a reaction from someone else as
the answer of the person the reminder was addressed to.

## The legend

| Emoji | From Sean | From someone else | What the agent does |
|-------|-----------|-------------------|---------------------|
| ✅ | Done: close it | "It's done" | **Sean:** complete the task or subtask, one short "✅ Closing this (Sean's ✅)" comment. Not for a milestone or a task with open subtasks: ask in the run summary instead. **Someone else:** close it only if the writer's "close" rule allows (Truth Catcher: "Closing done tasks"; never an App Tasks submission), otherwise list it for Sean. Always list closures in the run summary. |
| 👍 | Seen, fine as it is | Seen / on it | Nothing to post. Never repeat the comment it sits on. On a reminder it pauses the round for that task for one week (or until the task's due date, if later). |
| 👀 | I'm handling this myself | Looking into it | **Sean:** hold every comment and reminder on that task for 7 days. **Someone else:** same as 👍. |
| ⏰ | Keep reminding them | (ignored) | Puts the task in the weekly reminder round from the date of the comment it sits on, even off the usual boards. Stays until Sean removes it or the task is done. |
| 🔁 | Check this again | (ignored) | At the next run, look at the task afresh (new evidence, dates, replies). Post one short "🔁 Checked again (re the {d Mon} comment): …" comment only if something changed or it's still stuck; otherwise a line in the run summary. That comment marks it handled. |
| ❌ | Wrong: undo or drop it | Not mine / not right | **Sean:** undo the agent's change if it made one (reopen, move back), never post that finding on that task again, and put the lesson in the run summary for a spec fix. **Someone else:** stop reminding that person on that task and ask Sean in the run summary who owns it. |
| 📌 | Make it a task for me | (ignored) | Create a task assigned to Sean from that comment (search first, `skills/asana-writes` rule 2), linked back to it. |
| anything else (❤️ 🙌 🎉 😂 💪 …) | Mood | Mood | Nothing. Never a trigger. |

Read `✔️` and `☑️` as ✅, `⏲️` as ⏰, `🔄` as 🔁, `✖️` and `🚫` as ❌.

**Which agent acts.** A reaction on an agent's comment belongs to the agent that signed
it. A reaction on a person's comment: the board's watcher (BOB App, BOB V2 subtasks and
App Tasks: `truth-catcher`; form submissions: `app-support`; BOB Market Rollouts:
`market-rollout`). Anyone else who sees it leaves it alone.

**Once only.** Reactions have no date and stay forever, so the agent's own comment is
the record: before acting, look for an agent comment after the reacted one that already
acted on it (✅ closed, 🔁 checked, 📌 task created, or a reminder for ⏰). ⏰ is the only
sticky signal: it keeps the task in the round until done.

## What agents write with emojis

- **Asana** (no reactions possible): reminder comments start with ⏰, closing comments
  with ✅, a "checked again" comment with 🔁. A reminder ends with the reaction key, so
  people can answer with one click:
  `React 👍 seen · ✅ done · ❌ not mine`
- **Notion:** when an agent acts on Sean's comment on a page it owns (drafts, the Boom
  Boom page, recaps, Inbox rows), it reacts 👀 when it picks it up and ✅ when it's done,
  instead of a reply comment. A reply only when Sean asked a question.
- Never a comment whose only content is an emoji or an acknowledgement: every Asana
  comment emails the task's followers.

## The weekly reminder round

Run by `truth-catcher` in its first run on Tuesday (07:58 Zurich): Monday belongs to the
roadmap run, and Fabian works Monday to Thursday. Its Routine already reads the spec from
`main`, so no schedule change. If no Truth Catcher run-log row since last Tuesday
mentions "Reminders", the next run does the round, whatever the day (Fabian still never
on a Friday).

**What's in it.** An open task where someone other than Sean owes something:

1. On BOB App `1204489225205419` (plus BOB V2 subtasks `1217949875186079`), App Tasks
   `1200298616652229` or BOB Market Rollouts `1220436356920176`, assigned to someone
   other than Sean and **overdue**; or with an **unanswered ask**: an agent or Sean
   asked or @mentioned the person, they haven't replied, and the date the ask named has
   passed (no date named: 5 working days).
2. **Sean's asks** anywhere: open tasks Sean created that are assigned to someone else
   (`search_tasks` `created_by_any: me`, `completed: false`, modified in the last 90
   days), with the same overdue or unanswered test.
3. Any task above with Sean's ⏰ on a comment, whatever its dates.

**Left out:** the Phinamic team (Derek, Khanh and their tickets: Boom Boom reminds them
in Jira), Sean's own tasks (his reminders stay as they are), tasks with Sean's 👀 in the
last 7 days, a person who reacted ❌, form tasks with a guest follower (the guest is
emailed on every comment: run summary only), and tasks an agent made for its own loop
(App Support's "{Owner}: change in {system}" subtasks and "needs you" tasks, duplicate
sign-up tasks, Webex inbox triage tasks, the orchestrator's standing tasks): their own
agent chases those.

**The steps, per task.** Count the round's own ⏰ comments on the task since the
person last moved it. "Moved" = a comment from them, a new due date with a reason, a
section move, completion, or a 👍 / 👀 / ✅ from someone other than Sean on the latest
reminder (👍 and 👀 pause one week, then the round carries on at the same step; a reply
starts again from step 1).

| Step | When | Comment |
|------|------|---------|
| 1 | First round the task qualifies | "⏰ Reminder: {what they owe, one line}. Could you {done + link / a new date / what's blocking} by {Friday}?" @mention the owner. |
| 2 | A week later, nothing moved | "⏰ Second reminder: …" Same ask, plus @mention whoever asked for it (when that isn't Sean). |
| 3 | Another week, nothing moved | "⏰ Last reminder from me: after today I'll hand this to Sean." Then one 🚩 Inbox row for Sean (Source `agent`, the task link, "stuck after 3 reminders"). |
| After 3 | Every fourth round (about monthly) | One short "⏰ Still open" until it's done, Sean reacts, or the person moves it. |

Every reminder: Sean's voice, the writer's sign-off, the reaction key, `@mention` by
user gid. No calls or meetings as the ask (`dream.md` §2). Fabian is never pinged on a
Friday. **At most 15 reminder comments a round**, most overdue first; the rest go in the
run summary. A task that got a Truth Catcher question, follow-up or escalation in the
last 3 working days skips this round (the round's own ⏰ reminders don't count), so
nothing doubles up with the daily scan.

**Swarm for big rounds.** More than about 40 tasks in scope: fan out one read-only
subagent per group (BOB App + BOB V2 / App Tasks / BOB Market Rollouts / Sean's asks),
each reading its tasks' stories with `reaction_summary` and returning one line per task
(`gid | owner | step due | signals seen | the one-line ask`). The lead merges, applies the
cap and writes every comment itself, one at a time (`skills/asana-writes` rule 1;
`skills/swarm`). Notion needs no swarm: only Sean reacts there and the volume is small.

**Report.** The run summary (and the run-log row) lists: reminders posted by step,
reactions acted on (task link, emoji, what was done), tasks handed to Sean, and what was
held back by the cap.
