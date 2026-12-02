---
name: boom-boom-derek
description: Weekdays 08:45: backup poster for Boom Boom Derek. Posts today's queued outbox row now (built-in browser, Claude in Chrome when signed out); runs the full agent only if the cloud Routine didn't.
---

Account: Personal. Boom Boom Derek, PC backup poster. Work in %USERPROFILE%\dev\curagents. Live: don't ask Sean first. Never type credentials or click sign-in, cookie or consent buttons.

Why this task exists: the thinking runs in the cloud Routine "Boom Boom Derek (Curaden)" (weekdays 08:20), which writes the ping to the Notion Webex outbox; the Webex courier posts it. This task makes sure today's ping actually reaches Webex even when a courier slot is missed or the built-in browser is signed out. It never writes local `.boom-boom-derek/outbox/` files and never posts from them (delete any you find).

1. `git fetch origin main`. If the checkout is on `main` and clean, `git pull --ff-only`; otherwise read every file from `origin/main` (`git show origin/main:<path>`). Read `RUNTIME.md` ("PC runs" › "Webex courier" and "Manual PC runs"), `agents/boom-boom-derek.md` and `skills/webex-web/SKILL.md`.

2. Did the cloud run happen today? Read the Agent run log (view mode, `view://4027e8aa-bbb4-816e-b040-000cbf51881b`) for a `boom-boom-derek` row dated today.
   - Yes → don't re-judge. Go to step 3.
   - No (Routine missed or failed) → run the agent as its spec says for a PC run ("boom boom" on Sean's PC): page, sources, ledger, judge, page rewrite, and if the rules call for a ping, ONE Webex outbox row (spec Workflow step 7). Then step 3.

3. Post today's row. Read the Webex outbox in view mode (`view://4157e8aa-bbb4-813c-a25e-000c3f1f159d`) for a row with Agent `boom-boom-derek`, Title `Boom Boom: {Weekday d Mon}` for today.
   - No row, or Status Posted / Held / Dropped → nothing to send. Go to step 4.
   - Status Queued → do the courier's step 1 (sign-in) and step 2 (post that one row) from `RUNTIME.md` exactly: built-in browser first (`mcp__Claude_Browser__*`); if it shows the Webex sign-in page, use Claude in Chrome (`mcp__claude-in-chrome__*`, own new tab, closed at the end), which usually stays signed in. Use the space URL segments from the skill's Spaces table (the common chat needs the `conv-r` segment). Check for team replies since the row was written first (courier rule for Boom Boom rows). Post with `scripts/webex-post.js` in ONE `javascript_tool` call after a reload, retry up to 3 times on `retry: true` (the marker prevents a double post), verify with `scripts/webex-read.js` (`markerCount: 1`), screenshot, set the row to Posted with Posted at, and add "posted {HH:MM} in {space}" to the ping history on Derek's page.
   - Neither browser can post (both signed out, or not reachable) → leave the row Queued (the courier retries at its next slot until it expires at 18:00), add a Courier note with the reason, and send ONE `PushNotification` (status "proactive"): "Boom Boom Derek ping is waiting: Webex signed out in both browsers. Ctrl+Shift+B in Claude desktop and sign in to web.webex.com; the courier sends it at its next run." Skip the notification if a run-log row from the last 4 hours already says "Webex signed out".

4. Write one run-log row (Agent `boom-boom-derek`, Where `PC`, Account `Personal`, Outcome `posted` / `no-op` / `partial` / `failed`, Summary: cloud run found or not, mode, row status, which browser posted). End with a short summary for Sean: mode, bánh mì count, posted (with the screenshot) or why not, Derek's replies since the last ping, Asana subtasks to tick, anything handed to Sean.
