'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {snapshot, collect} = require('../scripts/audience');

function example(metric) {
  const rows = [1,2].map(day => ({
    timestamp: '2026-12-0'+day+'T00:00:00Z', count:3, uniques:2
  }));
  return {count:6, uniques:2, [metric]:rows};
}
test('repository traffic uses period uniques and cannot supply human outcomes', () => {
  const data = example('views');
  data.author = 'untrusted';
  data.views[0].referrer = 'untrusted';
  const report = snapshot('views',data);
  assert.deepEqual(report,{metric:'views',from:'2026-12-01',through:'2026-12-02',
    days:2,count:6,uniques:2});
  assert.throws(()=>snapshot('human',data));
  assert.throws(()=>snapshot('clones',data));
});
test('missing, duplicate or inconsistent observations are not zeros', () => {
  for (const mutate of [
    d=>{ d.views=[]; }, d=>{ d.views[0].timestamp=d.views[1].timestamp; },
    d=>{ d.views[0].timestamp='2026-11-30T00:00:00Z'; },
    d=>{ d.views[0].timestamp='2026-11-31T00:00:00Z'; },
    d=>{ d.count++; }, d=>{ d.uniques=5; }, d=>{ d.uniques=1; },
    d=>{ d.views[0].count='3'; }, d=>{ d.views[0].uniques=-1; },
    d=>{ d.views[1].uniques=4; }
  ]) {
    const data=example('views');
    mutate(data);
    assert.throws(()=>snapshot('views',data));
  }
});
test('an observed zero stays zero, and a failed source does not hide the other', () => {
  const data=example('clones');
  for(const row of [data,...data.clones]) row.count=row.uniques=0;
  const output=collect(metric=>{
    if (metric==='views') throw Error('private failure detail');
    return data;
  });
  assert.deepEqual(output.views,{status:'unknown'});
  assert.equal(output.clones.count,0);
  assert.equal(output.siteVisits,null);
  assert.equal(output.confirmedHumanOutcomes,null);
  assert.doesNotMatch(JSON.stringify(output),/private failure/);
});

test('short or mismatched windows are visible without treating one as the other', () => {
  const short = collect(example);
  assert.equal(short.sameDates, true);
  assert.equal(short.bothFourteenDays, false);
  const shifted = collect(metric=>{
    const data = example(metric);
    if (metric==='clones') {
      data.clones[0].timestamp='2026-12-02T00:00:00Z';
      data.clones[1].timestamp='2026-12-03T00:00:00Z';
    }
    return data;
  });
  assert.equal(shifted.sameDates, false);
  const absent = collect(()=>null);
  assert.equal(absent.sameDates, null);
  assert.equal(absent.bothFourteenDays, null);
});
