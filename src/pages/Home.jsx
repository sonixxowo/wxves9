import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from '../components/Icons';
import FadeIn from '../components/FadeIn';
import Disc from '../components/Disc';
import Equalizer from '../components/Equalizer';
import { usePlayer } from '../context/PlayerContext';
import castle from '../assets/castle.webp';

const MARQUEE = ["wxves9", "rem's creatives", 'bloom × grace × tides × seashells', 'black and white'];

const GALLERY = [
  { src: '/wavesteaser1.webp', alt: 'Her Eyes', caption: "her eyes — they don't lie" },
  { src: '/waves.webp', alt: 'Waves', caption: 'waves' },
  { src: '/1025.webp', alt: '1025', caption: '10 / 25' },
];

export default function Home() {
  const { tracks, currentIndex, isPlaying, toggle } = usePlayer();

  useEffect(() => {
    document.title = 'wxves9';
  }, []);

  const featured = currentIndex !== null ? currentIndex : 0;
  const track = tracks[featured];
  const playingFeatured = currentIndex === featured && isPlaying;

  return (
    <>
      {/* Hero */}
      <header className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={castle}
            alt=""
            className="w-full h-full object-cover object-center opacity-[0.62] grayscale contrast-125 animate-hero-zoom"
          />
          <div className="beams absolute inset-0" />
          <div className="vignette absolute inset-0" />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-14 md:pb-16 grid lg:grid-cols-12 items-end gap-10 lg:gap-6">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <FadeIn>
              <p className="kicker flex items-center gap-3 mb-5">
                <span className="inline-block w-8 h-px bg-bone/40" />
                rem's creatives
              </p>
            </FadeIn>
            <FadeIn delay={80}>
              <h1 className="font-display headline-silver headline-sheen text-[clamp(5.2rem,19vw,14.5rem)] leading-[0.78] -ml-1 select-none">
                wxves9
              </h1>
            </FadeIn>
            <FadeIn delay={180}>
              <p className="font-mono-custom italic text-sm md:text-base text-bone/70 mt-6 md:mt-8 max-w-md">
                Ideas are fuel — let them flow.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/music" className="btn">
                  listen
                  <ArrowRight size={14} />
                </Link>
                <Link to="/visuals" className="btn btn-ghost">
                  visuals
                </Link>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end">
            <FadeIn delay={120} className="w-full flex flex-col items-center lg:items-end">
              <button
                type="button"
                onClick={() => toggle(featured)}
                aria-label={`${playingFeatured ? 'Pause' : 'Play'} ${track.title}`}
                className="group w-[min(62vw,300px)] sm:w-[320px] lg:w-[min(34vw,440px)] animate-float"
              >
                <Disc src={track.cover} alt={`${track.title} disc`} spinning={playingFeatured} />
              </button>
              <div className="mt-2 md:mt-4 flex items-center gap-3 font-mono-custom text-[10px] uppercase tracking-[0.28em] text-ash">
                <Equalizer playing={playingFeatured} />
                <span className="text-bone">{track.title}</span>
                <span className="text-smear">/</span>
                <span>{track.type}</span>
                <span className="text-smear">/</span>
                <span>{track.date}</span>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 pb-6 flex items-center justify-between">
          <span className="kicker hidden sm:block">2025 — three singles</span>
          <span className="hidden sm:flex items-center gap-3 kicker">
            scroll
            <span className="relative block w-px h-8 bg-bone/15 overflow-hidden">
              <span className="scroll-cue absolute inset-0 bg-bone" />
            </span>
          </span>
          <ArrowDown size={14} className="sm:hidden text-ash" />
        </div>
      </header>

      {/* Ticker */}
      <div className="relative border-y hairline overflow-hidden py-5 bg-coal/60 marquee-mask">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {MARQUEE.map((phrase) => (
                <span key={phrase} className="flex items-center">
                  <span className="font-display text-2xl md:text-3xl text-bone/35 px-7">{phrase}</span>
                  <span className="font-mono-custom text-[10px] text-bone/25">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Manifesto */}
      <section className="relative py-28 md:py-40 px-6 md:px-10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <FadeIn>
              <p className="kicker mb-6">manifesto</p>
              <h2 className="font-display headline-silver text-5xl sm:text-6xl xl:text-7xl leading-[0.9]">
                Ideas are fuel—
                <br />
                let them flow.
              </h2>
              <div className="rule mt-10 w-2/3" />
              <p className="font-display text-4xl text-bone/60 mt-8 select-none">wxves9</p>
            </FadeIn>
          </div>

          <div className="md:col-span-6 md:col-start-7 md:pt-14">
            <FadeIn delay={120}>
              <div className="space-y-7 font-mono-custom text-[15px] md:text-base leading-[1.9] text-bone/70">
                <p>
                  wxves9 was created for the sake of hobby and recreation. as a child, I do not
                  excel in drawing, writing, nor even did I indulge myself with creative hobbies.
                  Although, here I am, breaking that barrier.
                </p>
                <blockquote className="border-l border-bone/30 pl-6 py-1 text-bone font-display text-3xl md:text-4xl leading-[1.1]">
                  my creativity is monochrome, hence, the black and white.
                </blockquote>
                <p>
                  wxves9 will be a brand, an icon, a movement.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Releases */}
      <section className="py-24 md:py-32 px-6 md:px-10 border-t hairline bg-coal/40">
        <div className="max-w-[1400px] mx-auto">
          <FadeIn>
            <div className="flex items-end justify-between gap-6 mb-14 md:mb-20">
              <div>
                <p className="kicker mb-3">discography — 2025</p>
                <h2 className="font-display text-6xl md:text-8xl leading-[0.85] text-bone">
                  releases
                </h2>
              </div>
              <Link
                to="/music"
                className="link-line font-mono-custom text-[11px] tracking-[0.28em] uppercase text-ash hover:text-bone transition-colors pb-2 shrink-0"
              >
                all releases
                <ArrowRight size={13} />
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 md:gap-y-12">
            {tracks.map((t, index) => {
              const active = currentIndex === index && isPlaying;
              const current = currentIndex === index;
              return (
                <FadeIn key={t.title} delay={index * 120}>
                  <article className="group">
                    <button
                      type="button"
                      onClick={() => toggle(index)}
                      aria-label={`${active ? 'Pause' : 'Play'} ${t.title}`}
                      className="block w-full text-left p-2 md:p-4"
                    >
                      <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3">
                        <Disc src={t.cover} alt={`${t.title} cover`} spinning={active} />
                      </div>
                    </button>

                    <div className="flex items-start justify-between gap-4 mt-6 pt-4 border-t hairline">
                      <div className="min-w-0">
                        <div className="flex items-center gap-3">
                          <span className="font-mono-custom text-[10px] text-smear tabular-nums">
                            0{index + 1}
                          </span>
                          <h3
                            className={`font-display text-4xl leading-none transition-colors duration-300 ${
                              current ? 'text-bone' : 'text-bone/80 group-hover:text-bone'
                            }`}
                          >
                            {t.title}
                          </h3>
                        </div>
                        <p className="font-mono-custom text-[10px] text-ash uppercase tracking-[0.28em] mt-2 ml-8">
                          {t.type}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 pt-1">
                        {current && <Equalizer playing={isPlaying} />}
                        <span className="font-mono-custom text-[10px] text-ash tracking-[0.15em] border hairline px-2 py-1 whitespace-nowrap">
                          {t.date}
                        </span>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visuals */}
      <section className="py-24 md:py-32 px-6 md:px-10 border-t hairline">
        <div className="max-w-[1400px] mx-auto">
          <FadeIn>
            <div className="flex items-end justify-between gap-6 mb-12 md:mb-16">
              <div>
                <p className="kicker mb-3">stills</p>
                <h2 className="font-display text-6xl md:text-8xl leading-[0.85] text-bone">
                  visuals
                </h2>
              </div>
              <Link
                to="/visuals"
                className="link-line font-mono-custom text-[11px] tracking-[0.28em] uppercase text-ash hover:text-bone transition-colors pb-2 shrink-0"
              >
                gallery
                <ArrowRight size={13} />
              </Link>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-3 md:gap-4">
            {GALLERY.map((shot, i) => (
              <FadeIn key={shot.src} delay={i * 110}>
                <Link
                  to="/visuals"
                  className="group relative block overflow-hidden bg-coal border hairline"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.05] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between">
                    <span className="font-mono-custom text-[10px] uppercase tracking-[0.28em] text-bone">
                      {shot.caption}
                    </span>
                    <span className="font-mono-custom text-[10px] text-bone/50">
                      0{i + 1}
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
