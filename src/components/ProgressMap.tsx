import type { Checkpoint } from '@/types';

type Props = {
  passed: readonly Checkpoint[];
  upcoming: readonly Checkpoint[];
  currentKm: number;
  totalKm: number;
};

// 갓 쓴 양반 사내 단순화 SVG 실루엣
function CharacterSvg() {
  return (
    <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* 갓 (hat) */}
      <ellipse cx="16" cy="6" rx="14" ry="3" fill="#1a1a1a" />
      <ellipse cx="16" cy="5" rx="6" ry="5" fill="#1a1a1a" />
      {/* 머리 */}
      <circle cx="16" cy="12" r="5" fill="#b08d57" />
      {/* 몸 (도포) */}
      <path d="M10 18 Q8 28 6 36 L26 36 Q24 28 22 18 Z" fill="#1a1a1a" />
      {/* 팔 */}
      <path d="M10 20 L4 26" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 20 L28 26" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function ProgressMap({ passed, upcoming, currentKm, totalKm }: Props) {
  const progressPct = totalKm > 0 ? Math.min(100, (currentKm / totalKm) * 100) : 0;
  const passedIds = new Set(passed.map(c => c.id));
  const allCheckpoints = [...passed, ...upcoming].sort((a, b) => a.cumulative_km - b.cumulative_km);

  return (
    <section
      data-testid="progress-map"
      className="max-w-sm mx-auto my-8 px-4"
      aria-label="영남대로 진행 현황"
    >
      <h2 className="text-center text-ink font-serif text-lg mb-6">
        영남대로 진행 현황
      </h2>

      <div className="relative flex flex-col items-center">
        {/* 수직 라인 배경 (전체) */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-mist/50 -translate-x-1/2" />

        {/* 진행된 라인 (vermilion) */}
        <div
          className="absolute left-1/2 top-0 w-0.5 bg-vermilion -translate-x-1/2 transition-all duration-700"
          style={{ height: `${progressPct}%` }}
        />

        {/* 캐릭터 마커 */}
        <div
          data-testid="character-marker"
          className="absolute left-1/2 -translate-x-1/2 z-20 transition-all duration-700"
          style={{ top: `calc(${progressPct}% - 20px)` }}
          aria-label={`현재 위치: ${currentKm.toFixed(1)}km`}
        >
          <CharacterSvg />
        </div>

        {/* 체크포인트 노드들 */}
        {allCheckpoints.map((cp) => {
          const nodePct = totalKm > 0 ? (cp.cumulative_km / totalKm) * 100 : 0;
          const isPassed = passedIds.has(cp.id);
          const isCurrent = isPassed && !passedIds.has(
            allCheckpoints[allCheckpoints.indexOf(cp) + 1]?.id ?? ''
          );
          const state = isPassed ? (isCurrent ? 'current' : 'passed') : 'upcoming';

          return (
            <div
              key={cp.id}
              data-checkpoint={cp.id}
              data-state={state}
              className="absolute left-1/2 -translate-x-1/2 flex items-center"
              style={{ top: `${nodePct}%` }}
            >
              {/* 노드 점 */}
              <div
                className={`w-3 h-3 rounded-full border-2 z-10 ${
                  isPassed
                    ? 'bg-vermilion border-vermilion'
                    : 'bg-paper border-mist'
                }`}
              />
              {/* 라벨 (홀수는 왼쪽, 짝수는 오른쪽) */}
              <div
                className={`absolute text-xs font-serif whitespace-nowrap ${
                  allCheckpoints.indexOf(cp) % 2 === 0
                    ? 'right-5 text-right'
                    : 'left-5 text-left'
                } ${isPassed ? 'text-ink' : 'text-mist'}`}
              >
                <span className="font-bold">{cp.name_kr}</span>
                <span className="text-mist/70 ml-1">{cp.cumulative_km}km</span>
              </div>
            </div>
          );
        })}

        {/* 높이 확보용 spacer */}
        <div style={{ height: `${allCheckpoints.length * 48}px` }} />
      </div>

      <p className="text-center text-ink/60 text-xs font-serif mt-4">
        {currentKm.toFixed(1)} km / {totalKm} km
      </p>
    </section>
  );
}
