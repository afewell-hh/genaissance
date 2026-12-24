// Operator setup only. Preserve unrelated labels and existing descriptions.
const {execFileSync} = require('node:child_process');
const labels = require('../docs/agents/labels.json');
const gh = (...args) => execFileSync('gh', args, {encoding:'utf8'}).trim();
const repo = gh('repo','view','--json','nameWithOwner','--jq','.nameWithOwner');
if (repo !== 'afewell-hh/genaissance') throw Error('Unexpected target');
const existing = new Set(JSON.parse(gh('label','list','--limit','250','--json','name')).map(l=>l.name));
const colors = {type:'DBEAFE', area:'CCFBF1', state:'D8D3FC', blocked:'FECACA', active:'FEDE91', done:'B6F1CE'};
for (const [facet, entries] of Object.entries(labels)) for (const value of entries) {
  const name = facet + ':' + value;
  if (!existing.has(name)) gh('label','create',name,'-R',repo,'--color',colors[value] || colors[facet],
    '--description','Genaissance '+facet+' · '+value);
}
