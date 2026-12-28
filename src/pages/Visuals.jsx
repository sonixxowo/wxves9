import { useCallback, useEffect, useState } from 'react';
import FadeIn from '../components/FadeIn';
import Lightbox from '../components/Lightbox';
import castle from '../assets/castle.webp';

const SHOTS = [
  { src: '/wavesteaser1.webp', alt: 'Her Eyes', caption: "her eyes — they don't lie", span: 'md:col-span-5 md:row-span-2', ratio: 'aspect-[4/5]' },
  { src: '/waves.webp', alt: 'Waves', caption: 'waves', span: 'md:col-span-4', ratio: 'aspect-[4/3]' },
  { src: '/tides.webp', alt: 'Tides', caption: 'tides — 10.25', span: 'md:col-span-3', ratio: 'aspect-square' },
  { src: '/grace.webp', alt: 'Grace', caption: 'grace — 11.11', span: 'md:col-span-3', ratio: 'aspect-square' },
  { src: castle, alt: 'The Castle', caption: 'the castle', span: 'md:col-span-4', ratio: 'aspect-[4/3]' },
  { src: '/seashells.webp', alt: 'Seashells', caption: 'seashells', span: 'md:col-span-4', ratio: 'aspect-square' },
  { src: '/1025.webp', alt: '1025', caption: '10 / 25', span: 'md:col-span-4', ratio: 'aspect-[4/3]' },
  { src: '/centerlogo.jpg', alt: 'WXVES9 mark', caption: 'the mark', span: 'md:col-span-4', ratio: 'aspect-[4/3]' },
];

export default function Visuals() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    document.title = 'visuals — wxves9';
  }, []);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? null : (i - 1 + SHOTS.length) % SHOTS.length)),
    []
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? null : (i + 1) % SHOTS.length)),
    []
  );

  return (
    <section className="pt-28 md:pt-36 pb-36 px-6 md:px-10 min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b hairline mb-8 md:mb-10">
            <div>
              <p className="kicker mb-4">2025 — stills</p>
              <h1 className="font-display headline-silver text-7xl md:text-9xl leading-[0.8]">
                visuals
              </h1>
            </div>
            <p className="font-mono-custom text-[11px] text-ash uppercase tracking-[0.28em] pb-2">
              08 frames
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 md:gap-4 auto-rows-auto">
          {SHOTS.map((shot, index) => (
            <FadeIn
              key={shot.src}
              delay={(index % 3) * 90}
              className={`${shot.span} ${index === 0 ? 'sm:col-span-2 md:col-span-5' : ''}`}
            >
              <button
                type="button"
                aria-label={`View ${shot.alt}`}
                onClick={() => setActive(index)}
                className={`group relative block w-full overflow-hidden bg-coal border hairline cursor-zoom-in ${shot.ratio}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.045] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-4 left-4 font-mono-custom text-[10px] text-bone/50 group-hover:text-bone transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute bottom-4 left-4 right-4 font-mono-custom text-[10px] uppercase tracking-[0.26em] text-bone translate-y-1 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {shot.caption}
                </span>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      <Lightbox items={SHOTS} index={active} onClose={close} onPrev={prev} onNext={next} />
    </section>
  );
}
