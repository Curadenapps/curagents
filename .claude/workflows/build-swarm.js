export const meta = {
  name: 'build-swarm',
  description: 'Build swarm: plan a goal into independent packages, build each in its own worktree (builder or skill-smith), verify each with an independent verifier, one repair round, return branches and lessons',
  whenToUse: 'Sean asks "build swarm: X", "swarm build X", "make a skill for X" or "add skill <github url>" in an interactive session (skills/swarm/SKILL.md). Nothing is pushed, merged or posted: the orchestrator integrates after Sean says yes.',
  phases: [
    { title: 'Plan', detail: 'packages and Briefs (skipped when packages are given)' },
    { title: 'Build', detail: 'builder or skill-smith per package, own worktree' },
    { title: 'Verify', detail: 'independent verifier per package, one repair round' },
  ],
}

// args: {
//   goal: "one line outcome",                       (required unless packages given)
//   context: ["facts with sources"],                (optional, passed to the planner)
//   packages: [Brief],                              (optional: skip planning; Brief = skills/swarm §3)
//   maxPackages: 4,                                 (optional, default 4: skills/swarm §5 size rule)
//   lenses: ["correctness", "safety/scope"],        (optional verifier lenses, default one)
//   timestamp: "ISO-8601"
// }
const a = args || {}
const MAX = a.maxPackages || 4
const LENSES = a.lenses && a.lenses.length ? a.lenses : ['correctness and definition of done']

const BRIEF = {
  type: 'object',
  properties: {
    package: { type: 'string' },
    kind: { type: 'string', enum: ['build', 'skill'] },
    goal: { type: 'string' },
    why: { type: 'string' },
    context: { type: 'array', items: { type: 'string' } },
    skills: { type: 'array', items: { type: 'string' } },
    allowed: { type: 'array', items: { type: 'string' } },
    not_allowed: { type: 'array', items: { type: 'string' } },
    done_when: { type: 'array', items: { type: 'string' } },
    files: { type: 'array', items: { type: 'string' } },
    budget: { type: 'string' },
  },
  required: ['package', 'kind', 'goal', 'context', 'allowed', 'done_when', 'files'],
}
const PLAN = {
  type: 'object',
  properties: {
    outcome: { type: 'string' },
    packages: { type: 'array', items: BRIEF },
    later: { type: 'array', items: { type: 'string' } },
  },
  required: ['outcome', 'packages'],
}
const BUILT = {
  type: 'object',
  properties: {
    package: { type: 'string' },
    status: { type: 'string', enum: ['done', 'partial', 'blocked'] },
    branch: { type: ['string', 'null'] },
    commit: { type: ['string', 'null'] },
    files: { type: 'array', items: { type: 'string' } },
    drafts: { type: 'array', items: { type: 'string' } },
    checks: {
      type: 'array',
      items: {
        type: 'object',
        properties: { item: { type: 'string' }, result: { type: 'string', enum: ['pass', 'fail', 'not-run'] }, note: { type: 'string' } },
        required: ['item', 'result'],
      },
    },
    blocked_on: { type: ['string', 'null'] },
    lessons: { type: 'array', items: { type: 'string' } },
  },
  required: ['package', 'status', 'branch', 'commit', 'files', 'checks'],
}
const VERDICT = {
  type: 'object',
  properties: {
    package: { type: 'string' },
    lens: { type: 'string' },
    verdict: { type: 'string', enum: ['pass', 'fail'] },
    failures: {
      type: 'array',
      items: {
        type: 'object',
        properties: { item: { type: 'string' }, evidence: { type: 'string' }, fix: { type: 'string' } },
        required: ['item', 'fix'],
      },
    },
    notes: { type: 'string' },
  },
  required: ['package', 'lens', 'verdict', 'failures'],
}

// ---- Plan ----
let packages = a.packages
let later = []
if (!packages || !packages.length) {
  phase('Plan')
  if (!a.goal) throw new Error('build-swarm needs args.goal or args.packages')
  const plan = await agent(`You plan a build swarm (skills/swarm/SKILL.md §2 steps 1-4). Do not build anything and write nothing.
Goal: ${a.goal}
Known context: ${JSON.stringify(a.context || [])}

1. Scout: read dream.md §2-3, SCOPE.md, and the specs, skills (skills/, .claude/skills/) and files that touch this goal. Skills first (skills/swarm §1): new know-how is a skill (kind "skill", built by skill-smith), everything else kind "build".
2. Cut the goal into at most ${MAX} packages that can each be built and checked alone: no package needs another's output and no two touch the same file (list each package's files). Anything that must wait goes in "later".
3. Write one Brief per package (skills/swarm §3): facts with sources (file:line, ids), skills to load, "allowed" as narrow as possible (worktree files and Notion drafts only; never posts, Asana writes, pushes or prod), and done_when lines a verifier can check without asking.`,
    { label: 'planner', phase: 'Plan', schema: PLAN })
  if (!plan) throw new Error('planner returned nothing')
  packages = plan.packages
  later = plan.later || []
  log(`Plan: ${plan.outcome} (${packages.length} packages)`)
}
if (packages.length > MAX) {
  const dropped = packages.slice(MAX).map(p => p.package)
  log(`Over the size rule: building ${MAX}, left for later: ${dropped.join(', ')}`)
  later = later.concat(dropped)
  packages = packages.slice(0, MAX)
}

const briefText = (p) => `Brief (skills/swarm/SKILL.md §3):
${JSON.stringify({ trigger_type: 'swarm', trigger_label: 'build-swarm', timestamp: a.timestamp || 'now', dry_run: false, ...p }, null, 2)}`

const build = (p, repair) => agent(
  `${briefText(p)}
${repair ? `
REPAIR ROUND. A previous attempt is on branch ${repair.branch} at commit ${repair.commit}. Start by bringing it into your worktree (git cherry-pick ${repair.commit}, or git merge ${repair.branch}), then fix exactly these verifier findings and nothing else:
${JSON.stringify(repair.failures, null, 2)}
` : ''}
Load the `swarm` skill and act as the ${p.kind === 'skill' ? 'skill-smith' : 'builder'} (skills/swarm/SKILL.md §6). Build this one package to its done_when, commit in your worktree, and return the builder JSON.`,
  {
    label: `${repair ? 'repair' : 'build'}:${p.package}`,
    phase: 'Build',
    agentType: 'general-purpose',
    isolation: 'worktree',
    schema: BUILT,
  })

const verify = (p, built) => parallel(LENSES.map(lens => () => agent(
  `${briefText(p)}
Builder result:
${JSON.stringify(built, null, 2)}
Load the `swarm` skill and act as the verifier (skills/swarm/SKILL.md §6): read-only, never edit or commit. Your lens: ${lens}. Verify this package against its done_when and the rules, reading the files at commit ${built.commit}. Default to fail when you can't confirm a line.`,
  { label: `verify:${p.package}:${lens.split(' ')[0]}`, phase: 'Verify', agentType: 'general-purpose', schema: VERDICT })))
  .then(vs => vs.filter(Boolean))

// ---- Build → Verify → (one) Repair → Verify, per package, no barrier ----
const results = await pipeline(
  packages,
  (p) => build(p, null),
  async (built, p) => {
    if (!built) return { package: p.package, status: 'failed', note: 'builder returned nothing' }
    if (built.status === 'blocked' || !built.commit) return { package: p.package, status: built.status, built, verdicts: [] }
    let verdicts = await verify(p, built)
    let failures = verdicts.flatMap(v => v.verdict === 'fail' ? v.failures : [])
    if (!failures.length && verdicts.length) return { package: p.package, status: 'verified', built, verdicts }
    log(`${p.package}: ${failures.length} finding(s), one repair round`)
    const fixed = await build(p, { branch: built.branch, commit: built.commit, failures })
    if (!fixed || !fixed.commit) return { package: p.package, status: 'partial', built, verdicts, note: 'repair returned nothing' }
    verdicts = await verify(p, fixed)
    failures = verdicts.flatMap(v => v.verdict === 'fail' ? v.failures : [])
    return { package: p.package, status: failures.length ? 'partial' : 'verified', built: fixed, verdicts, first_attempt: built.branch }
  })

const out = results.filter(Boolean)
return {
  verified: out.filter(r => r.status === 'verified').map(r => ({ package: r.package, branch: r.built.branch, commit: r.built.commit, files: r.built.files, drafts: r.built.drafts || [] })),
  partial: out.filter(r => r.status !== 'verified').map(r => ({ package: r.package, status: r.status, branch: r.built && r.built.branch, open: (r.verdicts || []).flatMap(v => v.failures || []), blocked_on: r.built && r.built.blocked_on, note: r.note })),
  lessons: out.flatMap(r => (r.built && r.built.lessons) || []),
  later,
  next: 'skills/swarm §2 step 7: show Sean the branches; merge into the session branch and open one PR only on his yes; sort lessons into skill-smith packages, docs/handoff.md or the Inbox.',
}
