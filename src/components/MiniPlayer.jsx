import { Pause, Play, Prev, Next, Volume, VolumeX, Close } from './Icons';
import { usePlayer } from '../context/PlayerContext';
import Disc from './Disc';
import Equalizer from './Equalizer';

const IconButton = ({ onClick, label, children, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`grid place-items-center w-9 h-9 text-bone/75 hover:text-bone hover:bg-bone/10 transition-colors duration-200 ${className}`}
  >
    {children}
  </button>
);

export default function MiniPlayer() {
  const {
    tracks,
    currentIndex,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    toggle,
    next,
    prev,
    stop,
    seek,
    changeVolume,
    toggleMute,
    formatTime,
  } = usePlayer();

  if (currentIndex === null) return null;
  const track = tracks[currentIndex];
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 px-3 pb-3 md:px-6 md:pb-5 pointer-events-none">
      <div className="mx-auto max-w-5xl pointer-events-auto bg-[#0b0b0b]/90 backdrop-blur-xl border hairline shadow-[0_24px_60px_rgba(0,0,0,0.7)] animate-page">
        {/* Mobile progress line */}
        <div className="sm:hidden h-px bg-bone/15">
          <div className="h-px bg-bone transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex items-center gap-3 md:gap-5 px-3 md:px-5 py-2.5 md:py-3">
          {/* Disc */}
          <button
            type="button"
            onClick={() => toggle()}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="shrink-0 w-11 h-11 md:w-14 md:h-14"
          >
            <Disc src={track.cover} spinning={isPlaying} interactive={false} />
          </button>

          {/* Title */}
          <div className="min-w-0 w-28 sm:w-36 md:w-44 shrink-0">
            <p className="font-display text-lg md:text-xl leading-none text-bone truncate pt-0.5">
              {track.title}
            </p>
            <p className="font-mono-custom text-[9px] md:text-[10px] text-ash uppercase tracking-[0.22em] mt-1 truncate">
              {track.type} — {track.date}
            </p>
          </div>

          {/* Seek */}
          <div className="hidden sm:flex items-center gap-3 flex-1 min-w-0">
            <Equalizer playing={isPlaying} className="hidden md:inline-flex shrink-0" />
            <span className="font-mono-custom text-[10px] text-ash tabular-nums w-9 text-right shrink-0">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(currentTime, duration || 0)}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Seek"
              className="range flex-1 min-w-0"
              style={{ '--fill': `${progress}%` }}
            />
            <span className="font-mono-custom text-[10px] text-ash tabular-nums w-9 shrink-0">
              {formatTime(duration)}
            </span>
          </div>

          {/* Transport */}
          <div className="flex items-center gap-0.5 md:gap-1 shrink-0 ml-auto sm:ml-0">
            <IconButton onClick={prev} label="Previous track" className="hidden sm:grid">
              <Prev size={16} />
            </IconButton>
            <button
              type="button"
              onClick={() => toggle()}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="grid place-items-center w-10 h-10 md:w-11 md:h-11 bg-bone text-ink hover:bg-white transition-colors duration-200"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
            </button>
            <IconButton onClick={next} label="Next track">
              <Next size={16} />
            </IconButton>
          </div>

          {/* Volume */}
          <div className="hidden lg:flex items-center gap-2 shrink-0 pl-3 border-l hairline">
            <IconButton onClick={toggleMute} label={isMuted ? 'Unmute' : 'Mute'}>
              {isMuted ? <VolumeX size={16} /> : <Volume size={16} />}
            </IconButton>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => changeVolume(Number(e.target.value))}
              aria-label="Volume"
              className="range w-20"
              style={{ '--fill': `${(isMuted ? 0 : volume) * 100}%` }}
            />
          </div>

          {/* Close */}
          <IconButton onClick={stop} label="Stop playback" className="shrink-0 text-ash hover:text-bone">
            <Close size={14} />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
