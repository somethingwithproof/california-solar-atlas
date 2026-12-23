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

test('a three-kilowatt sector gap is drift, not rounding', () => {
  assert.ok(0.003 > sumTolerance(5));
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
