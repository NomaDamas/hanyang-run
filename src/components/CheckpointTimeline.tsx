import type { Checkpoint } from '@/types';
import CheckpointCard from './CheckpointCard';
import { CHECKPOINTS } from '@/lib/checkpoints';

type Props = {
  passed: readonly Checkpoint[];
  upcoming: readonly Checkpoint[];
};

export default function CheckpointTimeline({ passed }: Props) {
  const passedIds = new Set(passed.map((c) => c.id));
  const currentId = passed.length > 0 ? passed[passed.length - 1].id : null;

  return (
    <section className="max-w-5xl mx-auto my-8 px-4">
      <h2 className="text-center text-ink font-serif text-lg mb-6">
        영남대로 체크포인트
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {CHECKPOINTS.map((cp) => {
          const state: 'current' | 'passed' | 'upcoming' =
            cp.id === currentId
              ? 'current'
              : passedIds.has(cp.id)
              ? 'passed'
              : 'upcoming';
          return <CheckpointCard key={cp.id} checkpoint={cp} state={state} />;
        })}
      </div>
    </section>
  );
}
