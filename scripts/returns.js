'use strict';
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');

// Only public threads approved for Northstar. No owner or route comes from a comment.
const threads = [
  ['neocloud-tycoon',11,'Tycoon lead','Verify eligibility separately from previews'],
  ['neocloud-tycoon',13,'CEO lead','Keep practice separate from account history'],
  ['neocloud-tycoon',14,'Tycoon lead','Check the sprint decision'],
  ['neocloud-tycoon',15,'Tycoon lead','Verify historical facts and one receipt'],
  ['neocloud-tycoon-learning',9,'Studio lead','Verify the ordered path'],
  ['neocloud-tycoon-learning',11,'Studio lead','Check isolation evidence'],
  ['neocloud-tycoon-learning',13,'Studio lead','Check the sprint decision'],
  ['neocloud-tycoon-learning',14,'Studio lead','Check the moved host and current denial'],
  ['genaissance',53,'Coordinator','Check team dispositions and holds'],
  ['neocloud-tycoon',9,'Tycoon lead','Reconcile the campaign branch'],
  ['neocloud-tycoon-learning',2,'Studio lead','Check the rehearsal separately from study attempts'],
  ['neocloud-tycoon-learning',8,'Studio lead','Review the four-minute handover'],
  ['hh-netbox-plugin',828,'HNP proof custodian','Verify original archive before generation'],
  ['hh-netbox-plugin',829,'HNP lead','Verify the parent types and the regression run'],
  ['hh-learn',561,'Learn lead','Keep listing unpublished'],
  ['hh-learn',566,'Learn lead','Keep live runs opt-in'],
  ['genaissance',47,'Research fellow','No formal attempts'],
  ['genaissance',48,'Coordinator','Check ambiguous handoffs'],
  ['genaissance',50,'Coordinator','Review missed replies across requests']
].map(([repo,issue,owner,dependency])=>({repo,issue,owner,dependency}));

const isOwner = c=>c.user?.login==='afewell-hh' && c.user.type==='User';
const isBot = c=>c.user?.login==='claude[bot]' && c.user.type==='Bot';
const request = c=>isOwner(c) && /^@claude\s/i.test(c.body);
function inspect(task,comments){
  const list=[...new Map(comments.map(c=>[c.id,c])).values()].sort((a,b)=>a.id-b.id);
  const requests=list.filter(request);
  const last=requests.at(-1);
  if(!last) return {status:'No request'};
  const result=(status,reply,pending=[])=>({status,request:last.id,reply:reply?.id,pending});
  const replies=list.filter(c=>isBot(c) && c.id>requests[0].id);
  const recent=replies.filter(c=>c.id>last.id);
  const candidate=recent.length===1?recent[0]:undefined;
  const run='https://github.com/afewell-hh/'+task.repo+'/actions/runs/';
  const finished=c=>c.body.startsWith('**Claude finished ') && c.body.includes(run);
  // Only a lead's exact receipt links two comments. Arrival order cannot do so.
  const reviewed=new Map();
  for(const c of list.filter(isOwner)){
    const match=/^Reviewed request (\d+) reply (\d+)\r?\n([\s\S]+)$/.exec(c.body);
    if(!match || !match[3].trim()) continue;
    const req=requests.find(r=>String(r.id)===match[1]);
    const reply=replies.find(r=>String(r.id)===match[2]);
    if(!req || !reply || !finished(reply) || req.updated_at!==req.created_at ||
       req.id>=reply.id || reply.id>=c.id ||
       !(Date.parse(c.created_at)>Date.parse(reply.updated_at))) continue;
    if(!reviewed.has(reply.id)) reviewed.set(reply.id,new Set());
    reviewed.get(reply.id).add(req.id);
  }
  const pending=replies.filter(c=>reviewed.get(c.id)?.size!==1).map(c=>c.id);
  const acknowledged=recent.some(c=>reviewed.get(c.id)?.has(last.id));
  if(last.updated_at!==last.created_at || pending.some(id=>id<last.id))
    return result('Inspect thread',candidate,pending);
  if(!recent.length)return result('Requested');
  if(!pending.length && acknowledged)return result('Acknowledged',candidate);
  if(!candidate || reviewed.has(candidate.id))return result('Inspect thread',undefined,pending);
  if(candidate.body.startsWith('Claude Code is working'))return result('In progress',candidate);
  const previous=requests.at(-2);
  const overlap=previous && !replies.some(c=>c.id<last.id && c.id>previous.id);
  if(!finished(candidate)||overlap)return result('Inspect thread',candidate);
  return result('Check reply',candidate);
}

function read({repo,issue}){
  const pages=execFileSync('gh',['api','--paginate','--slurp',
    'repos/afewell-hh/'+repo+'/issues/'+issue+'/comments?per_page=100'],
    {encoding:'utf8',timeout:9000,maxBuffer:8*1024*1024,stdio:['ignore','pipe','pipe']});
  return JSON.parse(pages).flat();
}
function render(tasks,fetchComments){
  const rows=['## Northstar specialist follow-up','',
    'Latest owner request and outstanding bot comments per thread. Links alone cannot establish which request a reply answers. Acknowledgment records lead inspection only. Approval, completion and research eligibility require separate evidence.','',
    '| Thread | Status | Evidence | Next owner | Check |',
    '| --- | --- | --- | --- | --- |'];
  for(const task of tasks){
    let data;
    try { data=inspect(task,fetchComments(task)); }
    catch { data={status:'Unavailable'}; }
    const url='https://github.com/afewell-hh/'+task.repo+'/issues/'+task.issue;
    const link=(label,id)=>id?'['+label+']('+url+'#issuecomment-'+id+')':'';
    const evidence=[link('request',data.request),link('reply',data.reply),
      ...(data.pending||[]).filter(id=>id!==data.reply).map(id=>link('inspect '+id,id))].filter(Boolean).join(' · ');
    rows.push('| ['+task.repo+' #'+task.issue+']('+url+') | '+data.status+' | '+(evidence||'—')+
      ' | '+task.owner+' | '+task.dependency+' |');
  }
  return rows.join('\n')+'\n';
}
function cached(fetch){
  const cache=new Map();
  return task=>{
    const key=task.repo+'/'+task.issue;
    if(!cache.has(key)){
      try{cache.set(key,fetch(task));}
      catch{cache.set(key,null);}
    }
    const data=cache.get(key);
    if(!data)throw Error('Unavailable');
    return data;
  };
}
if(require.main===module){
  const {plans,report}=require('./sprints');
  const comments=cached(read);
  const text=report(plans,comments)+'\n'+render(threads,comments);
  if(process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,text);
  else process.stdout.write(text);
  if(text.includes('| Unavailable |')) process.exitCode=1;
}
module.exports={threads,inspect,render,cached};
