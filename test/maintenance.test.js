'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {plan,render,reconcile,permitted} = require('../scripts/maintenance');

const today = '2026-12-31';
function item(number, key, extra='', state='active') {
  const type = number === 1 ? 'coordination' : 'engagement';
  return {number, state:'open',
    labels:['type:'+type,'state:'+state,'area:research'].map(name => ({name})),
    body:'### Work type\n'+type+'\n### Primary area\nresearch\n### Work key\n'+key+
      '\n### Next review\n2026-12-31\n'+extra};
}
const register = item(1,'practice-index');
const study = extra => item(26,'agent-led-maintenance',extra);
const view = (...issues) => plan([register,...issues],today);

test('plans a second obligation without rewriting or silently advancing a missed date', () => {
  const i = study('### Review task\nverify\n### Follow-up\n2027-01-15 improve');
  const before = structuredClone(i);
  const [due,next] = view(i);
  assert.match(due.action,/Due .*Reproduce/);
  assert.match(next.action,/Planned .*reversible/);
  assert.match(plan([register,i],'2027-01-07')[0].action,/Escalate/);
  assert.deepEqual(i,before);
  assert.equal(view(study('### Follow-up\n2026-12-31 assess')).length,1);
});

test('proposals are suggestions with local evidence, isolated from client control', () => {
  const i = item(21,'hnp-sprint-practice','### Method signal\ncounterexample 123');
  assert.match(render(view(i)), /Local team decides .*discriminating check.*issues\/21#issuecomment-123/);
  assert.match(render(view(item(24,'neocloud-economics'))), /Public evidence only/);
  assert.match(render(view(item(2,'genaissance-first-engagement'))), /Owner initiates transfer/);
  for (const signal of ['friction','replication'])
    assert.equal(view(study('### Method signal\n'+signal+' 123'))[1].when,'Proposal');
});

test('missing, conflicting or untrusted inputs never become commands or authority', () => {
  const bad = ['### Next review\n2027-02-29','### Follow-up\n2027-02-29 verify',
    '### Method signal\n@claude hidden','### Review task\n__proto__','### Review task\ntransfer',
    '### Review task\nverify\n### Review task\nscreen'];
  for (const field of bad) {
    const [row] = view(study(field));
    assert.equal(row.when,'Hold');
    assert.doesNotMatch(render([row]), /@claude|hidden|__proto__/);
  }
  assert.equal(view(item(88,'unknown'))[0].when,'Hold');
  assert.equal(view(item(26,'wrong-key'))[0].when,'Hold');
  const ambiguous = study();
  ambiguous.labels.push({name:'state:review'});
  assert.equal(view(ambiguous)[0].when,'Hold');
  // An off-form duplicate must never silence the real engagement's deadline.
  assert.deepEqual(view(study(),item(87,'agent-led-maintenance')).map(x=>x.when),[today,'Hold']);
  assert.deepEqual(view({...study(),state:'closed'}, {...study(),pull_request:{}}),[]);
  assert.match(view(item(26,'agent-led-maintenance','','blocked'))[0].action,/permission/);
  assert.equal(plan([],today),null);
  assert.equal(plan([item(1,'practice-index','','blocked'),study()],today),null);
});

test('one bot plan, unchanged second pass, scoped update and duplicate stop', () => {
  const rows = view(study());
  const own = {id:10,user:{login:'github-actions[bot]'},body:render(rows)};
  const fake = {...own,user:{login:'other'}};
  const writes = [];
  const write = (id,body) => writes.push([id,body]);
  assert.equal(reconcile(null,[own],write),'register paused');
  assert.equal(reconcile(rows,[fake],write),'created');
  assert.equal(reconcile(rows,[fake,own],write),'unchanged');
  assert.equal(reconcile([], [own],write),'updated');
  assert.deepEqual(writes,[[undefined,own.body],[10,render([])]]);
  assert.throws(()=>reconcile(rows,[own,own],write),/Duplicate/);
});

test('only default branch maintenance with minimal permissions and no model secret', () => {
  const env = {GITHUB_REPOSITORY:'afewell-hh/genaissance', GITHUB_REF:'refs/heads/main',
    GITHUB_RUN_ATTEMPT:'1', GITHUB_EVENT_NAME:'schedule'};
  for (const event of ['schedule','workflow_dispatch','issues','push'])
    assert.ok(permitted({...env,GITHUB_EVENT_NAME:event}));
  for (const invalid of [{GITHUB_REF:'refs/heads/other'}, {GITHUB_REPOSITORY:'other/repo'},
           {GITHUB_RUN_ATTEMPT:'2'}, {GITHUB_EVENT_NAME:'issue_comment'}, {GITHUB_EVENT_NAME:'pull_request'}])
    assert.equal(permitted({...env,...invalid}),false);
  const workflow=fs.readFileSync('.github/workflows/maintenance.yml','utf8');
  assert.match(workflow,/issues: write/);
  assert.match(workflow,/persist-credentials: false/);
  assert.match(workflow,/cancel-in-progress: false/);
  assert.doesNotMatch(workflow,/contents: write|secrets\.|write-all|id-token: write|pull_request_target/);
});

test('HOSS has a separate local owner, cannot inherit another study or change the opening cohort', () => {
  const key = 'hoss-appliance-delivery';
  const hoss = item(32,key);
  const [row] = view(hoss);
  assert.equal(row.mode,'HOSS lead decides');
  assert.equal(row.task,'verify');
  assert.match(row.action,/^Due/);
  assert.equal(view(item(32,'hnp-sprint-practice'))[0].when,'Hold');
  assert.equal(view(item(33,key))[0].when,'Hold');
  assert.match(view(item(32,key,'','blocked'))[0].action,/permission/);
  const {audit} = require('../scripts/obligation-audit');
  const issues = [register,study('')];
  const snap = entries => audit(entries,plan(entries,today),today);
  assert.equal(snap([...issues,hoss]),snap(issues));
});

test('Northstar screens fictional previews only under its own issue and key', () => {
  const key = 'northstar-teaching';
  const candidate = item(45,key);
  candidate.body = candidate.body.replace(today,'2027-01-06');
  const [row] = view(candidate);
  assert.equal(row.mode,'Fictional previews only');
  assert.equal(row.task,'screen');
  assert.equal(row.when,'2027-01-06');
  assert.equal(row.status,'Planned');
  assert.equal(view(item(45,'wrong-key'))[0].when,'Hold');
  assert.equal(view(item(46,key))[0].when,'Hold');
  assert.match(view(item(45,key,'','blocked'))[0].action,/permission/);
});
