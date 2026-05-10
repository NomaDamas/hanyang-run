import type { ChallengeResult, ChallengeView, KyroRun } from '@/types';
import { metersToKm } from '@/lib/units';
import {
  CHECKPOINTS,
  findCurrentCheckpoint,
  findNextCheckpoint,
  passedCheckpoints,
  upcomingCheckpoints,
} from '@/lib/checkpoints';
import { addDaysIso, clamp, daysBetweenKst, isBefore } from '@/lib/time';

export type ComputeArgs = {
  runs: KyroRun[];
  nowIso: string;
  startIso: string;
  deadlineDays: number;
  totalDistanceKm: number;
};

/**
 * Sum km from runs that started on or after sinceIso.
 * Skips runs with missing/invalid distance_m.
 * NEVER inline /1000 — always uses metersToKm().
 */
export function sumKm(runs: KyroRun[], sinceIso: string): number {
  let totalM = 0;
  for (const r of runs) {
    if (typeof r.distance_m !== 'number' || isNaN(r.distance_m)) continue;
    if (isBefore(r.started_at, sinceIso)) continue;
    totalM += r.distance_m;
  }
  return metersToKm(totalM);
}

/**
 * Pure function — no I/O, no side effects.
 * Computes the current challenge state from runs + time.
 */
export function computeResult(a: ComputeArgs): ChallengeResult {
  const endIso = addDaysIso(a.startIso, a.deadlineDays);

  // Pre-event: now is before start
  if (isBefore(a.nowIso, a.startIso)) {
    const days = Math.max(0, daysBetweenKst(a.nowIso, a.startIso));
    return { kind: 'pre_event', days_until_start: days };
  }

  const km = sumKm(a.runs, a.startIso);

  // Passed: reached total distance (>= comparison, exact counts)
  if (km >= a.totalDistanceKm) {
    return {
      kind: 'passed',
      current_km: km,
      overshoot_km: km - a.totalDistanceKm,
      days_used: clamp(daysBetweenKst(a.startIso, a.nowIso), 0, a.deadlineDays),
    };
  }

  // Failed: deadline passed, did not reach
  if (!isBefore(a.nowIso, endIso)) {
    const last = findCurrentCheckpoint(km);
    return {
      kind: 'failed',
      current_km: km,
      short_km: a.totalDistanceKm - km,
      last_passed: last,
    };
  }

  // In progress
  const current = findCurrentCheckpoint(km);
  const next = findNextCheckpoint(km);
  const daysElapsed = daysBetweenKst(a.startIso, a.nowIso);
  const days_remaining = Math.max(0, a.deadlineDays - daysElapsed);

  return {
    kind: 'in_progress',
    current_km: km,
    progress_pct: clamp((km / a.totalDistanceKm) * 100, 0, 100),
    days_remaining,
    current,
    next,
  };
}

function getCurrentKm(result: ChallengeResult): number {
  if (result.kind === 'in_progress') return result.current_km;
  if (result.kind === 'passed') return result.current_km;
  if (result.kind === 'failed') return result.current_km;
  return 0;
}

export function buildView(a: ComputeArgs): ChallengeView {
  const result = computeResult(a);
  const km = getCurrentKm(result);
  const passed = passedCheckpoints(km);
  const upcoming = upcomingCheckpoints(km);
  const recent = [...a.runs]
    .sort((x, y) => new Date(y.started_at).getTime() - new Date(x.started_at).getTime())
    .slice(0, 8);

  return {
    result,
    passed,
    upcoming,
    recent_runs: recent,
    total_distance_km: a.totalDistanceKm,
    start_date_iso: a.startIso,
    end_date_iso: addDaysIso(a.startIso, a.deadlineDays),
  };
}
