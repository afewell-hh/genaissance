'use strict';

// Retrospective exhibit for #30. The fixtures are hypothetical USD cash flows.
// Independent backward calculation and source links in cash-timing.md.
const test = require('node:test');
const assert = require('node:assert/strict');

const discount = month => 1.12 ** (-month / 12);
const handoffs = n => (3 - 0.25) * 80 * n - 600;
function requests(n, month) {
  const price = 6.30 * 0.9 ** Math.floor((month - 3) / 12);
  const displaced = 8 * 730 * 0.85 * price;
  const power = 15 * 0.65 * (1 - 0.85) * 1.25 * 730 * 0.1007;
  return n * (2000 * 2 + 500 * 8) / 1e6 - displaced - 7000 - power;
}

// Omission was the original failure. An explicit but wrong month is still possible.
function npv(flow, units, paidAt) {
  if (!Number.isInteger(paidAt) || paidAt < 1 || paidAt > 36)
    throw new RangeError('Specify the startup payment month from 1 to 36');
  let total = -40000 * discount(paidAt);
  for (let t = 6; t <= 36; t++) total += flow(units, t) * discount(t);
  return total;
}

// Only these strictly increasing examples. Compare unrounded values.
function boundary(flow, paidAt) {
  let low = 0, high = 5_000_000;
  assert.ok(npv(flow, low, paidAt) < 0 && npv(flow, high, paidAt) >= 0);
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (npv(flow, mid, paidAt) < 0) low = mid;
    else high = mid;
  }
  const below = npv(flow, high - 1, paidAt);
  const at = npv(flow, high, paidAt);
  assert.ok(below < 0 && at >= 0);
  return {first:high, below, at};
}

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, actual + ' versus ' + expected);
}

test('an omitted payment month cannot silently become month 2', () => {
  assert.throws(() => npv(requests, 4_624_000), RangeError);
  for (const month of [0, 2.5, 37]) assert.throws(() => npv(handoffs, 10, month), RangeError);
});

test('month 2 control: reversing the date error changes value but preserves the first viable volume', () => {
  const source = boundary(handoffs, 2);
  const exchanged = boundary(handoffs, 3);
  assert.equal(source.first, 10);
  assert.equal(exchanged.first, 10);
  close(source.below, -4042.254905);
  close(source.at, 1570.823665);
  close(exchanged.below, -3673.305805);
  close(exchanged.at, 1939.772765);
});

test('month 3 exception: both dates bracket a threshold but give opposite decisions inside the gap', () => {
  const source = boundary(requests, 3);
  const exchanged = boundary(requests, 2);
  assert.equal(source.first, 4_623_586);
  assert.equal(exchanged.first, 4_625_394);
  close(source.below, -0.104875);
  close(source.at, 0.099237);
  close(exchanged.below, -0.019573);
  close(exchanged.at, 0.184539);
  close(npv(requests, 4_624_000, 2), -284.347517);
  close(npv(requests, 4_624_000, 3), 84.601583);
});

test('a single timing difference explains the offset at every sampled volume', () => {
  const offset = 40000 * (discount(2) - discount(3));
  close(offset, 368.949100);
  for (const [flow, volumes] of [[handoffs, [0, 9, 10, 32]], [requests, [0, 4e6, 4_624_000, 6e6]]]) {
    for (const n of volumes) close(npv(flow, n, 3) - npv(flow, n, 2), offset);
  }
});
