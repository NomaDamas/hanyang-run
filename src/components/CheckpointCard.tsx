import Image from 'next/image';
import type { Checkpoint } from '@/types';

type Props = {
  checkpoint: Checkpoint;
  state: 'passed' | 'current' | 'upcoming';
};

export default function CheckpointCard({ checkpoint, state }: Props) {
  const isPassed = state === 'passed' || state === 'current';

  return (
    <article
      data-testid="checkpoint-card"
      data-state={state}
      data-checkpoint={checkpoint.id}
      className={`flex flex-col rounded-sm overflow-hidden border transition-all ${
        state === 'current'
          ? 'border-vermilion shadow-md'
          : state === 'passed'
          ? 'border-gold/50'
          : 'border-mist/30 opacity-60'
      } bg-paper`}
    >
      <div className="relative w-full aspect-square bg-mist/20 group">
        <Image
          src={checkpoint.image_path}
          alt={`${checkpoint.name_kr} 일러스트`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-paper/80 pointer-events-none opacity-0 group-[.img-error]:opacity-100">
          <span className="text-ink/40 font-serif text-4xl">{checkpoint.name_hanja}</span>
        </div>
        {state === 'current' && (
          <div className="absolute top-2 right-2 bg-vermilion text-paper text-xs px-2 py-0.5 font-serif rounded-sm">
            현재 위치
          </div>
        )}
        {state === 'passed' && (
          <div className="absolute top-2 right-2 bg-jade text-paper text-xs px-2 py-0.5 font-serif rounded-sm">
            통과
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col gap-1">
        <div className="flex items-baseline gap-2">
          <h3 className="font-serif font-bold text-ink text-base">{checkpoint.name_kr}</h3>
          <span className="text-mist text-xs font-serif">{checkpoint.name_hanja}</span>
          <span className="ml-auto text-gold text-xs font-serif">{checkpoint.cumulative_km}km</span>
        </div>
        <p className="text-ink/60 text-xs font-serif leading-relaxed">{checkpoint.flavor}</p>
        {isPassed && (
          <blockquote className="mt-2 border-l-2 border-vermilion/40 pl-2 text-ink/70 text-xs font-serif italic leading-relaxed">
            &ldquo;{checkpoint.arrival_narration}&rdquo;
          </blockquote>
        )}
      </div>
    </article>
  );
}
