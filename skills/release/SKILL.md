---
name: release
description: >
  Cut a release of BOB App and/or RevolveNote: compile release notes from resolved
  Jira issues, create the Notion changelog page, tag the GitHub release, hand BOB
  notes to the team update, sync RevolveNote, and optionally update the website
  What's New page. Manual only, on Sean's explicit request; releases are human acts.
  Triggers on "cut release", "release BOB v...", "release RevolveNote v...", "ship
  release", "tag release". Needs a version and a product.
---

# Release

Replaces the `release` agent. A release is an intentional human decision: this skill
never runs on its own, on a schedule or because a ticket moved.

## Read first

- `dream.md` §2 (release authority, medical-device line, clinical claims rule, Jira
  guard) and §3.
- `RUNTIME.md` "Reading Notion": view mode only.
- `skills/curaden-communications/SKILL.md` (RevolveNote sync) and
  `skills/brand-check/SKILL.md` (claim check, Webflow gate).

## Hard rules

1. Manual only. Needs Sean's request in this chat.
2. Ask for the version if missing; never guess a semver. Ask for the product
   (BOB, RevolveNote or both) if missing.
3. Confirm before re-releasing a version that already has a GitHub release or changelog page.
4. Never force-push tags or delete GitHub releases once created.
5. Never submit to an app store: this creates notes and tags only; store submission is a
   separate human step.
6. Never approve clinical claims. Run the claim check (`skills/brand-check` section B) on
   the notes before the Notion page is created; flagged wording stops the run until
   legal approves it. Release notes must not diagnose or propose treatment.
7. GitHub is read-only except the release tag you were asked to create. Show the notes
   and the tag, wait for Sean's yes, then create.
8. Jira guard: if Jira returns 0 issues for BA or a known key (BA-8) is 404, the
   connector lost access. Stop and say so; never publish empty notes.

## Steps

1. **Parse.** Version (`v1.2.0`) and product. Check whether this version and product
   already exist: the GitHub releases (`gh release list -R Curadenapps/<repo>` or the
   connector) and the Notion changelog pages. If yes, confirm first.
2. **Find the last release date** from the previous GitHub release for that product and
   the latest changelog page (Notion, view mode). No previous release: ask Sean for the
   start date.
3. **Compile the notes from Jira.** BOB is Jira project `BA`:
   `project = BA AND statusCategory = Done AND resolved >= "{last_release_date}" ORDER BY issuetype ASC, priority DESC`.
   For RevolveNote use its Jira project; ask Sean if you don't know the key. Ignore Xray
   test issue types. Group:

   | Group | Jira issue types |
   |---|---|
   | New features | Story, Epic |
   | Bug fixes | Bug |
   | Improvements | Task, Sub-task |
   | Infrastructure | Tech debt, Spike |

   Format:
   ```markdown
   # {Product} {version} - {Release Date}

   ## New features
   - **BA-123** - one-line summary a clinician understands

   ## Bug fixes
   - **BA-124** - ...

   ## Improvements
   - **BA-125** - ...

   ---
   Jira sprint: {sprint name}   Previous release: {previous version}
   ```
   Plain words, no internal jargon, no patient data.
4. **Claim check** on the notes (rule 6). Show Sean the notes and the issue count and
   wait for his yes before writing anything.
5. **Notion changelog page** (after the yes): create `{Product} {version} - Release Notes - {DATE}`
   with the notes as content, property `release`, under the BOB App hub page
   `1f37e8aabbb480efb62ac97d457cdf94` (or the changelog parent Sean names). Return its URL.
6. **Product steps.**
   - **BOB:** the notes page goes into the next team update under Done: tell Sean to
     run `announcements` (or an adhoc release post if he asks). Nothing is posted to Webex here.
   - **RevolveNote:** run `skills/curaden-communications` procedure 1 (RevolveNote
     weekly sync) to push the latest state to `Curadenapps/revolvenote`, then create the
     GitHub release: tag `{version}`, target `main`, body = the notes.
   - **Both:** do both.
7. **Website (optional).** Only if Sean says "update website too" or `+webflow`: pass
   the notes and the Notion URL to the Webflow publishing gate in `skills/brand-check`
   (section C, release notes). Otherwise skip and say Webflow was not updated.
8. **Record.** The Notion changelog page is the release record (version, product, date,
   GitHub release URL, Webflow yes/no, issue count). Add the GitHub URL and the line
   "Webflow: updated | not updated" to the page.

## Output

```
Release complete - {Product} {version}

Release notes: {Notion URL}
GitHub tag: {release URL}
Team update: for announcements to pick up (BOB)
Webflow: updated | not updated

Issues included: {N} ({N} features, {N} fixes, {N} improvements)
Sprint: {name}   Previous release: {version} ({N} days ago)
```
Anything blocked (claims, Jira guard, duplicate version) is listed first, with what is
needed to go on.
