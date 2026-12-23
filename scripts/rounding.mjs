// SPDX-FileCopyrightText: 2026 Thomas Vincent <thomasvincent@gmail.com>
// SPDX-License-Identifier: MIT

// Published megawatt figures are rounded to three decimals, so each one can sit
// half a kilowatt from its source value. A total rebuilt from rounded parts can
// differ from the rounded total by the sum of those errors, scaled by the weight
// applied to each part. Anything beyond that bound is real drift.
const HALF_UNIT_MW = 0.0005;
const FLOAT_NOISE = 1e-9;

export function roundingTolerance(weights) {
  const parts = weights.reduce((sum, weight) => sum + Math.abs(weight), 0);
  return (parts + 1) * HALF_UNIT_MW + FLOAT_NOISE;
}
