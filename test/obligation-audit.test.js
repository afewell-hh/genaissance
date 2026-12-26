'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {plan,render} = require('../scripts/maintenance');
const {audit} = require('../scripts/obligation-audit');

function issue(number, key, extra='') {
  const type = number === 1 ? 'coordination' : 'engagement';
  return {number,state:'open',
    labels:['type:'+type,'area:research','state:active'].map(name=>({name})),
    body:'### Work type\n'+type+'\n### Primary area\nresearch\n### Work key\n'+key+
      '\n### Next review\n2026-12-31\n'+extra};
}
const opening = () => [
  issue(1,'practice-index'),
  issue(2,'genaissance-first-engagement'),
  issue(21,'hnp-sprint-practice','### Method signal\ncounterexample 123'),
  issue(24,'neocloud-economics','### Follow-up\n2027-01-26 verify'),
  issue(26,'agent-led-maintenance','### Follow-up\n2026-12-28 assess')
];

function report(issues, today='2026-12-28') {
  return audit(issues,plan(issues,today),today);
}

test('six frozen identities, independent issue reminder and no extra register output', () => {
  const issues = opening();
  const rows = plan(issues,'2026-12-28');
  const before = render(rows);
  const lines = report(issues).split('\n').filter(l=>l.startsWith('| #'));
  assert.deepEqual(lines,[
    '| #26 | 2026-12-28 | assess | Due | 2026-12-31 | No |',
    '| #2 | 2026-12-31 | transfer | Planned | 2026-12-31 | No |',
    '| #21 | 2026-12-31 | verify | Planned | 2026-12-31 | No |',
    '| #24 | 2026-12-31 | screen | Planned | 2026-12-31 | No |',
    '| #26 | 2026-12-31 | assess | Planned | 2026-12-31 | No |',
    '| #24 | 2027-01-26 | verify | Planned | 2026-12-31 | No |'
  ]);
  assert.match(report(issues,'2026-12-31'),/screen \| Due \| 2026-12-31 \| Yes/);
  assert.match(report(issues,'2027-01-04'),/12-28 \| assess \| Escalate/);
  assert.equal(report(issues,'2027-02-14'),'');
  assert.equal(audit(issues,rows,'2026-12-28'),report(issues));
  assert.equal(render(rows),before);
  assert.doesNotMatch(before,/Opening commitments/);
});

test('same day replacement, moved date and collapsed follow-up preserve the original', () => {
  const issues = opening();
  const i = issues.at(-1);
  i.body = i.body.replace('28 assess','28 verify');
  assert.match(report(issues),/12-28 \| assess \| Changed to verify/);
  for (const date of ['29','31']) {
    i.body = opening().at(-1).body.replace('28 assess',date+' assess');
    assert.match(report(issues),/12-28 \| assess \| Absent/);
    assert.match(report(issues),/12-31 \| assess \| Planned/);
  }
  i.body = i.body.replace('31 assess','31 verify');
  assert.match(report(issues),/12-31 \| assess \| Planned/);
});

test('defect and authority holds, closure and paused register never count as due', () => {
  const issues = opening();
  const i = issues.at(-1);
  i.body += '\n### Follow-up\n@claude hidden';
  assert.match(report(issues),/12-28 \| assess \| Held/);
  assert.doesNotMatch(report(issues),/@claude|hidden/);
  assert.match(plan(issues,'2026-12-28').find(r=>r.number===26).action,/Repair the date/);
  i.body = opening().at(-1).body;
  i.labels.find(l=>l.name==='state:active').name = 'state:blocked';
  assert.equal(plan(issues,'2026-12-28').find(r=>r.number===26).action,'Check permission status only');
  assert.match(report(issues),/12-28 \| assess \| Held/);
  i.state = 'closed';
  assert.match(report(issues),/12-28 \| assess \| Absent \| Not open \| No/);
  issues.shift();
  assert.equal(report(issues).split('| Unavailable |').length-1,6);
});

test('a primary task substitution leaves the earlier follow-up intact', () => {
  const issues = opening();
  issues.at(-1).body += '\n### Review task\nverify';
  assert.match(report(issues),/12-28 \| assess \| Due/);
  assert.match(report(issues),/12-31 \| assess \| Changed to verify/);
});

test('a failed comparison leaves the plan readable and exposes no exception text', () => {
  const issues = opening();
  const rows = plan(issues,'2026-12-28');
  const before = render(rows);
  Object.defineProperty(issues[1],'body',{get(){throw Error('hidden');}});
  const result = audit(issues,rows,'2026-12-28');
  assert.match(result,/Comparison unavailable/);
  assert.doesNotMatch(result,/hidden|\| Due/);
  assert.equal(render(rows),before);
});
