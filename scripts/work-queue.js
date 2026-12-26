'use strict';
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const labels = require('../docs/agents/labels.json');

function field(body, name) {
  const parts = (body || '').split(/^### +/m).slice(1)
    .map(s => s.split(/\r?\n/)).filter(([key]) => key.trim() === name);
  return parts.length === 1 ? parts[0].slice(1).join('\n').trim() : '';
}
function reviewDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(value);
  return Number.isFinite(+date) && date.toISOString().slice(0,10) === value ? value : null;
}
function facts(issue) {
  const get = name => field(issue.body, name);
  const type = get('Work type'), area = get('Primary area'), key = get('Work key');
  const assets = get('Shared assets').split(',').map(s => s.trim())
    .filter(s => /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,159}$/.test(s) && s !== 'unknown');
  return {
    type: labels.type.includes(type) ? type : null,
    area: labels.area.includes(area) ? area : null,
    key: /^[a-z0-9][a-z0-9-]{2,79}$/.test(key) && key !== 'unknown' ? key : null,
    review: reviewDate(get('Next review')),
    assets: [...new Set(assets)]
  };
}
function facet(issue, name) {
  return issue.labels.map(l => l.name).filter(n => n.startsWith(name + ':'))
    .map(n => n.slice(name.length + 1));
}
// Add only missing facets. An issue body cannot grant a state above intake.
function intake(issue) {
  const f = facts(issue);
  const suggested = {type:f.type, area:f.area, state:'intake'};
  return Object.entries(suggested).filter(([k,v]) => v && !facet(issue,k).length)
    .map(([k,v]) => k + ':' + v);
}
// Only look up validated work keys among checked-in study filenames.
const studyFiles = new Set(fs.readdirSync(__dirname + '/../research/studies', {withFileTypes:true})
  .filter(entry => entry.isFile()).map(entry => entry.name));
function studyStatus(issue, f) {
  if (!facet(issue,'type').includes('engagement') ||
      !facet(issue,'state').some(s => ['ready','active','review','blocked'].includes(s))) return null;
  return f.key && studyFiles.has(f.key + '.md') ? 'linked' : 'missing';
}
function summary(issues, repo, today = new Date().toISOString().slice(0,10)) {
  const out = ['# Genaissance review · '+today, '',
    'Lead: inspect due engagements, weigh original evidence and record keep, revise, retire or unknown. Check the register for priority. A date is a reminder only.', ''];
  out.push('| Issue | Type | Area | State | Work key | Review | Check |','|---|---|---|---|---|---|---|');
  const records = issues.map(i => ({i, ...facts(i)}));
  for (const r of records) {
    const flags = [];
    const values = Object.keys(labels).map(k => {
      const found = facet(r.i,k);
      if (found.length !== 1 || !labels[k].includes(found[0])) {
        flags.push('triage '+k);
        return '—';
      }
      if (r[k] && r[k] !== found[0]) flags.push('check '+k);
      return found[0];
    });
    if (!r.review && (values[0] === 'engagement' || r.type === 'engagement')) flags.push('set review date');
    const study = studyStatus(r.i, r);
    if (study === 'missing') flags.push('check study record');
    if (study === 'linked') flags.push('[study](https://github.com/'+repo+'/blob/main/research/studies/'+r.key+'.md)');
    if (r.review && r.review <= today) flags.push('review due');
    if (values[2] === 'done') flags.push('check closure');
    if (!r.key) flags.push('confirm key');
    for (const other of records) {
      if (other.i.number === r.i.number) continue;
      if (r.key && r.key === other.key) flags.push('same topic #'+other.i.number);
      if (r.assets.some(a => other.assets.includes(a))) flags.push('shared asset #'+other.i.number);
    }
    const n = Number(r.i.number);
    out.push('| [#'+n+'](https://github.com/'+repo+'/issues/'+n+') | '+values.join(' | ')+
      ' | '+(r.key || '—')+' | '+(r.review || '—')+' | '+flags.join(', ')+' |');
  }
  out.push('', '[Inspect open PRs and their files](https://github.com/'+repo+'/pulls) before granting writes. Check closed history and off-form work manually.');
  return out.join('\n')+'\n';
}
function reminder(issues, today) {
  const due = issues.filter(i => {
    const f = facts(i);
    if (studyStatus(i,f) === 'missing') return true;
    return f.review ? f.review <= today : f.type === 'engagement' || facet(i,'type').includes('engagement');
  });
  if (!due.length) return '';
  return '**Review due · ' + today + '**\n\n' + due.map(i => '#' + Number(i.number)).join(', ') +
    '\n\nFellow, check study coverage and permission first. For due work record evidence or a gap, then confirm the next date. No model requested.';
}
function main() {
  const repo = process.env.GITHUB_REPOSITORY;

  const api = (...args) => JSON.parse(execFileSync('gh',['api', ...args],{encoding:'utf8',maxBuffer:32*1024*1024}));
  const path = 'repos/'+repo+'/issues';
  if (process.argv[2] === 'intake') {
    const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
    if (process.env.GITHUB_EVENT_NAME !== 'issues' || event.action !== 'opened' || event.issue.pull_request)
      throw Error('Expected a new issue');
    const item = path+'/'+Number(event.issue.number);
    const issue = api(item);
    const add = issue.state === 'open' ? intake(issue) : [];
    if (add.length) api(item+'/labels','--method','POST',...add.flatMap(l=>['-f','labels[]='+l]));
    return;
  }
  const issues = api('--paginate','--slurp',path+'?state=open&per_page=100').flat().filter(i=>!i.pull_request);
  const today = new Date().toISOString().slice(0,10);
  if (process.argv[2] === 'remind') {
    if (repo !== 'afewell-hh/genaissance' || process.env.GITHUB_EVENT_NAME !== 'schedule')
      throw Error('Only the scheduled register review may post');
    const note = reminder(issues,today);
    if (!note || !issues.some(i => i.number === 1 && facts(i).key === 'practice-index')) return;
    const comments = path+'/1/comments';
    const prior = api('--paginate','--slurp',comments+'?per_page=100').flat();
    if (!prior.some(c => c.user.login === 'github-actions[bot]' && c.body.startsWith(note.split('\n')[0])))
      api(comments,'--method','POST','-f','body='+note);
    return;
  }
  const report = summary(issues, repo, today);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,report);
  else process.stdout.write(report);
}
if (require.main === module) main();
module.exports = {facts, intake, summary, reminder};
