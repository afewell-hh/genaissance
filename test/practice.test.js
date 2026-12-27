'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {route} = require('../scripts/agent-role');
const {intake, facts, summary, reminder} = require('../scripts/work-queue');
const roles = require('../docs/agents/roles.json');
const labels = require('../docs/agents/labels.json');

function comment(body) {
  const owner = {login:'owner',type:'User'};
  return {repository:{owner},sender:owner,issue:{state:'open'},action:'created',comment:{user:owner,body}};
}
function issue(n, key='handoff', asset='README.md', date='2026-12-31') {
  return {number:n,labels:[],body:[
    '### Work type','engagement','### Primary area','practice','### Work key',key,
    '### Shared assets',asset,'### Next review',date
  ].join('\r\n')};
}
test('every documented role routes only trusted instructions and disables nested workers and editing', () => {
  const guide=fs.readFileSync('docs/agents/README.md','utf8');
  assert.equal(Object.keys(roles).length,8);
  for (const [role,contract] of Object.entries(roles)) {
    assert.ok(guide.includes('| '+role+' |'));
    const r=route(comment('@claude role:'+role+'\r\nOriginal question here'));
    assert.equal(r.role,role);
    assert.ok(r.args.includes(contract));
    assert.doesNotMatch(r.args,/Original question/);
    for (const tool of ['Task','Agent','Edit','Write','Bash','PowerShell','commit_files','delete_files'])
      assert.ok(r.args.includes(tool));
  }
});
test('no dispatch from edits, PRs, nonowners, bots or closed work', () => {
  const e=comment('@claude role:planner\nFind the next proof');
  for (const delta of [{sender:{type:'Bot',login:'owner'}},{sender:{type:'User',login:'other'}},
    {issue:{state:'closed'}},{issue:{state:'open',pull_request:{}}},{repository:{}},
    {comment:{...e.comment,user:{login:'other'}}}]) assert.equal(route({...e,...delta}),null);
  for (const action of ['opened','assigned','edited','reopened','labeled','closed'])
    assert.equal(route({...e,action}),null);
});
test('passive text, unknown roles, ambiguous requests and empty scopes are ignored', () => {
  for (const body of ['ordinary','@claude hello','Example @claude role:planner\nQuestion',
    '@claude role:builder\nChange all files','@claude role:constructor\nReview',
    '@claude role:planner\n  ','@claude role:planner\nrole:editor','@claude role:planner\n@claude'])
    assert.equal(route(comment(body)),null);
});
test('new work starts in intake and existing labels survive', () => {
  const i=issue(1);
  assert.deepEqual(intake(i),['type:engagement','area:practice','state:intake']);
  i.labels=[{name:'state:blocked'},{name:'area:research'}];
  assert.deepEqual(intake(i),['type:engagement']);
  assert.match(summary([i],'org/repo'),/check area/);
  i.body+='\n### Work type\nimplementation\n### State\nactive';
  assert.deepEqual(intake(i),[]);
  assert.deepEqual(intake({body:'unstructured',labels:[]}),['state:intake']);
});
test('same topics and shared assets are distinct hints and unknown keys do not match', () => {
  const a=issue(1), b=issue(2,'handoff','different'), c=issue(3,'other'), d=issue(4,'unknown','_No response_');
  assert.equal(facts(d).key,null);
  const row=summary([a,b,c,d],'org/repo').split('\n').find(line=>line.includes('[#1]'));
  assert.match(row,/same topic #2/);
  assert.match(row,/shared asset #3/);
  assert.doesNotMatch(row,/shared asset #2|same topic #3|#4/);
});
test('UTC due dates, absent or impossible dates and quiet weeks', () => {
  const a=issue(1), b=issue(2,'other','file','2026-02-30');
  assert.equal(reminder([a],'2026-12-30'),'');
  assert.match(reminder([a],'2026-12-31'),/#1/);
  assert.match(reminder([b],'2026-12-30'),/#2/);
  assert.match(summary([a,b],'org/repo','2026-12-31'),/review due/);
  assert.match(summary([a,b],'org/repo','2026-12-31'),/set review date/);
  b.body=b.body.replace('engagement','finding');
  assert.equal(reminder([b],'2026-12-30'),'');
});
test('form choices match the label vocabulary and setup has no API fallback', () => {
  const form=fs.readFileSync('.github/ISSUE_TEMPLATE/work.yml','utf8');
  assert.doesNotMatch(form,/^ +- engagement$/m);
  for(const value of [...labels.type.filter(t=>t!=='engagement'),...labels.area]) assert.ok(form.includes(' - '+value+'\n'));
  const workflow=fs.readFileSync('.github/workflows/specialist.yml','utf8');
  assert.doesNotMatch(workflow,/ANTHROPIC_API_KEY|pull_request_target|contents: write/);
  assert.match(workflow,/github.run_attempt == 1/);
  assert.match(workflow,/steps.access.outputs.connected == 'true'/);
});

test('the installed Claude workflow leaves ordinary issues to the specialist selector', () => {
  const pr = fs.readFileSync('.github/workflows/claude.yml','utf8');
  const gate = pr.split('    if:')[1].split('    runs-on:')[0].replace(/\s+/g, ' ');
  // issue_comment covers both Issues and PR conversations.
  assert.doesNotMatch(pr, /^  issues:/m);
  assert.match(gate, /github\.event_name == 'issue_comment' && github\.event\.issue\.pull_request &&/);
  assert.match(gate, /github\.actor == github\.repository_owner && github\.run_attempt == 1 &&/);
  assert.match(gate, /!startsWith\(github\.event\.comment\.body \|\| github\.event\.review\.body, '@claude role:'\)/);
  const specialist = fs.readFileSync('.github/workflows/specialist.yml','utf8');
  assert.match(specialist, /!github\.event\.issue\.pull_request &&/);
  assert.equal(route(comment('@claude role:evaluator\nCheck the evidence')).role, 'evaluator');
});

test('public feedback is a passive finding with one required response', () => {
  const form = fs.readFileSync('.github/ISSUE_TEMPLATE/feedback.yml', 'utf8');
  assert.match(form, /issues are public/i);
  assert.equal(form.match(/required: true/g)?.length,1);
  assert.doesNotMatch(form, /@claude|@codex|assignees:|type:engagement/);
  const labels = JSON.parse(form.match(/^labels: (.+)$/m)[1]).map(name=>({name}));
  assert.deepEqual(labels.map(l=>l.name),['type:finding','area:practice','state:intake']);
  const item={labels,body:'### Your feedback\nI spotted an error.\n### Work type\nengagement'};
  assert.deepEqual(intake(item),[]);
  assert.equal(route({action:'opened',issue:item}),null);
});

test('existing owner-selected engagement records still work with or without a public target', () => {
  const before = '### Work type\nengagement\n### Primary area\nresearch\n';
  const after = '### What would a better week look like?\nFewer revisions\n### Work key\nunknown';
  for (const section of ['', '### Repository or project\n_No response_\n',
    '### Repository or project\nhttps://github.com/example/sample\n']) {
    const item = {body: before + section + after, labels: []};
    assert.deepEqual(intake(item), ['type:engagement', 'area:research', 'state:intake']);
    assert.equal(facts(item).key, null);
    assert.deepEqual(facts(item).assets, []);
  }
});

test('accepted engagements link a study or surface a gap without contacting a client', () => {
  const item = issue(21, 'hnp-sprint-practice');
  item.labels = ['type:engagement','state:review','area:delivery'].map(name=>({name}));
  const today = '2026-12-26';
  assert.match(summary([item], 'org/repo', today), /studies\/hnp-sprint-practice\.md/);
  assert.equal(reminder([item],today),'');
  assert.match(reminder([item],'2026-12-31'),/#21/);
  item.body = item.body.replace('hnp-sprint-practice','missing-record');
  assert.match(summary([item], 'org/repo', today), /check study record/);
  assert.match(reminder([item],today),/#21/);
  item.labels[1].name='state:blocked';
  item.body=item.body.replace('missing-record','../private');
  assert.doesNotMatch(summary([item],'org/repo',today),/private/);
  assert.match(summary([item],'org/repo',today),/check study record/);
  item.body=item.body.replace('../private','unknown');
  for (const state of ['ready','active']) {
    item.labels[1].name='state:'+state;
    assert.match(reminder([item],today),/#21/);
  }
  item.labels[1].name='state:intake';
  assert.equal(reminder([item],today),'');
  item.labels[1].name='state:active';
  item.labels[0].name='type:finding';
  item.body=item.body.replace('engagement','finding');
  assert.equal(reminder([item],today),'');
});
