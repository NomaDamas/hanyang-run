import type { KyroRun } from '@/types';
import { metersToKm, formatKm, paceSecPerKmToString, formatDuration } from '@/lib/units';
import { formatKstDisplay } from '@/lib/time';

type Props = { runs: KyroRun[] };

export default function RunLogList({ runs }: Props) {
  return (
    <section className="max-w-2xl mx-auto my-8 px-4">
      <h2 className="text-center text-ink font-serif text-lg mb-4">최근 러닝 기록</h2>
      <div data-testid="run-log" className="border border-mist/30 rounded-sm overflow-hidden">
        {runs.length === 0 ? (
          <div className="py-8 text-center text-ink/50 font-serif text-sm">
            아직 출발 전 — 첫 발걸음을 기다리는 중이라.
          </div>
        ) : (
          <table className="w-full text-sm font-serif">
            <thead>
              <tr className="bg-mist/20 text-ink/60 text-xs">
                <th className="text-left px-3 py-2">날짜</th>
                <th className="text-right px-3 py-2">거리</th>
                <th className="text-right px-3 py-2">페이스</th>
                <th className="text-right px-3 py-2">시간</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((run) => (
                <tr
                  key={run.id}
                  data-testid="run-row"
                  className="border-t border-mist/20 hover:bg-mist/10 transition-colors"
                >
                  <td className="px-3 py-2 text-ink/70">
                    {formatKstDisplay(run.started_at)}
                  </td>
                  <td className="px-3 py-2 text-right text-jade font-bold">
                    {formatKm(metersToKm(run.distance_m))}
                  </td>
                  <td className="px-3 py-2 text-right text-ink/60">
                    {paceSecPerKmToString(run.avg_pace_s_km)}
                  </td>
                  <td className="px-3 py-2 text-right text-ink/60">
                    {formatDuration(run.duration_s)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
