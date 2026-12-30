'use strict';
const {execFileSync}=require('node:child_process');

// Reviewed public scope only. No route, authority or action comes from issue text.
const plans=[
  {repo:'genaissance',issue:53,prs:[],owner:'Coordinator'},
  {repo:'neocloud-tycoon',issue:14,prs:[3,10,12,16],owner:'Tycoon lead'},
  {repo:'neocloud-tycoon-learning',issue:13,prs:[7,10,12,15],owner:'Studio lead'},
  {repo:'hh-learn',issue:561,prs:[],owner:'Learn lead'},
  {repo:'hh-netbox-plugin',issue:828,prs:[830],owner:'Teaching coordinator'}
];

function check(plan,items,readPR,today){
  const comments=[...items].sort((a,b)=>b.id-a.id);
  const note=comments.find(c=>c.user?.login==='afewell-hh' && c.user.type==='User' &&
    c.body.trimStart().startsWith('### Sprint checkpoint'));
  if(!note)return {status:'Missing'};
  const lines=note.body.split(/\r?\n/).map(s=>s.trimStart());
  const invalid={status:'Inspect record',id:note.id};
  const dates=lines.filter(s=>s.startsWith('Review UTC '));
  const date=dates[0]?.match(/^Review UTC (\d{4}-\d{2}-\d{2})$/)?.[1];
  if(dates.length!==1 || !date || !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0,10)!==date)return invalid;
  invalid.date=date;
  if(lines[0]!=='### Sprint checkpoint' || note.created_at!==note.updated_at)return invalid;
  for(const key of ['Outcome','Decision','Evidence','Next','Hold']){
    const values=lines.filter(line=>line.startsWith(key+' '));
    if(values.length!==1 || !values[0].slice(key.length).trim())return invalid;
  }
  const pins=lines.filter(s=>s.startsWith('PR '));
  if(pins.length!==plan.prs.length)return invalid;
  const result=status=>({status,date,id:note.id});
  for(const n of plan.prs){
    const matches=pins.filter(s=>s.startsWith('PR '+n+' '));
    if(matches.length!==1 || !/^PR \d+ [0-9a-f]{40} (open|closed)$/.test(matches[0]))return invalid;
    let pr;
    try{ pr=readPR(plan,n); if(!pr?.head?.sha || !pr.state)return result('Unavailable'); }
    catch{ return result('Unavailable'); }
    if(matches[0]!=='PR '+n+' '+pr.head.sha+' '+pr.state)return result('PR changed');
  }
  if(comments.some(c=>c.id!==note.id && (c.id>note.id || Date.parse(c.updated_at)>=Date.parse(note.created_at))))
    return result('Inspect activity');
  return result('Recorded');
}

function readPull(plan,n){
  return JSON.parse(execFileSync('gh',['api','repos/afewell-hh/'+plan.repo+'/pulls/'+n,
    '--jq','{head:{sha:.head.sha},state}'],{encoding:'utf8',timeout:9000,stdio:['ignore','pipe','pipe']}));
}

function report(roster,readComments,readPR=readPull,today=new Date().toISOString().slice(0,10)){
  const rows=['## Sprint checkpoints · '+today+' UTC','',
    'Recorded means the fields are present. Inspect the decision, review evidence and deployment separately. The date still applies when changes are flagged.','',
    '| Plan | Next owner | Review UTC | Check |','|---|---|---|---|'];
  for(const plan of roster){
    let data;
    try{ data=check(plan,readComments(plan),readPR,today); }
    catch{ data={status:'Unavailable'}; }
    const issue='https://github.com/afewell-hh/'+plan.repo+'/issues/'+plan.issue;
    const link=data.id?issue+'#issuecomment-'+data.id:issue;
    const due=data.date && data.date<=today ? (data.date<today?' · Overdue':' · Due') : '';
    rows.push('| ['+plan.repo+' #'+plan.issue+']('+link+') | '+plan.owner+' | '+
      (data.date||'—')+due+' | '+data.status+' |');
  }
  return rows.join('\n')+'\n';
}
module.exports={plans,check,report};
