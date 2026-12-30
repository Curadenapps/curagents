# Idea pool: BOB and the Curaprox app

Product ideas collected before anyone decides anything. Kept by
[`skills/idea-pooler`](../skills/idea-pooler/SKILL.md); ratings and statuses are
explained in its [`rubric`](../skills/idea-pooler/references/rubric.md). Nothing here
is planned or promised: an idea is on the roadmap only when its status is `Promoted`.

Last round: 30 Dec 2026 (first round, from a session with Sean).

| # | Idea | Total | Status | Evidence | Fits |
|---|------|-------|--------|----------|------|
| 1 | Two-minute brushing show | 21/30 | Pooled | partial | Curaprox app, the daily routine |
| 2 | The plan as a game | 21/30 | Pooled | partial | Curaprox app, reminders → re-BOB |
| 3 | Hygienist with a personality | 16/30 | Parked | guess | Curaprox app, reminders |
| 4 | Printable accessories | 14/30 | Parked | partial | Neither |

Ideas 1 and 2 are level. They also share a slot: both fill the two minutes of
brushing, one for the ears and one for the thumb.

---

## 1. Two-minute brushing show · 21/30 · Pooled · evidence: partial

**What it is.** A short audio episode that lasts exactly as long as brushing takes.
You press play and brush; a story, a joke or a riddle plays, the voice says when to
change sides, and it ends when you are done. A new one every morning and night.
Children first, adults later.

**Who did it before.** Chompers, a morning-and-night toothbrushing show for children
from Gimlet, started in March 2018 as a podcast and an Alexa skill, paid for by
Oral-B and Crest Kids. Apple lists it as active from 2018 to 2023 and one listing
gives 30 July 2023 as its end. No public reason was found; its owner Spotify
cancelled many Gimlet shows in 2022 and 2023. For adults, the app stores have timers
that play your own music for two minutes (Brush DJ) and no episode format was found.
Checked 30 Dec 2026:
[Apple Podcasts](https://podcasts.apple.com/us/podcast/chompers/id1353418080),
[Technical.ly](https://technical.ly/uncategorized/gimlet-launches-podcast-get-kiddos-brush-teeth/),
[Adweek](https://www.adweek.com/performance-marketing/how-gimlet-media-is-tweaking-its-podcast-programming-for-voice-assistants/),
[Variety](https://variety.com/2022/digital/news/spotify-cancels-podcast-shows-layoffs-1235395020/),
[Brush DJ](https://apps.apple.com/gb/app/brush-dj/id475739913).

**Fit.** Curaprox app, the daily routine: the brushing timer plays an episode instead
of showing a countdown. It sits next to the brushing game (`games/plaque-hunter`),
which fills the same two minutes for people who want to look and play; the show is
for people who only want to listen. BOB needs nothing for it. Option, not checked:
the clinician switches it on in the plan for a child. The same episodes could also
go out as an ordinary podcast, with no app, to test whether anyone listens.

| Gap | Demand | Fit | Stickiness | Effort | Safety |
|-----|--------|-----|------------|--------|--------|
| 4: the one show that did it has stopped; nothing found for adults | 3: ran five years with a sponsor for children; no audience figures found; adults unproven | 3: fits the routine, but Sean does not yet see where | 5: twice a day, tied to brushing | 3: an audio player in the app is small; two episodes a day is the work, with AI drafting and a person checking | 3: no claim needed, but children's content and AI-made audio need a named human check and a brand check |

**Open questions.** Why Chompers stopped, and how many listened. Whether adults want
it at all. Who checks each episode. Which languages. Whether a first test should be a
plain podcast before any app work.

**Sean.** 30 Dec 2026: "I think it's a really cool one. I just don't know where it
fits." He wants it in the pool for the Curaprox app.

**Log.** 30 Dec 2026: pooled.

---

## 2. The plan as a game · 21/30 · Pooled · evidence: partial

**What it is.** The weeks between two visits become one round of a game. Doing the
steps of your plan at home moves the game forward, and the next visit is where the
round ends. The follow-up is the game itself, not a message from a character
pretending to be your hygienist.

**Who did it before.** Brushing games exist, mostly for children. A 2019 pilot with
34 children found they brushed for longer after a week with a game, and that the gain
was gone a year later without the game. A review of the app stores found 17 apps
that met its bar out of 612 candidates. No game tied to a clinician's plan and the
next visit was found, but the named products (Pokémon Smile, Disney Magic Timer,
Playbrush) are from memory and were not checked. Checked 30 Dec 2026:
[pilot study](https://pubmed.ncbi.nlm.nih.gov/31439090/),
[app store review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7381071/).

**Fit.** Curaprox app, the reminders and the road back to the next BOB. The
prototype `games/plaque-hunter` is already a two-minute brushing game for the app;
this idea is what ties it to the plan. In BOB the clinician would see only that the
patient kept at it, if the patient agrees to share that.

| Gap | Demand | Fit | Stickiness | Effort | Safety |
|-----|--------|-----|------------|--------|--------|
| 3: brushing games exist for children; none found tied to a plan (named products not checked) | 3: a study shows a game lengthens brushing while it is used; the effect fades without it | 5: reminders → re-BOB, next to a prototype that exists | 4: daily while a round runs; the visit gives it an end | 3: the prototype exists; tying it to a live plan is new work | 3: progress may show what the person did, never the state of their mouth; needs a legal and brand check |

**Open questions.** What the named competitors do today. What a round rewards
without scoring the mouth. Whether sharing progress with the practice needs its own
consent.

**Sean.** 30 Dec 2026: a follow-up mechanism is useful, "but I would rather do it in
a game-esque manner rather than a hygienist with a personality".

**Log.** 30 Dec 2026: pooled, taking the follow-up part of idea 3.

---

## 3. Hygienist with a personality · 16/30 · Parked · evidence: guess

**What it is.** An AI companion in the app with a character of its own, which
remembers your habits and follows up between visits.

**Who did it before.** Not researched.

**Fit.** Curaprox app, reminders.

| Gap | Demand | Fit | Stickiness | Effort | Safety |
|-----|--------|-----|------------|--------|--------|
| 3: not checked | 2: no sign found; Sean calls it too niche | 3: reminders, but as a character | 3: depends on the character holding up | 3: a chat feature with memory | 2: one step from judging a mouth or advising treatment, and from passing as a person |

**Sean.** 30 Dec 2026: "it needs to not be a fake companion", "too niche". The
follow-up part is useful and moved to idea 2.

**Log.** 30 Dec 2026: parked by Sean.

---

## 4. Printable accessories · 14/30 · Parked · evidence: partial

**What it is.** Print-at-home files for holders, travel caps and racks that fit
Curaprox brushes, possibly made from a text prompt.

**Who did it before.** The 3D-printing libraries are full of free toothbrush holder
files, and text-to-3D tools are sold by several vendors. Checked 30 Dec 2026 for
holders only:
[MakerWorld](https://makerworld.com/en/models/2411592-modern-toothbrush-toothpaste-holder),
[HP](https://reinvent.hp.com/us-en-3dprint-AI-text-to-3D).

**Fit.** Neither app. A brand or campaign piece at most. Printed plastic is porous,
so accessories only, nothing that goes in the mouth.

| Gap | Demand | Fit | Stickiness | Effort | Safety |
|-----|--------|-----|------------|--------|--------|
| 1: free files everywhere | 3: people do print holders | 1: no place in the loop | 1: used once | 4: a few files | 4: accessories only |

**Sean.** 30 Dec 2026: raised it as a maybe ("3D printing Curaprox stuff perhaps").

**Log.** 30 Dec 2026: parked by the pooler, because the gap is not there.

---

## Seeds (not researched, not rated)

The next round picks from these.

- **Gap map.** The interdental sizes the clinician measured, kept per gap, with which
  brush goes where and a reorder link. Check the roadmap first: the plan and the shop
  may already cover it.
- **Mouth Wrapped.** A year in review of your routine, like the music apps do.
- **Brush Records.** Two-minute songs made for brushing, where a change in the music
  says when to change sides.
- **Foam Face.** A daily prompt to share a toothpaste face with friends; brushing
  together at a distance.
- **Family board.** One household on one board: the children's show and the adults'
  game feed the same family streak.
- **Colour drops.** A new brush colour unlocks something in the game when it is
  scanned, tying the shop to the game.
