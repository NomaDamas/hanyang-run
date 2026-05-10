import type { ChallengeResult } from '@/types';

type Props = { result: ChallengeResult };

export default function StatusCard({ result }: Props) {
  return (
    <section
      data-testid="status-card"
      data-result={result.kind}
      className="max-w-2xl mx-auto my-8 px-6 py-6 bg-paper border border-mist rounded-sm shadow-sm"
    >
      {result.kind === 'pre_event' && (
        <PreEvent days={result.days_until_start} />
      )}
      {result.kind === 'in_progress' && (
        <InProgress result={result} />
      )}
      {result.kind === 'passed' && (
        <Passed result={result} />
      )}
      {result.kind === 'failed' && (
        <Failed result={result} />
      )}
      {result.kind === 'kyro_unavailable' && (
        <KyroUnavailable result={result} />
      )}
    </section>
  );
}

function PreEvent({ days }: { days: number }) {
  return (
    <div className="text-center">
      <p className="text-vermilion text-2xl font-serif font-bold">출발까지 D-{days}</p>
      <p className="text-ink/70 mt-2 font-serif text-sm">동래 객점에서 출발 채비를 갖추는 중이라.</p>
    </div>
  );
}

function InProgress({ result }: { result: Extract<ChallengeResult, { kind: 'in_progress' }> }) {
  const pct = Math.round(result.progress_pct);
  return (
    <div>
      <div className="flex justify-between items-baseline mb-3">
        <span className="text-vermilion font-serif font-bold text-xl">D-{result.days_remaining}</span>
        <span className="text-ink font-serif text-lg">{result.current_km.toFixed(1)} km</span>
      </div>
      <div className="w-full bg-mist/40 rounded-full h-3 mb-3">
        <div
          data-testid="progress-bar"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          className="bg-vermilion h-3 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-ink/60 font-serif mb-3">
        <span>동래 0km</span>
        <span className="text-vermilion font-bold">{pct}%</span>
        <span>한양 397km</span>
      </div>
      <div className="text-center">
        <p className="text-ink font-serif text-sm">
          현재 위치: <span className="font-bold text-jade">{result.current.name_kr}({result.current.name_hanja})</span>
          {result.next && <> → 다음: <span className="text-gold">{result.next.name_kr}</span></>}
        </p>
      </div>
    </div>
  );
}

function Passed({ result }: { result: Extract<ChallengeResult, { kind: 'passed' }> }) {
  return (
    <div className="text-center">
      <p className="text-vermilion text-3xl font-serif font-bold">🎉 장원급제!</p>
      <p className="text-ink mt-2 font-serif">
        {result.days_used}일 만에 한양 도착 · {result.current_km.toFixed(1)} km 완주
      </p>
      {result.overshoot_km > 0 && (
        <p className="text-gold text-sm mt-1 font-serif">
          한양 도착 후 +{result.overshoot_km.toFixed(1)} km 더 뛰셨습니다
        </p>
      )}
      <div
        data-testid="progress-bar"
        role="progressbar"
        aria-valuenow={100}
        aria-valuemin={0}
        aria-valuemax={100}
        className="sr-only"
      />
    </div>
  );
}

function Failed({ result }: { result: Extract<ChallengeResult, { kind: 'failed' }> }) {
  return (
    <div className="text-center">
      <p className="text-ink/60 text-2xl font-serif font-bold">낙방 (落榜)</p>
      <p className="text-ink mt-2 font-serif text-sm">
        {result.current_km.toFixed(1)} km 진격 · 한양까지 {result.short_km.toFixed(1)} km 부족
      </p>
      <p className="text-ink/50 text-xs mt-1 font-serif">
        마지막 위치: {result.last_passed.name_kr}({result.last_passed.name_hanja})
      </p>
      <p className="text-mist text-xs mt-2 font-serif italic">
        &ldquo;다음 과거에는 반드시 한양에 닿으리라...&rdquo;
      </p>
      <div
        data-testid="progress-bar"
        role="progressbar"
        aria-valuenow={Math.round((result.current_km / 397) * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="sr-only"
      />
    </div>
  );
}

function KyroUnavailable({ result }: { result: Extract<ChallengeResult, { kind: 'kyro_unavailable' }> }) {
  return (
    <div className="text-center" data-testid="kyro-error">
      <p className="text-ink/60 font-serif">⚠ 키로 일시 점검 중</p>
      <p className="text-ink/50 text-sm mt-1 font-serif">{result.message}</p>
      <p className="text-mist text-xs mt-2 font-serif">잠시 후 다시 와 주십시오.</p>
      <div
        data-testid="progress-bar"
        role="progressbar"
        aria-valuenow={0}
        aria-valuemin={0}
        aria-valuemax={100}
        className="sr-only"
      />
    </div>
  );
}
