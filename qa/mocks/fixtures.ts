import type { KyroRun } from '../../src/types';

let idCounter = 1;

export function makeRun(overrides: Partial<KyroRun> & { distance_m: number; started_at: string }): KyroRun {
  const id = String(idCounter++).padStart(26, '0');
  const { distance_m, started_at, ...rest } = overrides;
  return {
    id,
    title: `Run ${id}`,
    started_at,
    ended_at: started_at,
    created_at: started_at,
    distance_m,
    duration_s: Math.round(distance_m / 3),
    avg_pace_s_km: 360,
    place_display_label: 'South Korea · Seoul',
    ...rest,
  };
}

// 누적 ~200km (in_progress 시나리오)
export const PROGRESS_RUNS: KyroRun[] = [
  makeRun({ distance_m: 50_000, started_at: '2026-05-12T09:00:00+09:00' }),
  makeRun({ distance_m: 60_000, started_at: '2026-05-14T09:00:00+09:00' }),
  makeRun({ distance_m: 50_000, started_at: '2026-05-16T09:00:00+09:00' }),
  makeRun({ distance_m: 40_000, started_at: '2026-05-18T09:00:00+09:00' }),
];

// 누적 ~450km (overshoot 시나리오)
export const OVERSHOOT_RUNS: KyroRun[] = [
  makeRun({ distance_m: 150_000, started_at: '2026-05-12T09:00:00+09:00' }),
  makeRun({ distance_m: 150_000, started_at: '2026-05-14T09:00:00+09:00' }),
  makeRun({ distance_m: 150_000, started_at: '2026-05-16T09:00:00+09:00' }),
];

// multi-page: 첫 페이지 200개 + 두 번째 페이지 50개
export function makeMultiPageRuns(count: number, baseDate: string): KyroRun[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(baseDate);
    d.setUTCDate(d.getUTCDate() + i);
    return makeRun({ distance_m: 5_000, started_at: d.toISOString() });
  });
}
