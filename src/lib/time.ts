/**
 * All date/time logic uses KST (Asia/Seoul, UTC+9, no DST).
 * ISO strings with +09:00 suffix are parsed correctly by Date.
 */

export function kstNow(): Date {
  return new Date();
}

export function isoToDate(iso: string): Date {
  return new Date(iso);
}

/**
 * Number of whole days from `fromIso` to `toIso`.
 * Positive if toIso is later.
 */
export function daysBetweenKst(fromIso: string, toIso: string): number {
  const a = new Date(fromIso).getTime();
  const b = new Date(toIso).getTime();
  return Math.floor((b - a) / 86_400_000);
}

/**
 * Add `days` calendar days to an ISO timestamp.
 */
export function addDaysIso(iso: string, days: number): string {
  const d = new Date(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString();
}

export function isBefore(aIso: string, bIso: string): boolean {
  return new Date(aIso).getTime() < new Date(bIso).getTime();
}

export function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

/**
 * Format ISO date string to KST display string.
 * e.g. "2026-05-10 09:25"
 */
export function formatKstDisplay(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}
