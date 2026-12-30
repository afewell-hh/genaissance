'use strict';
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const {facts} = require('./work-queue');
const {audit} = require('./obligation-audit');
const repo = 'afewell-hh/genaissance';
const marker = '<!-- genaissance-maintenance-v1 -->';
const tasks = {
  screen: 'Screen eligible changes and record exclusions',
  verify: 'Reproduce the claim and identify missing evidence',
  assess: 'Compare outcomes, burden and competing explanations',
  transfer: 'Check for an authorized transfer and preserve holds',
  improve: 'Propose a reversible test or document why to wait'
};
// The approved profiles are bound to both issue number and work key.
// The task fields choose editorial prompts only, never tools or permissions.
const proposals = {
  counterexample: 'Test one discriminating check against the existing check',
  friction: 'Compare the current process with one optional step removed',
  replication: 'Try to falsify the finding in a second setting'
};
const profiles = new Map([
  [2, ['genaissance-first-engagement', 'Owner initiates transfer', 'transfer']],
  [21, ['hnp-sprint-practice', 'Local team decides', 'verify']],
  [24, ['neocloud-economics', 'Public evidence only', 'screen']],
  [26, ['agent-led-maintenance', 'Internal pilot', 'assess']],
  [32, ['hoss-appliance-delivery', 'HOSS lead decides', 'verify']],
  [45, ['northstar-teaching', 'Fictional previews only', 'screen']]
]);
function field(body, name) {
  const hits = body.split(/^### +/m).slice(1).map(v => v.split(/\r?\n/))
    .filter(([k]) => k.trim() === name);
  if (!hits.length) return '';
  return hits.length === 1 ? hits[0].slice(1).join('\n').trim() : null;
}
function labels(i, group) {
  return i.labels.map(l => l.name).filter(v => v.startsWith(group + ':'));
}
function plan(issues, today) {
  const open = issues.filter(i => i.state === 'open' && !i.pull_request);
  const register = open.find(i => i.number === 1);
  if (!register || facts(register).key !== 'practice-index' ||
      labels(register,'state').join() !== 'state:active' ||
      labels(register,'type').join() !== 'type:coordination') return null;
  const rows = [];
  const candidates = open.filter(i => i.number !== 1 &&
    (profiles.has(i.number) || labels(i,'type').includes('type:engagement')));
  for (const i of candidates) {
    const f = facts(i);
    const profile = profiles.get(i.number);
    const state = labels(i,'state').join();
    const hold = reason => rows.push({number:i.number, when:'Hold', action:reason, mode:'Lead check'});
    if (state === 'state:blocked') { hold('Check permission status only'); continue; }
    if (!['state:ready','state:active','state:review'].includes(state) ||
        labels(i,'type').join() !== 'type:engagement' || f.type !== 'engagement' ||
        !f.area || labels(i,'area').join() !== 'area:' + f.area) {
      hold('Reconcile intake, classification or closure'); continue;
    }
    if (!profile || f.key !== profile[0]) {
      hold('Confirm ownership and reviewed profile'); continue;
    }
    if (!fs.existsSync(__dirname + '/../research/studies/' + profile[0] + '.md')) {
      hold('Restore the study or confirm the hold'); continue;
    }
    const signal = field(i.body,'Method signal');
    const evidence = signal && /^(counterexample|friction|replication) ([1-9]\d{0,17})$/.exec(signal);
    if (signal !== '' && !evidence) {
      hold('Reconcile the method signal and evidence reference'); continue;
    }
    const task = field(i.body,'Review task');
    const extra = field(i.body,'Follow-up');
    const match = extra && /^(\d{4}-\d{2}-\d{2}) ([a-z]+)$/.exec(extra);
    const valid = name => Object.hasOwn(tasks,name) && (name !== 'transfer' || i.number === 2);
    if (!f.review || (task !== '' && !valid(task)) ||
        (extra !== '' && (!match || !valid(match[2]) ||
         !facts({body:'### Next review\n'+match[1]}).review))) {
      hold('Repair the date or task before planning'); continue;
    }
    const add = (date, name) => {
      const days = (Date.parse(today) - Date.parse(date)) / 86400000;
      const status = days >= 7 ? 'Escalate' : days >= 0 ? 'Due' : 'Planned';
      rows.push({number:i.number, when:date, task:name, status, mode:profile[1],
        action:status+' · '+tasks[name]});
    };
    add(f.review,task || profile[2]);
    if (evidence) {
      const source = 'https://github.com/'+repo+'/issues/'+i.number+'#issuecomment-'+evidence[2];
      rows.push({number:i.number, when:'Proposal', mode:profile[1],
        action:proposals[evidence[1]]+' · [check evidence]('+source+')'});
    }
    if (match && (match[1] !== f.review || match[2] !== (task || profile[2]))) add(match[1], match[2]);
  }
  return rows.sort((a,b) => a.when.localeCompare(b.when) || a.number - b.number);
}
function render(rows) {
  const lines = [marker,'### Agent work plan','',
    'GitHub Actions maintains this list. A date prompts a decision. It grants no authority.',
    '', '| UTC | Record | Boundary | Next decision |','|---|---|---|---|'];
  for (const row of rows) lines.push('| '+row.when+' | #'+row.number+' | '+row.mode+' | '+row.action+' |');
  lines.push('', 'For overdue work, record the obstacle before rescheduling. For a hold, check authority before observing.',
    'A proposal requires source verification, a bounded assignment and independent review. No model was dispatched.',
    '[Operating rules](https://github.com/'+repo+'/blob/main/docs/maintenance.md) · [Run history](https://github.com/'+repo+'/actions/workflows/maintenance.yml)');
  const note = lines.join('\n');
  if (note.length > 60000) throw Error('Plan too large. Inspect the queue.');
  return note;
}
function reconcile(rows, prior, write) {
  if (!rows) return 'register paused';
  const own = prior.filter(c => c.user?.login === 'github-actions[bot]' && c.body?.startsWith(marker+'\n'));
  if (own.length > 1) throw Error('Duplicate bot plans. Reconcile manually.');
  const body = render(rows);
  if (own[0]?.body === body) return 'unchanged';
  write(own[0]?.id, body);
  return own.length ? 'updated' : 'created';
}
function permitted(env) {
  return env.GITHUB_REPOSITORY === repo && env.GITHUB_REF === 'refs/heads/main' &&
    env.GITHUB_RUN_ATTEMPT === '1' &&
    ['schedule','workflow_dispatch','issues','push'].includes(env.GITHUB_EVENT_NAME);
}
function main() {
  const apply = process.argv[2] === '--apply';
  if (apply && !permitted(process.env)) throw Error('Unsupported maintenance invocation');
  const api = (...args) => JSON.parse(execFileSync('gh',['api',...args],
    {encoding:'utf8',maxBuffer:32*1024*1024}));
  const list = path => api('--paginate','--slurp','repos/'+repo+'/'+path).flat();
  const issues = list('issues?state=open&per_page=100');
  const today = new Date().toISOString().slice(0,10);
  const rows = plan(issues,today);
  const comparison = audit(issues,rows,today);
  let result = 'preview';
  if (apply) {
    const prior = rows ? list('issues/1/comments?per_page=100') : [];
    result = reconcile(rows,prior,(id,body) => {
      const target = id ? 'issues/comments/'+id : 'issues/1/comments';
      const saved = api('repos/'+repo+'/'+target,'--method',id ? 'PATCH' : 'POST','-f','body='+body);
      if (saved.body !== body) throw Error('Reconcile saved plan before any retry');
    });
  }
  const report = 'Maintenance · '+result+'\n\n'+(rows ? render(rows) : 'No active register')+'\n\n'+
    comparison;
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,report);
  // Keep the same public summary available for verification via gh run view.
  process.stdout.write(report);
}
if (require.main === module) main();
module.exports = {plan,render,reconcile,permitted};
