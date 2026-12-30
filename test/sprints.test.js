'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {check,report}=require('../scripts/sprints');
const plan={repo:'neocloud-tycoon',issue:14,prs:[12],owner:'Tycoon'};
const sha='a'.repeat(40);
const pin='PR 12 '+sha+' open';
const now='2026-12-30T10:00:00Z';
function comment(body,id=7){
  return {user:{login:'afewell-hh',type:'User'},id,body,created_at:now,updated_at:now};
}
const record=comment(['### Sprint checkpoint','Review UTC 2026-12-31','Outcome one','Decision hold',
  'Evidence https://github.com/afewell-hh/neocloud-tycoon/issues/14','Next lead checks','Hold no rollout',pin].join('\n'));
const current=()=>({head:{sha},state:'open'});
const run=(items,read=current,today='2026-12-30')=>check(plan,items,read,today).status;
test('a planner response or outsider cannot supply a checkpoint',()=>{
  assert.equal(run([comment('reviewed'),{...record,user:{login:'other',type:'User'}}]),'Missing');
  assert.equal(run([record]),'Recorded');
  assert.match(report([plan],()=>[record],current,'2026-12-31'),/ · Due/);
  assert.match(report([plan],()=>[record],current,'2027-01-01'),/ · Overdue/);
});
test('never fall back to an old record on an edit, omission or ambiguous date',()=>{
  for(const body of [record.body.replace('12-31','02-30'),record.body+'\nReview UTC 2027-01-01',
    record.body.replace('Hold no rollout','Hold  '),record.body.replace(pin,''),record.body+'\n'+pin]){
    assert.equal(run([comment(body,9),record]),'Inspect record');
  }
  assert.equal(run([{...record,updated_at:'2026-12-30T11:00:00Z'}]),'Inspect record');
});
test('review expires on new evidence, a changed head or a closed pull request',()=>{
  assert.equal(run([record,comment('new evidence',8)]),'Inspect activity');
  assert.equal(run([record,{...comment('prior',6),updated_at:'2026-12-30T11:00:00Z'}]),'Inspect activity');
  assert.equal(run([record],()=>({state:'open',head:{sha:'b'.repeat(40)}})),'PR changed');
  assert.equal(run([record],()=>({state:'closed',head:{sha}})),'PR changed');
});
test('only fixed routes, never reflect comments and keep other rows after an outage',()=>{
  const text=report([plan,{...plan,issue:15}],p=>p.issue===14?[record]:[comment('untrusted content')],()=>{
    throw Error('private response');
  },'2026-12-30');
  assert.match(text,/Unavailable/);
  assert.match(text,/Missing/);
  assert.doesNotMatch(text,/private response|untrusted content/);
});
test('ambiguous fields and edits in the same second need inspection',()=>{
  for(const field of ['Review UTC 2026-12-28','Decision approve',pin]){
    assert.equal(run([comment(record.body+'\n  '+field)]),'Inspect record');
  }
  assert.equal(run([{...comment('prior',5),created_at:'2026-12-29T12:00:00Z'},record]),'Inspect activity');
});
test('deadline and link survive changed and unavailable PRs',()=>{
  for(const read of [()=>({head:{sha},state:'closed'}),()=>{throw Error('down');}]){
    const out=report([plan],()=>[record],read,'2027-01-01');
    assert.match(out,/#issuecomment-7/);
    assert.match(out,/2026-12-31 · Overdue/);
    assert.match(out,/PR changed|Unavailable/);
  }
});
test('shared read caches failures and successes once per repo and issue',()=>{
  const {cached}=require('../scripts/returns');
  let calls=0;
  const read=cached(t=>{calls++;if(t.issue===14)throw Error('offline');return [];});
  for(let i=0;i<2;i++){
    assert.throws(()=>read(plan));
    assert.deepEqual(read({...plan,issue:15}),[]);
  }
  assert.equal(calls,2);
});
test('incomplete checkpoint still displays an unambiguous deadline, never an ambiguous one',()=>{
  for(const body of [record.body.replace(pin,''),record.body.replace('Decision hold','')]){
    const text=report([plan],()=>[comment(body)],current,'2027-01-01');
    assert.match(text,/2026-12-31 · Overdue \| Inspect record/);
  }
  const ambiguous=comment(record.body+'\nReview UTC 2027-01-02');
  assert.equal(check(plan,[ambiguous],current,'2027-01-01').date,undefined);
});

test('a change to either new review head invalidates its own checkpoint',()=>{
  const {plans}=require('../scripts/sprints');
  for(const [repo,id] of [['neocloud-tycoon',16],['neocloud-tycoon-learning',15]]){
    const team=plans.find(p=>p.repo===repo);
    assert.ok(team.prs.includes(id));
    const pins=team.prs.map(n=>'PR '+n+' '+sha+' open').join('\n');
    const notes=[comment(record.body.replace(pin,pins))];
    assert.equal(check(team,notes,current).status,'Recorded');
    const changed=(_,n)=>n===id?{head:{sha:'b'.repeat(40)},state:'open'}:current();
    assert.equal(check(team,notes,changed).status,'PR changed');
  }
});
