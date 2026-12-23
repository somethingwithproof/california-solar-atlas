// SPDX-FileCopyrightText: 2026 Thomas Vincent <thomasvincent@gmail.com>
// SPDX-License-Identifier: MIT

// Published megawatt figures are rounded to three decimals, so each can sit half
// a kilowatt from its source value. A total rebuilt from rounded parts can differ
// from the rounded total by the sum of those errors, scaled by the weight applied
// to each part. Pass a weight only for parts that can carry an error: a year with
// no projects is exactly zero.
const HALF_UNIT_MW = 0.0005;
const FLOAT_NOISE_MW = 1e-9;

export function weightedTolerance(weights) {
  return (weights.reduce((sum, weight) => sum + weight, 0) + 1) * HALF_UNIT_MW + FLOAT_NOISE_MW;
}

// An unweighted sum of rounded figures differs from a rounded total by a whole
// number of kilowatts, so the bound rounds down to one, ignoring exact ties.
export function sumTolerance(count) {
  return Math.floor(count / 2) / 1000 + FLOAT_NOISE_MW;
}
