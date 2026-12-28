import { useRef, useState } from 'react';

// A tilting 3D vinyl disc. The cover WebPs have transparent corners, so the
// stacked edge rings, groove texture, and pointer-driven sheen sit around them.
const RINGS = [-13, -10.5, -8, -5.5, -3, -1];

export default function Disc({
  src,
  alt = '',
  spinning = false,
  interactive = true,
  className = '',
}) {
  const tiltRef = useRef(null);
  const [float, setFloat] = useState(false);

  const onMove = (e) => {
    if (!interactive) return;
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty('--ry', `${(px - 0.5) * 34}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * 24}deg`);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };

  const onLeave = () => {
    setFloat(false);
    const el = tiltRef.current;
    if (!el) return;
    el.style.removeProperty('--ry');
    el.style.removeProperty('--rx');
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
  };

  return (
    <div className={`disc-scene ${className}`}>
      <div
        ref={tiltRef}
        className={`disc-tilt ${float ? 'is-tracking' : ''} ${spinning ? 'is-live' : ''}`}
        onPointerEnter={(e) => {
          if (interactive && e.pointerType !== 'touch') setFloat(true);
        }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="disc-layer disc-shadow" />
        {RINGS.map((z) => (
          <div key={z} className="disc-layer disc-ring" style={{ transform: `translateZ(${z}px)` }} />
        ))}
        <div className="disc-layer disc-base" />
        <div className={`disc-layer disc-rotate ${spinning ? 'is-spinning' : ''}`}>
          <img src={src} alt={alt} className="disc-art" draggable="false" />
          <div className="disc-layer disc-grooves" />
        </div>
        <div className="disc-layer disc-sheen" />
      </div>
    </div>
  );
}
