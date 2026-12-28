import { Play, Pause } from './Icons';
import { usePlayer } from '../context/PlayerContext';
import Disc from './Disc';
import Equalizer from './Equalizer';

export default function TrackRow({ index, onPreview, onPreviewEnd }) {
  const { tracks, currentIndex, isPlaying, toggle } = usePlayer();
  const track = tracks[index];
  const isCurrent = currentIndex === index;
  const active = isCurrent && isPlaying;

  return (
    <button
      type="button"
      aria-label={`${active ? 'Pause' : 'Play'} ${track.title}`}
      aria-pressed={active}
      onClick={() => toggle(index)}
      onMouseEnter={() => onPreview?.(index)}
      onMouseLeave={() => onPreviewEnd?.()}
      onFocus={() => onPreview?.(index)}
      onBlur={() => onPreviewEnd?.()}
      className="group relative w-full text-left flex items-center gap-4 md:gap-6 py-5 md:py-6 border-b hairline transition-colors duration-300 hover:bg-bone/[0.035] focus-visible:bg-bone/[0.035] px-2 md:px-4 -mx-2 md:-mx-4"
    >
      <span className="font-mono-custom text-[10px] text-smear w-6 shrink-0 tabular-nums">
        {String(index + 1).padStart(2, '0')}
      </span>

      <span className="relative w-10 h-10 md:w-12 md:h-12 shrink-0">
        <Disc src={track.cover} spinning={active} interactive={false} />
      </span>

      <span className="flex-1 min-w-0">
        <span
          className={`block font-display text-3xl md:text-5xl leading-[0.95] transition-colors duration-300 ${
            isCurrent ? 'text-bone' : 'text-bone/75 group-hover:text-bone'
          }`}
        >
          {track.title}
        </span>
        <span className="flex flex-wrap items-center gap-x-3 font-mono-custom text-[10px] text-ash uppercase tracking-[0.25em] mt-2">
          {track.type}
          <span className="text-smear md:hidden">/</span>
          <span className="md:hidden whitespace-nowrap">{track.date}</span>
        </span>
      </span>

      <span className="hidden md:flex items-center gap-3">
        {isCurrent && <Equalizer playing={isPlaying} />}
        <span className="font-mono-custom text-[11px] text-ash tracking-[0.15em] border hairline px-2.5 py-1.5 whitespace-nowrap">
          {track.date}
        </span>
      </span>

      <span
        className={`grid place-items-center w-10 h-10 md:w-11 md:h-11 border shrink-0 transition-all duration-300 ${
          isCurrent
            ? 'bg-bone text-ink border-bone'
            : 'border-bone/20 text-bone opacity-60 group-hover:opacity-100 group-hover:border-bone/60'
        }`}
        aria-hidden="true"
      >
        {active ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
      </span>
    </button>
  );
}
