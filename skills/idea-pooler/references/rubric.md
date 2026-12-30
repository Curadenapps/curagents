# Idea pooler: ratings, evidence and statuses

## 1. The six ratings (1 to 5 each, total out of 30)

Higher is always better, so Effort 5 means little work and Safety 5 means little risk.

| Rating | The question | 1 | 3 | 5 |
|--------|--------------|---|---|---|
| **Gap** | Is anyone already doing it? | Several live products do it well | Done in a nearby form, or for another audience | Nobody does it now (or the one who did has stopped) |
| **Demand** | Is there a sign people want it? | No sign | People do it by hand today, or a small product has users | A product proved it and users miss it, or a behaviour is clearly widespread |
| **Fit** | Does it belong in BOB or the Curaprox app? | Neither; a standalone product or a campaign | Fits, but where is open | A named step of the loop, next to something that exists or is planned |
| **Stickiness** | Does it bring a person back? | Used once | Weekly, or around a visit | Daily, tied to brushing or the plan |
| **Effort** | How much has to be built? | New hardware, a new team or a partner we don't have | A feature of several weeks with something new to learn | Days to a first test, mostly from what exists |
| **Safety** | Medical-device line, clinical claims, privacy, brand | Diagnoses, judges a mouth or proposes treatment | Needs a legal or brand check before anyone sees it | No claim, no personal data beyond what the app already holds |

Each rating carries one line of reason. The total orders the pool; it does not decide
anything. Two ideas within two points of each other count as level.

## 2. Evidence level (one per entry)

| Level | Means |
|-------|-------|
| `checked` | The gap and the demand both rest on sources with a link and a date |
| `partial` | Some of it is sourced; the entry says which part is not |
| `guess` | From memory or reasoning only. Ratings are a first guess and the entry says so |

A `guess` entry is never shortlisted. The next round checks it or leaves it a seed.

## 3. Status

| Status | Means | Set by |
|--------|-------|--------|
| `Seed` | A line in the seeds list: not researched, not rated | Anyone |
| `Pooled` | Researched and rated | The pooler |
| `Shortlisted` | Sean wants a closer look: a concept page, a prototype or a number | Sean |
| `Parked` | Not now. The reason is on the entry; it can come back | Sean, or the pooler when the evidence says the gap is gone |
| `Dropped` | Not this. Kept so it is not proposed again | Sean |
| `Promoted` | It became a Product Roadmap row. The entry links the row and stops changing | Sean |

## 4. An entry

```markdown
## {n}. {Name} · {total}/30 · {Status} · evidence: {level}

**What it is.** One or two sentences a person outside the team would follow.

**Who did it before.** Product, years, what happened, with links and the date checked.

**Fit.** BOB / Curaprox app / both / neither, the step of the loop, what it sits next to.

| Gap | Demand | Fit | Stickiness | Effort | Safety |
|-----|--------|-----|------------|--------|--------|
| n: reason | n: reason | n: reason | n: reason | n: reason | n: reason |

**Open questions.** What would change the ratings.

**Sean.** {date}: his note, close to his own words.

**Log.** {date}: pooled. {date}: what changed.
```
