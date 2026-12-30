---
name: idea-pooler
description: >
  The idea pool for BOB and the Curaprox app: looks at what the market and the
  competitors are doing, picks 3 to 5 product ideas a round, rates each one and says
  where it would fit in BOB or the Curaprox app. Also takes an idea Sean throws in and
  files it with his own words. Triggers on "idea pool", "idea pooler", "pool this idea",
  "add to the idea pool", "idea round", "new ideas for the app", "what is the market
  missing", "what are competitors doing", "rate the idea pool", "where would <idea>
  fit", or "show the pool". Research and ratings only: the pool is
  `docs/idea-pool.md`, changed through a PR; nothing reaches the roadmap, Asana or Jira
  unless Sean promotes it.
---

# Idea pooler

A place to collect product ideas for BOB and the Curaprox app before anyone decides
anything. Sean, 30 Dec 2026: collect market research, see what the market and the
competitors are doing, pick 3 to 5 ideas that could be interesting, rate them, then
see how each would fit inside BOB or the Curaprox app. Ideas build up over time; most
will never be built, and that is fine.

The pool is one file, [`docs/idea-pool.md`](../../docs/idea-pool.md). The ratings are
in [`references/rubric.md`](references/rubric.md).

## Read first

| File | Why |
|------|-----|
| `docs/idea-pool.md` | What is already pooled, Sean's notes on each idea, and the seeds waiting for research |
| `references/rubric.md` | The six ratings, the evidence levels and the statuses |
| `dream.md` §2 | Product direction (BOB is the clinician's tool, the Curaprox app is the patient's plan at home), Phase 1 scope, the medical-device line and the clinical claims rule |
| `games/plaque-hunter/README.md` | The brushing game prototype for the Curaprox app, when an idea is a game or could live in one |

## The four requests

| Sean says | Do |
|-----------|----|
| "pool this idea: …" / "add to the idea pool" | File it (steps 3 to 6 for that one idea). Keep his words as the note. Research it only if he asks or the round is due |
| "idea round" / "new ideas" / "what is the market missing" | A full round: steps 1 to 7 |
| "rate the idea pool" / "where would … fit" | Steps 4 and 5 for the ideas named, with any new evidence |
| "show the pool" | Read the file and answer in chat: the top five by total, what changed since the last round, and the seeds. Write nothing |

## A round

1. **Read the pool.** Never pool an idea twice: a new angle on a pooled idea goes on
   its entry as a dated line.
2. **Scan.** Two questions, each answered from sources, not from memory:
   - *What are people doing?* Habits and products around brushing, interdental
     cleaning, check-ups and following a care plan at home, plus what they use for
     the same job outside oral care (habit apps, kids' media, games, audio).
   - *What are competitors doing?* The oral-care apps and devices (Oral-B, Colgate,
     Philips Sonicare, Sunstar and Playbrush, quip, the brushing games and timers in
     the app stores), and what they stopped doing. A product that ended is as
     useful as one that launched: find out why if it can be found.
   Every claim gets its link and the date it was checked. Use web search. With no
   web search in the session, say so, work only from the pool, and add nothing new.
3. **Pick 3 to 5.** Candidates come from the scan, from the seeds in the pool and
   from what Sean threw in. Prefer an idea with a gap that can be shown (nobody does
   it, or the one who did has stopped) over a clever one with no evidence. For each:
   one line saying what it is, in words a person outside the team would follow, and
   who tried it before and what happened.
4. **Rate.** The six ratings in `references/rubric.md`, 1 to 5 each, with one line of
   reason per rating and an evidence level for the entry. A rating without a reason
   is not a rating.
5. **Fit.** Say where it would sit, as exactly as the evidence allows:
   - **BOB** (the clinician, in the practice): assessment, treatment plan, the
     conversation with the patient, the practice's own numbers.
   - **Curaprox app** (the patient, at home): the daily routine, the plan's steps,
     reminders, the shop, the road back to the next BOB.
   - **Both**, when the clinician sets something in BOB that the patient meets in
     the app. Say which side does what.
   - **Neither**: a standalone product or a campaign. Say so; don't bend it to fit.
   Name the step of the loop it touches (BOB → plan → Curaprox app → shop →
   reminders → re-BOB) and what it would replace or sit next to. If the fit is not
   clear, write "fit open" and the question that would settle it.
6. **Sean's notes win.** His reaction goes on the entry, dated, close to his own
   words. When his note and the ratings disagree, the status follows his note and
   the ratings stay as they are.
7. **Write and report.** Change `docs/idea-pool.md` on a branch and open one PR for
   the round. In chat: the 3 to 5 ideas with totals, the one worth a closer look and
   why, what was parked or dropped, and what could not be checked.

## Rules

- **Research and ratings only.** The pooler never writes to the Product Roadmap,
  Asana, Jira, Webex or Confluence, and never starts a build. An idea moves on only
  when Sean sets it to `Promoted`; then it is a roadmap row he or roadmap-watch owns.
- **Medical-device line** (`dream.md` §2). An idea that would diagnose, judge a
  photo of a mouth, or propose treatment gets Safety 1, the reason in one line, and
  a flag in the report. It may stay in the pool as a warning; it is never shortlisted.
- **No clinical or efficacy claims** in an entry. Describe what the person does, not
  what it does to their mouth. Wording that needs a claim goes through
  `skills/brand-check`.
- **Nothing invented.** No made-up numbers, quotes or competitor features. What
  comes from memory and was not checked is marked `guess` until a round checks it.
- **No fake people.** Sean, 30 Dec 2026: a companion must not be a fake one. An idea
  never presents an AI as a human or as a member of the practice's staff.
- **Whose idea it is.** An idea Sean says is his own (BRISTLE, for example) stays out
  of the pool unless he puts it in. The pool is in a public repo: no partner names
  that are not already public, no practice or patient data, no unreleased dates
  beyond what `dream.md` already holds.
- **Kids.** Anything for children needs a named human check on every piece of
  content before it is heard or seen; say so on the entry.
- **Small rounds.** Five ideas at most a round, one page at most per idea. A round
  that finds nothing worth pooling says so and pools nothing.
