# Leaner system for 2027: goals, skillsets, one orchestrator

**Status:** proposal for Sean, written 14 Dec 2026. Nothing in the running system has
changed. The work starts when Sean is back in January and has answered the five
decisions in section 9.

Sean, 14 Dec: "we will need to do a heavy update on how we structure all our agents and
make it leaner into proper skillsets instead of having so many agents, it's too hard to
track, and we should apply goals instead of tasks."

## 1. Why change

The 2 Dec audit took the system from 19 agents to 11. It is still built around tasks:
each agent has its own spec, schedule, registry row and run-log rows, and each one
checks its own corner whether or not anything there matters this week.

What that looks like today:

| | Today |
|---|---|
| Named things to know | 11 agents + 16 skills = 27 |
| Agent specs | about 3,900 lines; App Support alone is 932 |
| Schedules | About 16: 7 live cloud Routines on Curaden, 2 retired ones not yet deleted (one still fires every Thursday), 2 planned but never created, 2 on Fabian's account, and the PC tasks on Sean's and Fabian's PCs |
| Agent registry | 33 rows, 10 of them Paused or retired |
| Accounts | Curaden, Personal, Fabian |

Run log, 3 to 14 Dec (8 working days), App Support left out:

| Run | Runs | Outcome |
|---|---|---|
| Truth Catcher | 15 | 2 posted comments, 2 `ok`, 11 `no-op` |
| Boom Boom | 8 | 2 digests posted, 6 page refreshes with nothing to send |
| Orchestrator daily | 7 | 1 `ok`, 6 `no-op` |
| Run-log check | 7 | 7 `ok` |
| Monday roadmap run | 2 | both `partial` |
| Feedback QA | 2 | both `no-op` |
| Team update draft | 2 | 2 drafts |
| Retired Jira sync | 2 | both `no-op` (it still fires) |
| Webex courier | 0 | PC off while Sean is away |

So 45 runs, 21 of them `no-op`. Truth Catcher, Boom Boom, the daily board run and, on
Mondays, the roadmap run each read the same Asana boards, Jira project or roadmap
again for their own task. Nobody can tell from
this whether the things that matter are on track: the log says what ran, not whether
BOB is closer to launch.

## 2. The idea in short

Three layers, in this order:

1. **Goals** say what the system is for and how we know it's working. Five of them.
2. **Skillsets** say how the work is done. Seven, replacing the 11 agents and 16 skills.
3. **Runs** say when. Four schedules instead of about sixteen.

One **orchestrator** reads the goals, decides what needs doing today, and uses the
skillsets to do it. The other two "agents" exist only because they act as someone else
or on another machine (section 5).

## 3. Goals

Each goal has a measure the system can read by itself. If the agents can't read the
number, it isn't a goal for them. Targets are Sean's to set (decision 1); the measures
below are what can be read today.

| # | Goal | Measured by | Skillset |
|---|------|-------------|----------|
| G1 | **Markets launch on time, with clinics using the full loop.** UAE April 2027 and Switzerland May 2027 first | Days to each market's next gate and what blocks it (BOB Market Rollouts board); Launch KPIs K1–K7 per live market, as a baseline, not pass/fail (Sean, 25 Nov) | markets |
| G2 | **Phinamic delivers what was agreed, when it was agreed, and it works.** | Next milestone's date and open blockers (roadmap + Jira); open asks past their date (Boom Boom's list); findings open from UAT and the QA report | delivery, quality |
| G3 | **Users get an answer and access fast.** | Form requests waiting on us and for how long; practice registrations waiting 2+ working days; open "needs you" items | support |
| G4 | **One picture of the work:** roadmap, Asana and Jira agree | Drift count from the Monday roadmap run; tasks not on the roadmap; asks still open after three reminders | alignment |
| G5 | **The team and partners know where things stand.** | Team update out on schedule; meetings recapped within a working day; roadmap pack out each week | comms |

Not a goal, but the orchestrator's own duty: **system health** (every run ran, what it
cost, what failed).

**The goal board.** One Notion table with these five rows: Goal, Measure, Now, Status
(on track / at risk / off track), Next step, Who, Last checked. The orchestrator updates
it in every run. It replaces the registry and the run log as the page Sean opens.

**What "goals instead of tasks" changes in practice:**

1. **A run starts from the goals, not from a checklist.** On track and nothing new: the
   skillset's cheap gate ends it. At risk or off track: the skillset does its full
   check and takes the next step. Today every check runs every time.
2. **Every message to a person names the goal it serves and one next step.** A finding
   that serves no goal isn't sent. Example: a "not on the roadmap" comment on a task
   nobody is working on helps no goal this month, so it waits for the weekly round.
3. **Sean's report is by goal:** five lines, each with status, what moved, and what
   needs him. Not a list of which agents ran.
4. **A check that produced no action in 30 days gets cut or made weekly.** The run log
   already holds the data to decide this.

## 4. Skillsets

A skillset is one folder: `skills/<name>/SKILL.md` (short: the goal it serves, its
checks, its moves, its rules) plus `references/` for the detail, read only when needed,
and `scripts/`. Every skillset starts with the same header, so the catalog, the
registry and the README table can be generated from the repo instead of kept by hand:

```yaml
goal: G4                      # which goal it serves
cadence: daily + Mon + Tue    # when the beat calls it
gate: "Asana or roadmap changed since the last run-log row"
writes: Asana comments, section moves; Notion roadmap report page
voice: Truth Catcher          # how its messages are signed
owner: Sean
```

| Skillset | Goal | Takes over from |
|----------|------|-----------------|
| **alignment** | G4 | `truth-catcher`, `roadmap-watch` and `roadmap-pack`, the orchestrator's daily board moves, the weekly reminder round, `dev-triage` |
| **delivery** | G2 | `boom-boom-derek` |
| **quality** | G2 | `feedback-qa`, `uat`, `bob-qa`, `release`, `brand-check` |
| **support** | G3 | `app-support` with its FAQ, playbook and voices, `bob-support`, `bob-admin` (practice approvals, invites) |
| **markets** | G1 | `market-rollout`, `growth` |
| **comms** | G5 | `announcements`, `meeting-notes`, `curaden-communications`, `webex-web`, `webex-sweep` |
| **system** | health | `swarm`, the run-log check, the run rules now in `RUNTIME.md` |

Shared rules stay as one small skill every writer loads: `asana-writes` with the emoji
legend folded in.

That is 27 named things down to 8. Nothing is deleted in substance: the procedures
move into `references/` under the skillset that uses them, and the trigger phrases
("truth catcher", "boom boom", "reminder round", "send QA report") keep working because
they move into the skillset's description.

**Size rule:** a `SKILL.md` stays under about 150 lines, and a check in CI says so. The
long specs are long because one file holds the rules, every edge case and the history.
The history goes to `docs/archive/`, the edge cases to `references/`.

## 5. Agents: three, by who they act as

An agent is only needed where the work runs as a different person or on a different
machine. Schedule and voice don't need one: a run can call a skillset, and a voice is a
line in the header.

| Agent | Acts as | Where | Why it's separate |
|-------|---------|-------|-------------------|
| **Orchestrator** | Sean | Curaden cloud | The only one that plans. Reads the goal board, runs the skillsets, reports by goal |
| **Support desk** | Fabian (with cover on his days off) | Fabian's account | Another person's account, voice and working days; hourly |
| **PC hands** | Sean, signed in | Sean's PC | The only place with a browser and the BOB Admin sign-in: Webex posts and reads, practice approvals. No judgement of its own: it carries out what the outbox and the skillsets say |

When the orchestrator needs to keep its own context small, it starts a plain worker
with one skillset loaded. Those workers have no names, specs or registry rows, so the ten
wrappers in `.claude/agents/` go away.

If IT approves the Webex connector, Webex moves to the cloud and PC hands shrinks to
the practice approvals.

## 6. Runs: four schedules

| Run | When | Does |
|-----|------|------|
| **The beat** | Weekdays 07:45 and 13:45, Curaden cloud | The orchestrator, following a calendar kept in the repo |
| **Support** | Hourly on Fabian's days, cover on the others | Support desk, gate first, as today |
| **Courier** | PC, four times a day | Webex outbox and reading |
| **Approvals** | PC, three times a day | Practice approvals |

The beat's calendar, a short table in the orchestrator's spec:

| Day | Morning beat | Afternoon beat |
|-----|--------------|----------------|
| Every weekday | alignment scan, delivery check, board moves, system health | alignment gate; retry whatever failed in the morning |
| Monday | + roadmap run (Jira sync, drift, pack), markets pulse | |
| Tuesday | + reminder round | |
| Thursday | | + team update draft |
| Friday | + QA report | |

It replaces these Routines: Truth Catcher (twice a day), Boom Boom, Orchestrator daily,
the run-log check, Roadmap watch, Team update draft, Feedback QA report, and the two
never created (Growth pulse, Rollout watch).

**Changing what runs when becomes a PR to that table.** Today it means Sean creating,
editing or deleting a Routine by hand, which is why two retired Routines still fire and
two new ones were never made.

How one beat goes:

1. Check the switch, then the gate: what changed in Asana, Jira, the roadmap and
   Confluence since the last beat. The sources are read once and shared, not once per
   agent.
2. Read the goal board and today's row of the calendar.
3. Run each due skillset in turn. One at a time when they write to the same system
   (the "one writer per system" rule stays); in parallel only for read-only passes.
4. Update the goal board: number, status, next step.
5. Write one run-log row with a line per goal.

A skillset that fails is logged against its goal and retried in the afternoon; the
others carry on.

## 7. What stays the same

- The names and voices people know: comments signed Truth Catcher, the Boom Boom digest
  on its Confluence page, Fabian's support voice.
- Every safety rule: nothing outward without Sean's yes where that applies today, the
  Held outbox rows, `asana-writes`, the emoji legend, partner-safe wording, no
  credentials, no bot tokens.
- The account switch in Notion, and specs changing only by PR.
- Notion read in view mode only.

## 8. How to get there

Each step is its own PR (or a few), each can be undone, and the running system keeps
working between them.

| Step | What | Check before moving on |
|------|------|------------------------|
| 0. Now to January | Nothing changes. No new agents: anything new is a skill | |
| 1. Goals | Agree the five goals and their targets with Sean. Create the goal board. Add the `goal:` header to every spec. Reports switch to "by goal". No behaviour change | Sean reads the board for a week and it tells him what he needs |
| 2. Skillsets | Fold the agents into skillsets, one per PR, smallest first: delivery, comms, markets, quality, alignment, and support last (it is live on Fabian's account every hour, so it moves when he's there). Each old `agents/<name>.md` becomes a five-line pointer for two weeks, so the current Routine prompts keep working | Same outputs for a week, from the run log |
| 3. The beat | Create the one Routine. Run it as a dry run next to the old ones for three working days and compare. Then Sean pauses the old Routines in one sitting, from a list | Nothing missed in the comparison. Undo: switch the old Routines back on |
| 4. Goal steering | Turn on the goal gates. Cut or slow the checks that produced nothing in 30 days. Add the size check and the generated catalog | Tokens and run counts for a week, against the numbers in section 1 |

To check in January before building step 3: that a Routine run may start workers (Truth
Catcher's log mentions a subagent, so probably yes) and how long one Routine run may
last, since Monday's beat is the longest.

## 9. Decisions for Sean

1. **The goals.** Are these the five, and what are the targets? Recommended: start with
   the measures as they are and set targets after a month of readings.
2. **One beat, or one Routine per skillset?** Recommended: one beat. It is one thing to
   track, and the schedule lives in the repo. The cost is one point of failure, which
   the afternoon beat and the per-goal log are there to cover.
3. **Keep the names Truth Catcher and Boom Boom as voices?** Recommended: yes. People
   know them, and it costs one line in a header.
4. **When does support move?** Recommended: last, with Fabian in the room.
5. **Webex.** If the connector is approved, the courier folds into the beat. If not, it
   stays a PC run as today.

## 10. Risks

- **One beat is one point of failure.** Covered by the afternoon beat, a line per goal
  in the log, and each skillset running in its own worker.
- **Goals turn into slogans.** Each has a measure the system reads by itself; one it
  can't read isn't a goal for the agents.
- **The Monday beat gets long.** The calendar already spreads the heavy work over the
  week; workers keep the orchestrator's context small.
- **Savings are a guess until measured.** Step 4 compares a week of runs and tokens
  with section 1. If the beat costs more than the runs it replaced, split it.
- **Fabian's setup depends on today's file paths.** Support moves last, and the
  pointers in step 2 keep the old paths working.
