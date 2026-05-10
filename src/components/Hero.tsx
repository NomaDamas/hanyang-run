import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '320px' }}>
      <div className="relative w-full h-80 md:h-96">
        <Image
          src="/images/hero.png"
          alt="한양런 — 부산 동래에서 한양까지 과거시험 보러 가는 길"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-ink/40" />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <p className="text-gold text-sm tracking-widest mb-2 font-serif">漢陽走</p>
        <h1 className="text-paper text-4xl md:text-6xl font-serif font-bold tracking-wide drop-shadow-lg">
          한양런
        </h1>
        <p className="text-mist text-base md:text-lg mt-3 font-serif">
          부산 동래에서 한양까지 — 과거시험 길 천 리
        </p>
        <p className="text-mist/70 text-sm mt-1 font-serif">
          東萊에서 漢陽까지 · 영남대로 397km
        </p>
      </div>
    </section>
  );
}
