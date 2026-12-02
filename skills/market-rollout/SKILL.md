---
name: market-rollout
description: >
  Rollout support for BOB, and later the Curaprox app, in the rollout markets
  (UAE and Switzerland first, then Slovenia, South Africa, USA, Japan; Italy parked): audiences, onboarding plans, Admin Console super users and
  access requests, training modules, partner meeting prep and follow-ups, and
  the HQ ↔ local partner rhythm. Triggers on "rollout status", "market status",
  "onboard <person/role> for <market>", "super user for <market>", "admin access
  for <person>", "build module <topic>", "training plan for <market>", "partner
  prep <market>", "partner follow-up <market>", "draft to <partner>", "audience
  brief <market>", "what can Blanca take", or any question about training,
  onboarding or partners in one of the rollout markets. Drafts and tracks in Notion;
  Sean sends, approves and grants.
---

# Market Rollout

The working method for `agents/market-rollout.md`. Sean leads the rollout of BOB in
rollout markets mostly alone, and Marketing support is mostly gone since 24 Nov 2026. The skill
turns each request into prepared work he can act on in minutes.

## Read first

| File | What it holds |
|------|---------------|
| `references/markets.md` | Every ID: market pages, rollout tasks, gate subtasks, Academy databases, people per market |
| `references/onboarding-path.md` | The six onboarding levels, the Admin Console super-user path and the access request |
| `references/modules.md` | Module catalogue (M0–M9, C1–C2) and the module template |
| `references/hq-partner-rhythm.md` | Meeting rhythm, who does what between HQ and the market, what Blanca can take |

Then read the market page in Notion (and the Markets playbook for anything shared).
The page is the source of truth for that market; the references only hold IDs and method.

## Ground rules

1. **Draft, don't send.** Messages, agendas and requests are drafts on a Notion page
   or in chat. Sean sends them. No Webex posts, no emails, no store or website changes.
2. **Never touch access.** Don't create accounts, invite users or enter credentials in
   any Admin Console. Write the request for Phinamic (Derek La) and track it.
3. **Asana after "go", following `skills/asana-writes`.** List proposed tasks first, with the
   parent rollout task and assignee. Default assignee is Sean; Blanca only when Sean
   names her for that task.
4. **Modules stop at `HQ check`.** Clinical or efficacy wording → tick **Clinical
   wording**, Status `Legal check`, hand to `skills/brand-check`. Never `Ready` without Legal.
5. **Wording.** BOB records and recommends home-care products; it doesn't diagnose or
   propose treatment. Say "home-care plan", not "prescription" (US FDA check).
6. **Partner-safe.** Market-facing drafts leave out internal commercial detail,
   Phinamic issues and other markets' numbers.
7. **Sean's voice.** Anything Sean will send goes through `my-writing-style` (or
   `curaden-comms` for emails and updates): plain, warm, named owners, `[confirm: …]`
   for unknowns.
8. **One global product.** If a market needs something only it would use, flag it to
   Sean as a roadmap question. Don't plan it as rollout work.

## Workflows

### 1. Rollout status — "rollout status [market|all]"

1. For each market asked: fetch the market page, the rollout task and its subtasks
   (`references/markets.md`), the market's Onboarding tracker rows and the modules
   tagged for it.
2. Work out:
   - **Stage**: the card's column on the BOB Market Rollouts board and the lowest stage
     milestone with open subtasks; which of them are overdue or have no owner; days to
     launch (card due date) and to "BOB rollout [market] finished".
   - **People**: is there a market owner, a super user with access granted, a super
     user certified? (`onboarding-path.md` levels 1–2.)
   - **Training**: which modules the market needs that aren't `Ready`, and which aren't
     in its language yet.
   - **Partner rhythm**: when the last review or check-in was, and when the next is due
     (`hq-partner-rhythm.md`).
   - **KPIs**: from go-live, the **launch KPIs** (K1–K7 and full-loop clinics, Notion `40f7e8aabbb48114bdbfe8715c020740`):
     only the KPIs whose roadmap step is live count; say which are still waiting and on
     which roadmap row (Japan: K1–K3, K6, K7 for its first 90 days). After 90 days, the
     page's "after 90 days" targets. K7 in the clinic is reported by hand until the
     in-clinic sale mark exists.
3. Write it to the market page's `## Rollout status` section (create it under the
   snapshot if missing; replace only that section). Format:
   - one line: gate, date, overall (on track / at risk / blocked) and why
   - Blocked: up to three, each with owner
   - Sean's next three actions
   - Marketing-side items go to the `growth` agent (Marketing support is mostly gone since 24 Nov 2026), not to Blanca
   - Updated: date, by the Market Rollout agent
4. Return the same in `for_sean` and `for_blanca`. For "all", one line per market in chat.

### 2. Audience brief — "audience brief {market}"

1. Read the market page's "The market in brief" and "Audiences" sections.
2. Look for newer evidence: meeting recaps (Decision Log & Meeting Recaps), the rollout
   task's comments, Notion inbox rows tagged with the market, and Sean's notes in chat.
3. Propose changes as a short list: keep / change / add, each with its source. Mark
   general market knowledge that isn't from a Curaden source as `[confirm]`.
4. Change the page only after Sean says "update it".

### 3. Onboard a person or role — "onboard {person|role} for {market}"

1. Find the level in `onboarding-path.md` (market owner, super user, practice owner,
   hygienist, front desk, OHC/distributor).
2. Check the levels above are in place (no practice onboarding before the market has a
   certified super user, unless Sean says HQ trains directly).
3. Build the plan: modules in order, format, who trains (HQ, super user or market owner),
   dates counted back from the market's gate, what "done" looks like.
4. Create or update the tracker row: Person, Organisation, Market, Edu Hub market, Role, App, Stage
   `Named` (or `Invited` if Sean says the invite went out), Modules done, Trainer,
   Next step, Next date, Asana link if a task exists.
5. If the person needs Admin Console access → workflow 4.

### 4. Super user and admin access — "super user for {market}" / "admin access for {person}"

1. Check the market's Gate 1 subtask "Onboard the {market} market: Admin Console
   power user and training" and the open question on one console per country vs
   multi-tenant (`markets.md`). Say which console the person will use; if undecided,
   write `[confirm: console]`.
2. Draft the access request for Sean to send to Phinamic, using the template in
   `onboarding-path.md` (name, organisation, work email, market, role, console,
   permissions, start date, who approved). Never include a password.
3. Draft the super-user training plan: M0 → M1 → M2 → M8, then the certification
   checklist, then "train with HQ watching" (the first practice they onboard).
4. Tracker row: Role `Admin super user`, Admin access `To request` (Sean moves it to
   `Requested` and `Granted`), Stage `Named`.
5. Put the request draft and plan on one page under BOB Academy, titled
   "{Market} super user: {Person}".

### 5. Build a module — "build module {topic}"

1. Match the topic to the catalogue in `modules.md`. If it's new, give it the next free
   code and say why it doesn't fit an existing one.
2. Read what the module draws on: the playbook, the market page, the BOB Kit and
   How-to pages in Notion, current app behaviour from the latest release notes. Don't
   describe screens that aren't built yet; mark them `[confirm: screen in current build]`.
3. Write the page from the template in `modules.md`: objective, audience, time, format,
   prerequisites, outline with timings, practical exercise, check (3–5 questions or a
   task), materials, localisation notes per market, sources.
4. Create the Training modules row: Module, Code, Audience, App, Markets, Format,
   Minutes, Language (English plus the languages it will need), Status `Draft`,
   Clinical wording ticked if it has any efficacy or clinical wording, and
   `How-to guides` linked to the How-To pages the module uses. Add the module and
   its how-tos to the table on the Partner onboarding page if every partner needs it.
5. Tell Sean what needs checking and by whom (HQ, Legal, the local market for language).

### 6. Training plan for a market — "training plan for {market}"

1. List the people in the tracker for that market, and the roles still missing.
2. Map each role to its modules (`onboarding-path.md`), in the market's language(s).
3. Lay it out week by week up to the market's Gate 1 date and the first 90 days after.
   Train-the-trainer first: market owner and super users before practices.
4. Show which modules are missing or not `Ready`, and offer to draft them (workflow 5).
5. Write the plan as a draft page under the Academy: "{Market} training plan".

### 7. Partner prep — "partner prep {market}"

1. Read the market page, its rollout status, tracker rows and the last follow-up page.
2. Build the agenda from `hq-partner-rhythm.md` (monthly review or kick-off format),
   with times and owners. For a larger session, use the `agenda-planner` skill for the
   branded version.
3. Pre-read: where the market is (5 lines), decisions needed from the partner, decisions
   needed from HQ, open asks both ways with dates.
4. Draft the invite text in Sean's voice. Draft page under the Academy:
   "{Market} partner session {date}: prep".

### 8. Partner follow-up — "partner follow-up {market}"

1. Get the recap: the meeting-notes recap page if it exists, otherwise ask Sean to run
   "meeting notes" first or paste his notes.
2. Pull out decisions, actions (owner, date), asks to HQ and changes to audiences or
   targets.
3. Draft the follow-up message to the partner in Sean's voice, partner-safe.
4. List proposed Asana tasks (title, parent rollout task, assignee, due date). Create
   them (`skills/asana-writes`) only after Sean says "go".
5. Propose updates to the market page (targets, audiences, requests table) and the
   tracker. Apply tracker updates directly; page text after "update it".
6. Draft page under the Academy: "{Market} partner session {date}: follow-up".

### 8b. Onboard a partner — "onboard {partner}" / "getting-started pack for {partner}"

For any subsidiary, distributor or internal team getting onto BOB, including
light-touch partners outside the rollout markets (`markets.md`).

1. Copy **Template: Partner onboarding email** (`markets.md`) into a draft and fill
   the fields: names from the request, the market (or "Other countries" if it isn't
   in the registration list), the Academy link. Use `my-writing-style`. Sean sends it.
2. Point to **Partner onboarding: BOB setup and training**; don't write a separate
   pack per partner.
3. One tracker row per person (Edu Hub market set), and the one Admin Console person
   through workflow 4 (account request to Derek; Sean sends).
4. Light-touch partner: add or update its row in `markets.md` "Light-touch partners"
   by PR, or list it for Sean.

### 9. Draft to a partner — "draft to {partner}"

Use `my-writing-style`. Pull the facts from the market page and tracker, never from
memory. Short paragraphs, one ask per paragraph, named owners, closing that invites a
reply. Return it in chat, or as a draft page if it's long.

### 10. What Blanca can take — "what can Blanca take"

Marketing support is mostly gone since 24 Nov 2026 and the `growth` agent now drafts that
work, so say that first and point there; only list items for Blanca if Sean names her. Go through the active rollout markets and list marketing-side items only (the split is in
`hq-partner-rhythm.md`): kit localisation briefs, posters and QR displays, value sheet,
practice-story write-ups, event follow-up emails, the IDB Challenge tie-in. Each item
with market, what "done" looks like and a date. Chat only; Sean decides what to hand over.

## Output

Return the result JSON in `agents/market-rollout.md`. Put links to every page or row
written in `summary`, the actions only Sean can take in `for_sean` (send, approve,
grant, decide), and Blanca's candidates in `for_blanca`. End with the Agent run log row.
