---
name: brand-check
description: >
  Brand and clinical-claim check for BOB brand assets and website content, plus the
  Webflow publishing gate. Checks that an asset or page has the right approver
  (RACI), is in the asset taxonomy, uses the Curaprox Apps design system, and that
  any efficacy or medical wording has `legal_approved: true` before it is published.
  Then, on Sean's yes, syncs approved assets to Webflow and publishes. Triggers on
  "brand review", "check approvals", "audit brand assets", "brand asset status",
  "clinical claim check", "legal check", "publish to webflow", "sync assets to
  webflow", "webflow status", "update webflow", "push to website". On request only:
  nothing runs this on its own (the old webhooks are gone). Other skills that need a
  `Legal check` call it.
---

# Brand check and Webflow publishing gate

Replaces the `brand-asset` and `webflow` agents. Nothing reaches the live website, and
no brand asset counts as approved, without passing this check.

## Read first

- `dream.md` §2 (clinical claims rule, medical-device line, no calls as a next step) and
  §3 (who writes where).
- `docs/design/` (DESIGN.md, tokens.json / tokens.css, logos/): the Curaprox Apps design
  system, the reference for logos, typography and colour.
- `skills/asana-writes/SKILL.md` before any Asana comment or move.
- `RUNTIME.md` "Reading Notion": view mode only, never SQL or rows mode.
- Webflow IDs (site, Brand Kit collection, What's New collection) are in the Webflow
  connector or `.env`; never write them into a page or comment.

## Hard rules

1. **Clinical claims: ANY efficacy or medical language needs `legal_approved: true`
   before publish, no exceptions**, whatever the domain or approver. `legal approved`
   must come from a Legal/Compliance person in the task comments or on the Notion row.
   Never approve a claim yourself.
2. **Only a brand-check run records approvals.** Other skills that find clinical
   wording set `Legal check` on their row and send it here.
3. **Never mark an Asana task Done or move it**; only comment (Asana writes follow
   `skills/asana-writes/SKILL.md`, after a yes).
4. **Dry run first, write after a yes.** Show the verdict, the comment text and the
   Webflow change; write only when Sean says go.
5. **Never publish without a recorded approval** (the audit comment on the task, below).
6. **Never delete Webflow items or collections.** Create or update only.
7. **Homepage and hero sections** need Sean's explicit instruction in this chat, every time.
8. One audit comment per task per Done transition; one Webflow sync per task and asset
   type (check the task's comments and the Webflow item before writing, so a re-run
   never doubles).
9. No call, sync or meeting as a next step: name the approver, the missing sign-off
   and the comment to post.

## A. Brand review (asset on an Asana task)

1. **Classify.** Read the Asana task (description, subtasks, comments). Match the asset
   to the taxonomy, then the RACI domain. Not in the taxonomy: post the Taxonomy
   Warning and stop (no approval comment).
2. **Already approved?** Look for an `[Agent Audit: ...]` comment for this transition.
   If found, report it and stop.
3. **Look for the approval signal** in the comments: `approved`, `LGTM`, `sign off`,
   a tick, from the person holding the Approver role in the RACI table (match the
   commenter's name to the role). If the description or comments contain clinical
   claims, also require `legal approved` from Legal/Compliance.
4. **No signal:** draft the Gate Blocked comment and report it. Do not allow Done.
5. **Signal found:** draft the audit comment. After Sean's yes, post it on the task.
   That comment is the record of the approval (who, when, asset, link).
6. For `logo`, `typography` and `color`, check the asset against `docs/design/`.
   For `web_asset` and `store_screenshot` also run the claims scan (section B).

### Asset taxonomy

Only these types are approved for the BOB App overhaul; anything else gets a Taxonomy Warning.

| ID | Name | Formats |
|---|---|---|
| `logo` | Brand Logos | SVG, PNG |
| `icon` | UI Icons | SVG (24x24 grid) |
| `typography` | Fonts and type tokens | WOFF2, TTF |
| `color` | Colour tokens | JSON, CSS variables |
| `illustration` | 2D UI illustrations | SVG, Lottie (JSON) |
| `3D` | 3D style frames | PNG, GLTF |
| `store_screenshot` | App store assets | PNG, JPEG |
| `web_asset` | Website hero / banners | WebP, JPEG |
| `template` | Marketing templates | Figma, PSD, MP4 |

### RACI and approvers

The Done transition needs the **Approver** for the domain to have signed off in the comments.

| Domain | Owner | Reviewer | Approver | Consulted |
|---|---|---|---|---|
| Design System (tokens) | Design Ops | Frontend Lead | Design Lead | Product Lead |
| App UI (2D/3D) | UX Designer | Design Lead | Product Lead | Marketing Lead |
| GTM and Marketing | Brand Designer | Marketing Lead | Marketing Lead | Legal/Compliance |
| Core Brand (Logos) | Brand Lead | Design Lead | Exec Team | Legal/Compliance |

Roles map to people in the Notion Team Directory (view mode); if a role has no named
person, say so in the report instead of guessing.

### Requirements to flag

Flag any Asana request that bypasses these (v1): taxonomy respected; one Figma
source-of-truth library linked from the Notion App Hub; every deliverable has owner,
due window and acceptance criteria; every deliverable has a recorded approval (who,
when, what changed); export and implementation checklist per asset type.
Scope creep if asked now (v2): bulk localisation variants, GTM automation (email
drafts, web kit packaging), automated Figma diff detection.

### Comment formats

Audit trail (after approval):
```
[Agent Audit: Approved by {Name} on {Date}. Asset type: {type}.
Exported to: {Link}. Domain: {domain}. Run ID: {ISO timestamp}]
```
Gate blocked:
```
[Brand check: approval gate blocked]
This task cannot move to Done until the required approver signs off.
Asset type: {type}   Domain: {domain}   Required approver: {role}
Missing: no approval signal found in the task comments.
Needed: the {role} comments "approved" (or "LGTM").
Run ID: {ISO timestamp}
```
Taxonomy warning:
```
[Brand check: unrecognised asset type]
"{type}" is not in the BOB taxonomy (logo, icon, typography, color, illustration,
3D, store_screenshot, web_asset, template).
Needed: the PM adds the type to the Notion taxonomy before work continues.
Run ID: {ISO timestamp}
```

## B. Clinical claim check (any text)

Run on any page, post, deck, store listing or release note someone wants checked.

1. Scan for trigger words: `improves`, `prevents`, `reduces`, `clinically proven`,
   `whitens`, `heals`, `treats`, `effective against`, `recommended by`, or any other
   medical or dental efficacy language. Also flag anything that diagnoses or proposes
   treatment: that crosses the medical-device line (`dream.md` §2) and goes to Sean as
   an Inbox row (Source `agent`), not just a legal check.
2. Claims found: look for `legal_approved: true` on the item (Asana task comment from
   Legal/Compliance, or the Notion row's `Legal check`). Missing: blocked, list the
   flagged phrases, say who must sign off.
3. No claims: say "no efficacy wording found" with the phrases checked.

## C. Webflow publishing gate

Use the Webflow connector (load `webflow_guide_tool` first) or the v2 API with the
token in `.env`. Webflow work is on request only.

**Content publish ("publish to webflow" + page or item):**
1. Fetch the page or CMS item.
2. Run the claim check (B). Claims without `legal_approved: true`: block, post nothing.
3. No claims: check it uses only approved brand colours, fonts and logos
   (`docs/design/`). Non-compliant: Brand Warning, stop.
4. Check the linked Asana task has the audit comment (A). None: block.
5. Show Sean the change (item, collection, diff of copy) and wait for his yes.
6. Update the CMS item, then publish the site (`POST /v2/sites/{site}/publish`).
7. Comment on the linked Asana task (Publish Confirmation, via `skills/asana-writes`).

**Asset sync ("sync assets to webflow"):** for each approved asset (audit comment on its
task) not yet in Webflow, create or update the item in its collection:

| Asset type | Collection |
|---|---|
| `logo`, `color`, `typography` | Brand Kit |
| `icon`, `illustration`, `3D` | Asset Library |
| `store_screenshot`, `web_asset` | Marketing Assets |
| `template` | Templates |

**Release notes** ("update website too" from `skills/release`): publish the notes to the
What's New collection through steps 1-7.

**Webflow status:** list assets with an audit comment but no Webflow item (pending),
items published in the last 7 days, and items blocked on legal. Read-only.

### Webflow comment formats

Publish confirmation:
```
[Webflow: published]
Asset: {name}   Type: {asset_type}   Collection: {collection}
Item URL: {cms item url}   Published at: {ISO timestamp}
Approved by: {approver} on {date}   Run ID: {ISO timestamp}
```
Clinical claims gate:
```
[Webflow: clinical claims gate]
Cannot be published until Legal/Compliance has approved it.
Flagged phrases: {list}   Legal approval: not found
Needed: legal sign-off in the Asana task, then ask again.
Run ID: {ISO timestamp}
```
Brand warning:
```
[Webflow: brand compliance warning]
Not in the approved brand guidelines: {list}
Guidelines: docs/design/ and the Notion brand guidelines page.
Needed: use only approved brand tokens before publish.
Run ID: {ISO timestamp}
```

## Output

Report to Sean: items evaluated; approved (with the audit comment text); blocked (gate
and what is missing); taxonomy warnings; Webflow items synced, skipped, blocked; what
needs his yes. If a scheduled run called this, end with the usual run-log row
(`RUNTIME.md`).
