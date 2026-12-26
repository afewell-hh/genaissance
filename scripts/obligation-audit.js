'use strict';
const {facts,reminder} = require('./work-queue');

// Opening cohort only. Preserve identity even when an issue is edited or closed.
// See #26, comment 8089478710 and the task mapping at 687ea27.
const opening = [
  [26,'2026-12-28','assess'],
  [2, '2026-12-31','transfer'],
  [21,'2026-12-31','verify'],
  [24,'2026-12-31','screen'],
  [26,'2026-12-31','assess'],
  [24,'2027-01-26','verify']
];

function compare(issues, rows, today) {
  // Stop after the study's final follow-up. Never extend the cohort automatically.
  if (today > '2027-02-13') return '';
  const lines = [
    '### Opening commitments · '+today+' UTC','',
    '[Frozen schedule](https://github.com/afewell-hh/genaissance/issues/26#issuecomment-8089478710) · Compare with the plan above. The weekly column asks whether the original rule would flag the issue today, for any reason. It cannot identify a task.',
    '', '| Issue | Frozen UTC | Task | Plan now | Main review UTC | Weekly flag |',
    '|---|---|---|---|---|---|'
  ];
  for (const [number,date,task] of opening) {
    const issue = issues.find(i=>i.number===number && i.state==='open' && !i.pull_request);
    const current = rows?.filter(r=>r.number===number);
    const match = current?.find(r=>r.when===date && r.task===task);
    let status;
    if (!current) status = 'Unavailable';
    else if (current.some(r=>r.when==='Hold')) status = 'Held';
    else if (match) status = match.status;
    else {
      const other = current.filter(r=>r.when===date && r.task).map(r=>r.task);
      status = other.length ? 'Changed to '+other.join(', ') : 'Absent';
    }
    const review = issue ? facts(issue).review || 'Missing or invalid' : 'Not open';
    const weekly = issue && reminder([issue],today) ? 'Yes' : 'No';
    lines.push('| #'+number+' | '+date+' | '+task+' | '+status+' | '+review+' | '+weekly+' |');
  }
  lines.push('', 'Check changes against dated decisions before scoring. This snapshot cannot establish timely detection or completion.');
  return lines.join('\n')+'\n';
}

// A broken comparison must not obscure the actual plan or mask a write failure.
function audit(issues, rows, today) {
  try {
    return compare(issues,rows,today);
  } catch {
    return '**Comparison unavailable.** Check the frozen schedule manually and record the gap on #26.\n';
  }
}
module.exports = {audit};
