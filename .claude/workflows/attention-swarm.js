export const meta = {
  name: 'attention-swarm',
  description: 'What needs attention: truth-catcher, brand-asset (check only), roadmap-watch and market-rollout (rollout watch) in parallel, structured results for the orchestrator report',
  whenToUse: 'Sean asks "what needs attention" or "attention swarm" in an interactive session (agents/orchestrator.md §3.4 Scout). Read-only: no comments, posts or approvals.',
  phases: [{ title: 'Scout', detail: 'four read-only specialists in parallel' }],
}

// args (optional): { timestamp: "ISO-8601", dry_run: true|false }
// Every scout runs in check-only mode: this workflow never writes anywhere. The
// orchestrator adds §6 (agent status, Inbox check-up), turns flags into Inbox rows
// (§5) and writes its run-log row afterwards (§4).
const a = args || {}
const RESULT = {
  type: 'object',
  properties: {
    agent: { type: 'string' },
    status: { type: 'string', enum: ['ok', 'error', 'partial'] },
    actions_taken: { type: 'number' },
    actions_skipped: { type: 'number' },
    errors: { type: 'array', items: { type: 'string' } },
    flags: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['critical', 'needs-sean', 'info'] },
          reason: { type: 'string' },
          link: { type: 'string' },
        },
        required: ['severity', 'reason'],
      },
    },
    lessons: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string' },
  },
  required: ['agent', 'status', 'summary', 'flags'],
}

const brief = (name, label, extra) => `Brief (agents/orchestrator.md §3.3):
${JSON.stringify({
  package: `attention-${name}`,
  trigger_type: 'swarm',
  trigger_label: 'attention',
  timestamp: a.timestamp || 'now',
  dry_run: true,
  goal: `${label}: what needs Sean's attention right now`,
  allowed: ['read only'],
  not_allowed: ['Asana comments or moves', 'Notion writes', 'Webex posts', 'approvals recorded', 'GitHub issues'],
  output: 'result JSON (agents/orchestrator.md §3.5)',
}, null, 2)}
${extra}
This is CHECK ONLY: report what you would flag or comment, write nothing anywhere.
Return the result JSON with specific summaries (task ids, links), flags for anything
Sean must decide, and lessons for anything you had to guess.`

phase('Scout')
const SCOUTS = [
  ['truth-catcher', 'Alignment scan of BOB App and the App Tasks intake board', 'Follow the spec\'s scan but post no comments.'],
  ['brand-asset', 'Brand approval gates and clinical-claim check', 'Check only: no approvals recorded.'],
  ['roadmap-watch', 'Roadmap drift (Notion vs Asana and Jira)', 'Do not write the report page or the outbox row; return the findings.'],
  ['market-rollout', 'Rollout watch across the rollout markets', 'Run "rollout watch"; do not update market pages.'],
]
const results = await parallel(SCOUTS.map(([name, label, extra]) => () =>
  agent(brief(name, label, extra), { label: name, phase: 'Scout', agentType: name, schema: RESULT })))

const done = results.filter(Boolean)
const missing = SCOUTS.map(s => s[0]).filter(n => !done.some(r => r.agent === n))
if (missing.length) log(`No result from: ${missing.join(', ')} (report them as failed)`)
return { results: done, missing }
