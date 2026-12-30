'use strict';
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');

// Only public threads approved for Northstar. No owner or route comes from a comment.
const threads = [
  ['neocloud-tycoon',9,'Tycoon lead','Reconcile the campaign branch'],
  ['neocloud-tycoon-learning',8,'Studio lead','Review the four-minute handover'],
  ['hh-netbox-plugin',828,'HNP proof custodian','Verify original archive before generation'],
  ['hh-learn',561,'Learn lead','Keep listing unpublished'],
  ['hh-learn',566,'Learn lead','Keep live runs opt-in'],
  ['genaissance',47,'Research fellow','No formal attempts'],
  ['genaissance',48,'Coordinator','Check ambiguous handoffs']
].map(([repo,issue,owner,dependency])=>({repo,issue,owner,dependency}));

const isOwner = c=>c.user?.login==='afewell-hh' && c.user.type==='User';
const isBot = c=>c.user?.login==='claude[bot]' && c.user.type==='Bot';
const request = c=>isOwner(c) && /^@claude\s/i.test(c.body);
function inspect(task,comments){
  const list=[...new Map(comments.map(c=>[c.id,c])).values()].sort((a,b)=>a.id-b.id);
  const last=list.filter(request).at(-1);
  if(!last) return {status:'No request'};
  const result=(status,reply)=>({status,request:last.id,reply:reply?.id});
  const replies=list.filter(c=>isBot(c) && c.id>last.id);
  if(last.updated_at!==last.created_at || replies.length>1)return result('Inspect thread');
  if(!replies.length)return result('Requested');
  const candidate=replies[0];
  if(candidate.body.startsWith('Claude Code is working'))return result('In progress',candidate);
  // The public run metadata does not identify the triggering comment. A job link
  // can flag an answer for inspection but cannot prove the pairing.
  const run='https://github.com/afewell-hh/'+task.repo+'/actions/runs/';
  if(!candidate.body.startsWith('**Claude finished ') || !candidate.body.includes(run))
    return result('Inspect thread',candidate);
  const marker='Reviewed request '+last.id+' reply '+candidate.id;
  const seen=list.some(c=>isOwner(c) && c.id>candidate.id &&
    Date.parse(c.created_at)>Date.parse(candidate.updated_at) &&
    c.body.split(/\r?\n/)[0]===marker && c.body.slice(marker.length).trim().length>0);
  return result(seen?'Acknowledged':'Check reply',candidate);
}

function read({repo,issue}){
  const pages=execFileSync('gh',['api','--paginate','--slurp',
    'repos/afewell-hh/'+repo+'/issues/'+issue+'/comments?per_page=100'],
    {encoding:'utf8',timeout:25000,maxBuffer:8*1024*1024,stdio:['ignore','pipe','pipe']});
  return JSON.parse(pages).flat();
}
function render(tasks,fetchComments){
  const rows=['## Northstar specialist follow-up','',
    'Latest owner request per monitored thread. Acknowledgment records lead inspection only. Approval, completion and research eligibility require separate evidence.','',
    '| Thread | Status | Evidence | Next owner | Check |',
    '| --- | --- | --- | --- | --- |'];
  for(const task of tasks){
    let data;
    try { data=inspect(task,fetchComments(task)); }
    catch { data={status:'Unavailable'}; }
    const url='https://github.com/afewell-hh/'+task.repo+'/issues/'+task.issue;
    const link=(label,id)=>id?'['+label+']('+url+'#issuecomment-'+id+')':'';
    const evidence=[link('request',data.request),link('reply',data.reply)].filter(Boolean).join(' · ');
    rows.push('| ['+task.repo+' #'+task.issue+']('+url+') | '+data.status+' | '+(evidence||'—')+
      ' | '+task.owner+' | '+task.dependency+' |');
  }
  return rows.join('\n')+'\n';
}
if(require.main===module){
  const text=render(threads,read);
  if(process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,text);
  else process.stdout.write(text);
  if(text.includes('| Unavailable |')) process.exitCode=1;
}
module.exports={inspect,render};
