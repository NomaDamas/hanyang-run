// Server-side config — never import in 'use client' files
export const KYRO_API_BASE =
  process.env.KYRO_API_BASE ?? 'https://hackathon.kyro.team/api/v1';

export const START_DATE_ISO =
  process.env.START_DATE ?? '2026-05-10T00:00:00+09:00';

export const DEADLINE_DAYS = Number(process.env.DEADLINE_DAYS ?? 30);

export const TOTAL_DISTANCE_KM = Number(process.env.TOTAL_DISTANCE_KM ?? 397);

export const KYRO_FETCH_REVALIDATE_S = 60;

/**
 * Returns the Kyro bearer token from env.
 * Throws if not set — call only from server-side code.
 */
export function getKyroToken(): string {
  const t = process.env.KYRO_TOKEN;
  if (!t) throw new Error('KYRO_TOKEN env var is required (server-only).');
  return t;
}
