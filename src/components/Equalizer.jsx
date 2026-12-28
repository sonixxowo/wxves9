const BARS = [0, 1, 2, 3, 4];

export default function Equalizer({ playing = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-end gap-[3px] h-4 ${className}`}
      role="img"
      aria-label={playing ? 'Now playing' : 'Paused'}
    >
      {BARS.map((i) => (
        <span
          key={i}
          className={`w-[2px] h-full bg-bone ${playing ? 'eq-bar' : 'opacity-30 scale-y-[0.25]'}`}
          style={{ animationDelay: `${i * 0.11}s`, animationDuration: `${0.9 + (i % 3) * 0.18}s` }}
        />
      ))}
    </span>
  );
}
