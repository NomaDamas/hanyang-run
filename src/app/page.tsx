import { fetchRunsSince, KyroError } from '@/lib/kyro';
import { buildView } from '@/lib/challenge';
import { START_DATE_ISO, DEADLINE_DAYS, TOTAL_DISTANCE_KM } from '@/lib/config';
import Hero from '@/components/Hero';
import StatusCard from '@/components/StatusCard';
import ProgressMap from '@/components/ProgressMap';
import CheckpointTimeline from '@/components/CheckpointTimeline';
import RunLogList from '@/components/RunLogList';
import KyroErrorComponent from '@/components/KyroError';
import type { ChallengeResult, KyroRun } from '@/types';

export const revalidate = 60;

export default async function HomePage() {
  const nowIso = new Date().toISOString();

  let runs: KyroRun[] = [];
  let kyroFailure: { reason: 'token' | 'network' | 'timeout' | 'unknown'; message: string } | null = null;

  try {
    runs = await fetchRunsSince(START_DATE_ISO);
  } catch (e) {
    if (e instanceof KyroError) {
      kyroFailure = {
        reason: e.status === 401 ? 'token' : 'unknown',
        message: '키로 서비스에 일시적으로 닿을 수 없습니다.',
      };
    } else {
      kyroFailure = {
        reason: 'network',
        message: '네트워크 오류로 키로에 닿을 수 없습니다.',
      };
    }
    console.error('[kyro fetch failed]', e instanceof Error ? e.message : String(e));
  }

  const view = buildView({
    runs,
    nowIso,
    startIso: START_DATE_ISO,
    deadlineDays: DEADLINE_DAYS,
    totalDistanceKm: TOTAL_DISTANCE_KM,
  });

  // Extract current km for ProgressMap
  const currentKm =
    view.result.kind === 'in_progress'
      ? view.result.current_km
      : view.result.kind === 'passed'
      ? view.result.current_km
      : view.result.kind === 'failed'
      ? view.result.current_km
      : 0;

  // If kyro failed but we got 0 runs, synthesize kyro_unavailable result for status card
  const displayResult: ChallengeResult = kyroFailure
    ? { kind: 'kyro_unavailable', ...kyroFailure }
    : view.result;

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Hero />
      <StatusCard result={displayResult} />
      {!kyroFailure && (
        <>
          <ProgressMap
            passed={view.passed}
            upcoming={view.upcoming}
            currentKm={currentKm}
            totalKm={view.total_distance_km}
          />
          <CheckpointTimeline passed={view.passed} upcoming={view.upcoming} />
          <RunLogList runs={view.recent_runs} />
        </>
      )}
      {kyroFailure && (
        <KyroErrorComponent reason={kyroFailure.reason} message={kyroFailure.message} />
      )}
    </main>
  );
}
