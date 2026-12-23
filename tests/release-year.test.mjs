// SPDX-FileCopyrightText: 2026 Thomas Vincent <thomasvincent@gmail.com>
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import test from 'node:test';
import { releaseYear } from '../scripts/release-year.mjs';

test('the timeline year follows the release date', () => {
  assert.equal(releaseYear('October 31, 2026'), 2026);
  assert.equal(releaseYear('January 31, 2027'), 2027);
});

test('a release without a date stops the build', () => {
  assert.throws(() => releaseYear('Unknown release'), /no year/);
});
