/**
 * Seed timestamps are anchored to the current hour rather than hard-coded, so
 * the boards always read as "2h ago" instead of drifting into "8 months ago"
 * during a demo. Rounding to the hour keeps server and client renders in
 * agreement, which matters because these strings are rendered on both.
 */
const HOUR = 3_600_000;

export const SEED_NOW = Math.floor(Date.now() / HOUR) * HOUR;

export function hoursAgo(hours: number): string {
  return new Date(SEED_NOW - hours * HOUR).toISOString();
}

export function daysAgo(days: number): string {
  return hoursAgo(days * 24);
}
