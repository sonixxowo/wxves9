import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Close, ArrowLeft, ArrowRight } from './Icons';

export default function Lightbox({ items, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, onClose, onPrev, onNext]);

  if (index === null) return null;
  const item = items[index];

  const navBtn =
    'absolute top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 md:w-12 md:h-12 border border-bone/15 text-bone hover:bg-bone hover:text-ink transition-colors duration-300';

  return createPortal(
    <div
      className="fixed inset-0 z-[60] bg-ink/96 backdrop-blur-md flex items-center justify-center p-4 md:p-14 animate-page"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 md:top-8 md:right-8 grid place-items-center w-11 h-11 border border-bone/15 text-bone hover:bg-bone hover:text-ink transition-colors duration-300"
      >
        <Close size={18} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className={`${navBtn} left-3 md:left-8`}
      >
        <ArrowLeft size={18} />
      </button>

      <figure
        className="max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="max-h-[74vh] w-auto max-w-full object-contain shadow-[0_30px_80px_rgba(0,0,0,0.8)] animate-page"
        />
        <figcaption className="mt-5 flex items-center gap-4 font-mono-custom text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-ash">
          <span className="text-bone">{item.caption}</span>
          <span className="text-smear">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className={`${navBtn} right-3 md:right-8`}
      >
        <ArrowRight size={18} />
      </button>
    </div>,
    document.body
  );
}
