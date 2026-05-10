export type KyroRun = {
  id: string;
  title: string | null;
  started_at: string;  // ISO 8601 with TZ
  ended_at: string;
  created_at: string;
  distance_m: number;  // METERS — use metersToKm() to convert
  duration_s: number;
  avg_pace_s_km: number | null;
  place_display_label: string | null;
};

export type KyroRunsResponse = {
  runs: KyroRun[];
  next_cursor: string | null;
};

export type Checkpoint = {
  id: string;
  name_kr: string;
  name_hanja: string;
  cumulative_km: number;
  flavor: string;
  arrival_narration: string;
  image_path: string;
};

export type ChallengeResult =
  | { kind: 'pre_event'; days_until_start: number }
  | { kind: 'in_progress'; current_km: number; progress_pct: number; days_remaining: number; current: Checkpoint; next: Checkpoint | null }
  | { kind: 'passed'; current_km: number; overshoot_km: number; days_used: number }
  | { kind: 'failed'; current_km: number; short_km: number; last_passed: Checkpoint }
  | { kind: 'kyro_unavailable'; reason: 'token' | 'network' | 'timeout' | 'unknown'; message: string };

export type ChallengeView = {
  result: ChallengeResult;
  passed: Checkpoint[];
  upcoming: Checkpoint[];
  recent_runs: KyroRun[];
  total_distance_km: number;
  start_date_iso: string;
  end_date_iso: string;
};
