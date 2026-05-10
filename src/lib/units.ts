/**
 * Convert meters to kilometers.
 * ALWAYS use this function — never inline /1000 or *1000.
 */
export function metersToKm(m: number): number {
  return m / 1000;
}

export function formatKm(km: number, digits = 1): string {
  return `${km.toFixed(digits)} km`;
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.round(seconds % 60);
  if (h > 0) return `${h}시간 ${m}분`;
  return `${m}분 ${s.toString().padStart(2, '0')}초`;
}

export function paceSecPerKmToString(sec: number | null): string {
  if (sec == null) return '-';
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}'${s.toString().padStart(2, '0')}"/km`;
}
