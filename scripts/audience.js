'use strict';
// Local, read-only aggregate check for #35. Never post traffic data.
const {execFileSync} = require('node:child_process');
const metrics = ['views', 'clones'];
function check(ok) {
  if (!ok) throw new Error('Unusable traffic window');
}
function validTotals(row) {
  return Number.isSafeInteger(row?.count) && Number.isSafeInteger(row.uniques)
    && row.uniques >= 0 && row.uniques <= row.count;
}
function snapshot(metric, data) {
  check(metrics.includes(metric) && validTotals(data));
  const rows = data[metric];
  check(Array.isArray(rows) && rows.length > 0);
  let previous;
  let count = 0, dailySum = 0;
  for (const row of rows) {
    check(validTotals(row) && row.uniques <= data.uniques);
    const stamp = row.timestamp;
    check(typeof stamp === 'string' && /^\d{4}-\d{2}-\d{2}T00:00:00Z$/.test(stamp));
    const date = Date.parse(stamp);
    check(Number.isFinite(date) && new Date(date).toISOString() === stamp.replace('Z','.000Z'));
    check(previous === undefined || date - previous === 86400000);
    previous = date;
    count += row.count;
    dailySum += row.uniques;
  }
  check(count === data.count && data.uniques <= dailySum);
  return {metric, from:rows[0].timestamp.slice(0,10),
    through:rows.at(-1).timestamp.slice(0,10), days:rows.length,
    count, uniques:data.uniques};
}
function collect(read) {
  const output = {source:'GitHub repository traffic (may include automation)',
    siteVisits:null, confirmedHumanOutcomes:null};
  for (const metric of metrics) {
    try { output[metric] = snapshot(metric,read(metric)); }
    catch { output[metric] = {status:'unknown'}; }
  }
  const {views, clones} = output;
  const missing = views.status === 'unknown' || clones.status === 'unknown';
  output.sameDates = missing ? null :
    views.from === clones.from && views.through === clones.through;
  output.bothFourteenDays = missing ? null : views.days === 14 && clones.days === 14;
  return output;
}
if (require.main === module) {
  const report = collect(metric => JSON.parse(execFileSync('gh',
    ['api','--hostname','github.com','repos/afewell-hh/genaissance/traffic/'+metric],
    {encoding:'utf8',stdio:['ignore','pipe','ignore'],timeout:30000})));
  console.log(JSON.stringify(report,null,2));
  if (metrics.some(k=>report[k].status==='unknown')) process.exitCode = 1;
}
module.exports = {snapshot,collect};
