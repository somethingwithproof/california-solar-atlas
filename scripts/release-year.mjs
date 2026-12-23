// SPDX-FileCopyrightText: 2026 Thomas Vincent <thomasvincent@gmail.com>
// SPDX-License-Identifier: MIT

// The year of a release date such as "October 31, 2026".
export function releaseYear(dataThrough) {
  const year = /\b20\d{2}$/.exec(dataThrough);
  if (!year) throw new Error(`Release date has no year: ${dataThrough}`);
  return Number(year[0]);
}
