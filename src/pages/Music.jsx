import { useEffect, useState } from 'react';
import FadeIn from '../components/FadeIn';
import TrackRow from '../components/TrackRow';
import Disc from '../components/Disc';
import Equalizer from '../components/Equalizer';
import { Play, ArrowRight } from '../components/Icons';
import { usePlayer } from '../context/PlayerContext';

export default function Music() {
  const { tracks, currentIndex, isPlaying, toggle, formatTime, duration } = usePlayer();
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    document.title = 'music — wxves9';
  }, []);

  const shownIndex = preview !== null ? preview : currentIndex !== null ? currentIndex : 0;
  const shown = tracks[shownIndex];
  const isCurrentShown = currentIndex === shownIndex;
  const spinning = isCurrentShown && isPlaying;
  const total = tracks.length;

  return (
    <section className="pt-28 md:pt-36 pb-44 px-6 md:px-10 min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b hairline">
            <div>
              <p className="kicker mb-4">discography — 2025</p>
              <h1 className="font-display headline-silver text-7xl md:text-9xl leading-[0.8]">
                releases
              </h1>
            </div>
            <p className="font-mono-custom text-[11px] text-ash uppercase tracking-[0.28em] pb-2">
              0{total} singles — {tracks.map((t) => t.title.toLowerCase()).join(', ')}
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 pt-12 md:pt-16">
          {/* Sticky disc stage */}
          <div className="lg:col-span-5">
            <FadeIn className="lg:sticky lg:top-28">
              <div className="relative">
                <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-px bg-bone/[0.06]" />
                <button
                  type="button"
                  onClick={() => toggle(shownIndex)}
                  aria-label={`${isCurrentShown && isPlaying ? 'Pause' : 'Play'} ${shown.title}`}
                  className="group relative block w-full max-w-[420px] mx-auto"
                >
                  <Disc
                    src={shown.cover}
                    alt={`${shown.title} disc`}
                    spinning={spinning}
                  />
                </button>

                <div className="max-w-[420px] mx-auto mt-8 flex items-end justify-between gap-4 border-t hairline pt-5">
                  <div>
                    <p className="font-display text-4xl md:text-5xl leading-none text-bone">
                      {shown.title}
                    </p>
                    <p className="font-mono-custom text-[10px] text-ash uppercase tracking-[0.28em] mt-2">
                      {shown.type} — {shown.date}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    {isCurrentShown ? (
                      <div className="flex flex-col items-end gap-2">
                        <Equalizer playing={isPlaying} />
                        <span className="font-mono-custom text-[10px] text-ash tabular-nums">
                          {formatTime(duration)}
                        </span>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-2 font-mono-custom text-[10px] uppercase tracking-[0.28em] text-ash">
                        <Play size={11} />
                        play
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Track list */}
          <div className="lg:col-span-7">
            <FadeIn delay={100}>
              <div className="border-t hairline">
                {tracks.map((track, index) => (
                  <TrackRow
                    key={track.title}
                    index={index}
                    onPreview={(i) => setPreview(i)}
                    onPreviewEnd={() => setPreview(null)}
                  />
                ))}
              </div>

              <div className="flex items-center gap-5 py-6 px-2 md:px-4 -mx-2 md:-mx-4 opacity-45 select-none">
                <span className="font-mono-custom text-[10px] text-smear w-6 tabular-nums">04</span>
                <span className="w-10 h-10 md:w-12 md:h-12 shrink-0 grid place-items-center">
                  <span className="block w-full h-full rounded-full border border-dashed border-bone/30" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-3xl md:text-5xl leading-[0.95] text-bone/70">
                    bloom
                  </span>
                </span>
                <span className="font-mono-custom text-[10px] uppercase tracking-[0.25em] text-ash border hairline px-2.5 py-1.5">
                  soon
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={180}>
              <div className="mt-14 border-t hairline pt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono-custom text-[11px] leading-relaxed text-ash max-w-sm">
                  Three singles, recorded 2025. Bloom is next.
                </p>
                <a
                  href="mailto:hello@wxves9.com?subject=wxves9"
                  className="link-line font-mono-custom text-[11px] uppercase tracking-[0.28em] text-bone"
                >
                  get in touch
                  <ArrowRight size={13} />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
