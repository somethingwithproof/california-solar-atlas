// SPDX-FileCopyrightText: 2026 Thomas Vincent <thomasvincent@gmail.com>
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import test from 'node:test';
import { sumTolerance, weightedTolerance } from '../scripts/rounding.mjs';

const round = (value) => Number(value.toFixed(3));
const sum = (values) => values.reduce((total, value) => total + value, 0);

test('five sectors can miss their rounded total by two kilowatts and still reconcile', () => {
  const sectors = [100.00049, 20.00049, 3.00049, 0.40049, 0.05049];
  const gap = Math.abs(sum(sectors.map(round)) - round(sum(sectors)));
  assert.ok(gap > 0.0019);
  assert.ok(gap <= sumTolerance(5));
});

test('half-kilowatt sectors reconcile when each rounds up and the total rounds down', () => {
  // Like build-data.mjs, add kilowatts first and convert the total once.
  for (const [kilowatts, expected] of [[[0.5, 0.5, 3.5], 0.002], [[0.5, 28.5, 39.5, 39.5, 14.5], 0.003]]) {
    const gap = Math.abs(sum(kilowatts.map((value) => round(value / 1000))) - round(sum(kilowatts) / 1000));
    assert.equal(round(gap), expected);
    assert.ok(gap <= sumTolerance(kilowatts.length));
  }
});

test('a single part gets no allowance', () => {
  assert.ok(0.001 > sumTolerance(1));
});

test('a gap beyond the worst rounding case is drift', () => {
  assert.ok(0.004 > sumTolerance(5));
  assert.ok(0.01 > sumTolerance(5));
});

test('rounding error in a degraded sum stays within the weighted bound', () => {
  const weights = Array.from({ length: 20 }, (_, index) => 0.995 ** index);
  const added = weights.map(() => 1.00049);
  const degraded = (values) => sum(values.map((value, index) => value * weights[index]));
  const gap = Math.abs(degraded(added.map(round)) - round(degraded(added)));
  assert.ok(gap > 0.005, 'the old fixed limit rejected this');
  assert.ok(gap <= weightedTolerance(weights));
});

test('a city without projects gets no allowance beyond its own rounded total', () => {
  assert.ok(weightedTolerance([]) < 0.00051);
});
