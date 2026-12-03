# App Support: reference sections

Moved out of `agents/app-support.md` on 2 Dec 2026 so the hourly runs, which mostly
find nothing new, read less. Same rules as the spec; read a section here only when
the spec points to it.

## Worked example (10 Nov 2026)

(From when BOB requests were Sean's; since 18 Nov the same steps run in Fabian's name.)

Task `1220394967220814` "Business Address": a dentist in Italy, BOB on iOS, asked "How
can I change address of my practice?". He's a legacy Coach, so he can't edit practice
details himself.

- **Class**: support, type `practice-details`, plus a product gap (legacy Coaches can't
  become Practice Admin or edit practice info).
- **Reply** (written on the task by Sean's Routine in Sean's voice; Sean checks it on
  the "Review" subtask, adds the submitter, and the next run @mentions them):
  > Hi Name, thanks for getting in touch!
  >
  > At the moment your account can't edit the practice details, so I'll update the address for you. Could you reply here with the new practice address (street and number, postcode, city and country)?
  >
  > Let me know and I'll change it in BOB for you.
  >
  > — Sent by Sean's support assistant (automated). Reply here and I'll see it.
- **When he replies**: a subtask for Sean, "Sean: change in BOB Admin": *BOB Admin →
  Practices → {practice} → Address: replace with {street and number}, {postcode},
  {city}, {country}.* Plus the same change as one `bob-admin` line the owner
  (today Fabian, or Sean when covering) can run on their own PC and sign-in
  instead (`skills/bob-admin`): `bob-admin --env prod --dry-run practices update
  {practice id} --street "…" --zip "…" --city "…"` (prod writes need their own
  unlock; they drop `--dry-run` once it looks right). Every change task gets this
  line when the change is something `bob-admin` can do.
- **When Sean marks the subtask done**: a short "All done" reply to the submitter,
  then the task is marked complete.
- **The gap**: one dev ticket ("Let legacy Coaches become Practice Admin and edit
  practice details"), moved to In Development so it reaches Jira, unless an open
  ticket already covers it.


## Invite run (Fabian's PC)

(Heading kept for links. Since 3 Dec 2026 it runs in the cloud.)

Adds a submitter to their form task. Since 2 Dec 2026 it uses the Asana REST API with
Fabian's personal token (`ASANA_TOKEN`, the one `bob-support` uses), **no browser**:
the browser version stopped whenever Asana got signed out (app restart, expired
session), which happened most weeks. The connector can't do it (`add_followers` with
an email → "Not a valid actor ID"), but the REST API can in two calls (tested 2 Dec
2026 on six tasks). Since 3 Dec 2026 it runs as the cloud Routine **"App Support
invites (cloud)"** on Fabian's account at 09:10, 13:10 and 16:10 Zurich, Monday to
Friday, with `ASANA_TOKEN` and `NOTION_API_KEY` in the Routine's environment and
`app.asana.com` and `api.notion.com` allowed in its network access, so it never
depends on Fabian's PC (the desktop task "App Support invites (Fabian)" is paused).
"invite {task link}" in any session with `ASANA_TOKEN` runs it for one task. Each run:

1. **Switch.** Read the Agent registry row "App Support (Fabian)" (`RUNTIME.md`, "The
   switch"). If its Account isn't `Fabian`, log `no-op` and stop.
2. **Token.** Read `ASANA_TOKEN` from the environment (on a Windows PC also the user
   scope, `[Environment]::GetEnvironmentVariable("ASANA_TOKEN","User")`). Never print
   it. Missing, or `GET /users/me` fails: log `failed` ("Asana token") and say so in
   the final message (on a PC also `PushNotification`), and stop.
3. **Find the approved ones** with the connector: the subtasks of each "App Support:
   needs you" task (search it as in "Scheduled run" step 5), completed in the last 14
   days. An `Invite:` subtask is a standard reply the hourly run already posted and
   completed itself; any other ticked subtask is one the owner approved. Keep those
   whose notes say `Route: Asana` and that have no comment starting "Done". For each, read the form
   task link and the email from the subtask notes, and check the form task's
   `followers.email`: already a follower → skip (the hourly run finishes it).
   **Also** (Fabian, 26 Nov 2026): open form tasks on the board (not in Done) with a
   comment written by hand by a team member (any author in the workspace who isn't the
   submitter, and the text doesn't end with the automated sign-off "(automated)") and
   no follower matching the form email. Comments from App Support itself still wait
   for the ticked Review subtask. At most 10 per run in all.
   **Duplicate sign-up tasks count as form tasks here** (Fabian, 1 Dec 2026, after the
   1 Dec run skipped four of them): the tasks the practice approval run creates
   ("Duplicate sign-ups" above, notes ending "created by the practice approval run
   (bob-admin)") are invited like any form task, both on a ticked Review and on a
   hand-written team comment. Their `Email address` line is the form email.
4. **Invite**, one task at a time, through `https://app.asana.com/api/1.0` with the
   header `Authorization: Bearer {token}` (curl or Python in the cloud, `Invoke-RestMethod`
   on a PC; send JSON as UTF-8 so accents survive; never echo the header):
   1. `POST /workspaces/1171371475355741/addUser` with `{"data":{"user":"{email}"}}`
      (the email exactly as in the form). It returns the person's user gid; an outside
      address becomes a workspace guest, and someone already in Asana just comes back.
      It never adds them to a project.
   2. `POST /tasks/{form task}/addFollowers` with `{"data":{"followers":["{gid}"]}}`.
   3. **Assign the form task to them**: `PUT /tasks/{form task}` with
      `{"data":{"assignee":"{gid}"}}`. If Asana won't assign it, leave the assignee and
      say so in the run log summary; the invite still counts.
   4. Post the pointer comment: `POST /tasks/{form task}/stories` with `html_text`
      `<body>Hi <a data-asana-gid="{gid}"/>, I've answered your request just above.
      Reply here and I'll see it.\n\n{the same line in the request's language, with the
      first name from the Name field, when it isn't English}\n\nFabian</body>` (escape
      `&` as `&amp;`). For a hand-written team comment the same line points to it.
   5. **Move it to Awaiting Feedback** (Fabian, 2 Dec 2026): `POST
      /sections/1209694559164450/addTask` with `{"data":{"task":"{form task}"}}`,
      when the task is in Inbox or Refinement (WIP); any other column stays.
   6. Check: `GET /tasks/{form task}?opt_fields=followers.email,assignee.gid,memberships.section.name`
      shows the follower, the assignee and Awaiting Feedback, and the App Tasks board
      (`1200298616652229`) `project_memberships` don't include their gid. Comment
      "Done: sent (invited {date})" on the Review subtask (when there is one).
4b. **Hand back** (Fabian, 2 Dec 2026, a safety net for section 4 "When the submitter
   answers", which the hourly Routine does): every open form task on the board that is
   assigned to its requester and whose newest comment is from that requester goes back
   to the owner for today (`agents/app-support.md` "Vacation cover": Janine
   `1198201784164499` from 4 to 22 Dec 2026, otherwise Fabian `1196321462158324`) with
   `PUT /tasks/{gid}` and `assignee`, with no comment. The hourly Routine then reads the
   answer as usual.
4c. **Cover handover** ("Vacation cover"), REST, no comments: from 4 to 22 Dec 2026,
   every open task on the board (`1200298616652229`, not in Done or Archived/Rejected)
   assigned to Fabian or Sean, and every open subtask of "App Support: needs you
   (Fabian)" or "(Sean)" assigned to Fabian or Sean whose name doesn't contain
   ": change in", goes to Janine (`1198201784164499`). From 23 Dec 2026 on, the same
   tasks and subtasks assigned to Janine go back to Fabian. Board tasks only; nothing
   outside the board and those two "needs you" tasks is touched.
5. **Anything unexpected** (an API error, the address rejected, they turn up as a
   board member): don't go on with that task. Comment "Invite failed: {reason}. Please
   add them by hand (+ next to the avatars, untick 'Also invite to project')." on the
   Review subtask (or tell Fabian in the run summary when there's none), reopen it,
   and go on with the next.
6. **Run log.** One row as `RUNTIME.md` describes: Agent `app-support`, Where `Cloud`
   (or `PC` for a session), Account `Fabian`, Outcome `ok` / `partial` / `failed` /
   `no-op`, Summary "{n} invited, {k} handed back, {h} handed over, {m} failed". No
   names or emails.

Hard limits: only addresses from the form's `Email address` field, only for a Review
subtask the owner ticked or a comment a team member wrote by hand, only that one task
(never the project), never a password or
sign-in, never more than 10 a run, never print the token. The API steps are the ones
tested by hand on 2 Dec 2026.


## Mailboxes: info@ / support@bobscore.com and curaden.apps@curaden.ch (planned, not active)

**Status: disabled.** This needs a mail connector (MCP) for the bobscore.com mailboxes
that Curaden IT has approved. Until then App Support doesn't read or write email, and a
mailbox phrase gets the answer "the mail connector isn't approved yet". When IT
approves one, Sean changes this status line by PR and names the connector here.

What it will do then, with the same rules as the Asana replies:

1. **Read** new threads in **info@bobscore.com** and **support@bobscore.com** (BOB) and
   **curaden.apps@curaden.ch** (Curaprox app) since the last run. Leave newsletters, auto-replies and delivery notices alone.
2. **Classify** each one the same way (support, dev, feedback, spam) and pick the owner
   (Fabian, Sean covering). info@ also gets sales, partnership and press
   mail: those go to Sean in the summary (leads to market-rollout), with no draft unless
   he asks.
3. **Draft** the reply in the same mailbox's Drafts, from the playbook
   (`docs/app-support-playbook.md`): its facts (section 1), the request type and
   Sean's call for it (section 2), the matching template (section 3, adapted, never
   pasted as it is), Notion links one by one and never the internal pages (section 4),
   and the email voice (section 5). Start "Hey there!" with no sign-off (the Outlook
   signature adds it). A request no playbook, FAQ or Support reply covers gets no
   draft: the summary says "no source". It never asks for passwords and never writes
   patient data; if a sender includes patient data, the summary tells the owner.
4. **Send** only on the owner's explicit "send" for that draft. Email has no
   auto-send: "What it posts on its own" covers Asana replies only, until Sean
   adds an email column by PR.
5. **Track** anything that needs a change or a dev ticket: propose a task on the App
   Tasks board with the same fields as the form (owner approves), so one board holds
   every open request. The subtask, closing and dev hand-off rules above then apply.

Mail stays in the mailbox. Names, addresses and message text never go into Notion,
Webex, GitHub, run logs or the result JSON; those use thread links only.

### Learning from sent mail

Every email draft teaches the next one, the way owner edits teach the Asana replies.
This covers the email route's drafts in Review subtasks today and the mailbox drafts
once mail is connected.

1. **Compare.** For each draft App Support wrote that the owner has since sent
   (email route: the Review subtask is ticked and the owner pasted what they sent, or
   the mailbox's Sent folder once connected), compare the sent text with the draft.
   No change: nothing to learn.
2. **Record.** For each real change (a fact corrected, a section cut, another template,
   a shorter line, a link added), write one anonymised `mail_learning` candidate into
   the run's Agent run log row: request type, what the draft did, what was sent, and
   the rule in one sentence. A new fact is also an FAQ candidate; a voice habit is a
   voice note.
3. **Fold in.** The weekday maintenance session adds candidates to section 8 of
   `docs/app-support-playbook.md` by PR. The same correction twice rewrites the rule
   in sections 1–5 instead; a request type that comes in three times and isn't in
   section 2 gets its own entry. A change to a reply the team copies by hand also goes
   to the Notion Support replies page, so both stay word for word the same.
4. **Wins.** Sean's direct edits to the playbook, or "support playbook: …" in a
   session, beat learned entries. A clash with a product FAQ goes to Sean.

