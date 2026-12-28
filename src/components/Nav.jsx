import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Close } from './Icons';

const LINKS = [
  { to: '/', label: 'home', index: '01' },
  { to: '/music', label: 'music', index: '02' },
  { to: '/visuals', label: 'visuals', index: '03' },
  { to: '/contact', label: 'contact', index: '04' },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background,backdrop-filter,border-color] duration-500 ${
          scrolled && !isOpen
            ? 'bg-ink/75 backdrop-blur-md border-b hairline'
            : 'border-b border-transparent'
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-[72px] md:h-20 flex items-center justify-between">
          <Link
            to="/"
            onClick={close}
            className="font-display text-[28px] md:text-3xl text-bone leading-none pt-1 transition-opacity hover:opacity-70"
            aria-label="wxves9 — home"
          >
            wxves9
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `link-line font-mono-custom text-[11px] tracking-[0.32em] uppercase py-1 transition-colors ${
                    isActive ? 'text-bone' : 'text-ash hover:text-bone'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="font-mono-custom text-[8px] tracking-normal text-smear">
                      {item.index}
                    </span>
                    {item.label}
                    {isActive && <span className="sr-only">(current)</span>}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-bone relative z-50"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <Close size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        <div
          className="h-px bg-bone/60 origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-30 bg-ink md:hidden transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="absolute inset-0 vignette opacity-70" />
        <div className="relative h-full flex flex-col justify-center px-8">
          {LINKS.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={close}
              tabIndex={isOpen ? 0 : -1}
              className={({ isActive }) =>
                `group flex items-baseline gap-4 py-4 border-b hairline transition-all duration-500 ${
                  isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                } ${isActive ? 'text-bone' : 'text-ash'}`
              }
              style={{ transitionDelay: isOpen ? `${120 + i * 70}ms` : '0ms' }}
            >
              <span className="font-mono-custom text-[10px] text-smear">{item.index}</span>
              <span className="font-display text-5xl leading-none">{item.label}</span>
            </NavLink>
          ))}
          <p className="kicker mt-10">rem's creatives — 2025</p>
        </div>
      </div>
    </>
  );
}
