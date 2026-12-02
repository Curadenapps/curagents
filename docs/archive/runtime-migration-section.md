# RUNTIME.md: Migration to Curaden (archived 2 Dec 2026)

## Migration to Curaden (decided 23 Oct 2026)

The step-by-step runbook is `docs/archive/migration-to-curaden.md`; paste-ready Curaden prompts are in
`docs/curaden-routines.md`. iTOP agent, marketing, website, game design and other
personal projects stay on Personal; curagents and its automations move.

**Curaden runs every connector-only schedule. Personal carries Webex.** (Revised
11 Nov: IT blocks browser automation on Curaden and won't change that.)

- **Curaden** holds every cloud Routine, including the "thinking" half of the Webex
  agents: Boom Boom writes its ping, Roadmap watch its summary, Feedback QA its PDF
  report and the team update its message, each as a row in the Webex outbox.
- **Personal** holds one scheduled task, the **Webex courier**, plus the on-request
  browser runs ("post it", "meeting notes"). It also stays the build seat.
- Move one item at a time: set it up with the `Account:` prompt, flip **Account** on
  its Agent registry row, check its next run-log row, then delete or switch off the
  old copy.

| Item | Today | Decision | On Curaden as |
|------|-------|----------|---------------|
| Webex courier | — | **New** (11 Nov): the only PC task. Checks the Webex sign-in, posts the outbox, runs Webex Sweep | Personal PC task "Webex courier (Personal)", weekdays 08:02, 09:02, 12:02, 17:02 |
| Webex Sweep | — | **Keep**, inside the courier | Personal PC task "Webex courier (Personal)" (reads at every run) |
| Boom Boom Derek | Personal PC, 08:45 | **Move to Curaden as a Routine** (11 Nov): refreshes the page and writes the ping to the outbox; the courier posts it | Routine "Boom Boom Derek (Curaden)", weekdays 08:20 |
| Truth Catcher scan | Personal Routine | **Keep, move** | Routine, 07:58 + 13:58 |
| Roadmap ← Jira sync | Personal Routine | **Keep, move** | Routine, Thu 07:30 |
| Agent run log check | Personal Routine (`trig_01AN1dTjvTV3YNhhmLAqV4tL`) | **Keep, move** (it is the monitoring) | Routine, weekdays 10:15 |
| Team update draft | Missing (Routine gone) | **Keep, recreate**: drafts in Notion and puts the Webex message in the outbox as Held; Sean ticks Approved | Routine, Thu 14:00 |
| Roadmap watch | Personal PC, Mon 08:00 | **Move to Curaden as a Routine** (11 Nov): writes the report and puts the summary for the common chat in the outbox | Routine "Roadmap watch (Curaden)", Mon 07:40 |
| Feedback QA report | On request | **Weekly on Curaden** (11 Nov): builds the PDF and puts the post (PDF attached) in the outbox when the threshold is met | Routine "Feedback QA report (Curaden)", Fri 10:10 |
| Orchestrator daily | On request only | **New** (26 Nov): the orchestrator runs on its own every weekday: board moves by fixed rules, the Asana task "Orchestrator: board moves to decide", registrations waiting on a person (`agents/orchestrator.md` §8). Works from any instance: the first run of the day works, the others stop | Fabian's Routine "Orchestrator daily (Fabian)" while Sean is away; a Curaden copy is optional |
| Practice approvals | — | **New** (26 Nov): automatic practice approval (BA-324) and duplicate sign-up tasks with the bob-admin CLI, on Fabian's own BOB Admin sign-in (`skills/bob-admin/SKILL.md` "Practice approvals run") | Fabian's PC task "Practice approvals (Fabian)" and, since 27 Nov, Sean's PC task "Practice approvals (Sean)" (Account `Curaden`), both weekdays 08:50, 12:50, 16:50 |
| App Support | — | **New** (10 Nov): answers form submissions on its own, hourly in work hours; bugs and gaps to Jira. Since 18 Nov Fabian owns every request: his Routine on his own account (Mon–Thu) plus his PC task "App Support invites (Fabian)" that adds approved requesters; Sean's Routine only covers (Fridays, or when Fabian's is down) | Routine "App Support (Curaden)" `trig_01NzNgUy17FxJiHFc8otT4oS`, created 10 Nov |
| Roadmap dashboard refresh | Personal PC, 09:15 | **Replaced** (25 Nov) by the roadmap pack below; the PC task stays off | — |
| Roadmap pack | Personal PC by hand (W48, 25 Nov) | **New on Curaden** (Sean, 25 Nov): the weekly picture and PDF for the common chat, scope since 3 Nov; the post waits in the outbox as Held for Sean | Routine "Roadmap pack (Curaden)", Mon 08:40 |
| Boom Boom queued | Personal PC, 14:00 | **Retire**: the courier posts the outbox | — |
| Webex keep-alive | Personal PC, hourly 07–20 | **Retire** (11 Nov): the courier checks the sign-in at every run | — (switch off the Personal task) |
| Asana ↔ Notion sync | Paused | **Retire**: Webex Sweep makes the Asana triage tasks itself; running both would duplicate tasks | — |
| App team weekly digest | Personal Routine, disabled | **Delete**: replaced by the team update | — |
| Everything "On request" | — | Stays on request, run from whichever account Sean is in | — |

