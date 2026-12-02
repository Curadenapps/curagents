# Archive

History that is no longer how the system runs. Read it for background only; the current
setup is in `RUNTIME.md`, `dream.md`, `docs/curaden-routines.md` and `docs/handoff.md`.

- `migration-to-curaden.md`, `migration-mega-prompts.md`, `runtime-migration-section.md`: the Oct–Nov 2026 move to the Curaden account (done).
- `personal-routines-archive.md`: the old Personal-account Routine prompts.
- `pc-tasks/`: copies of PC scheduled tasks that no longer run (only the Webex courier runs on Sean's PC).
- `handoff-history.md`: older handoff sections.

## Agents archived 2 Dec 2026 (`agents/`)

asana-maintenance, notion-sync, figma, github, brand-asset, webflow and release: their
webhook and CI triggers were dead and the run log shows no runs. Their know-how lives on
in `skills/asana-writes`, `skills/brand-check` and `skills/release`; notion-sync, figma and
github have no successor (agents read Notion live; GitHub through `gh` or the connector).
The GitHub Actions workflows, `scripts/gate.ts`, `scripts/run-agent.sh` and the unused
`src/` clients were deleted in the same change (they are in git history).
