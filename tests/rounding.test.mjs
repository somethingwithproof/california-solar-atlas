// SPDX-FileCopyrightText: 2026 Thomas Vincent <thomasvincent@gmail.com>
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import test from 'node:test';
import { roundingTolerance } from '../scripts/rounding.mjs';

const round = (value) => Number(value.toFixed(3));

test('five sectors that each round down still reconcile with their rounded total', () => {
  const sectors = [0.00049, 0.00049, 0.00049, 0.00049, 0.00049];
  const gap = Math.abs(sectors.map(round).reduce((a, b) => a + b, 0) - round(sectors.reduce((a, b) => a + b, 0)));
  assert.ok(gap >= 0.002);
  assert.ok(gap <= roundingTolerance([1, 1, 1, 1, 1]));
});

test('a gap larger than rounding can explain is rejected', () => {
  assert.ok(0.0031 > roundingTolerance([1, 1, 1, 1, 1]));
});

test('degraded years contribute less rounding error than undegraded ones', () => {
  assert.ok(roundingTolerance([0.5, 0.5]) < roundingTolerance([1, 1]));
  assert.ok(Math.abs(roundingTolerance([0.5, 0.5]) - 0.001) < 1e-8);
});
