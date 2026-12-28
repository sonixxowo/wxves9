import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from '../components/Icons';

export default function NotFound() {
  useEffect(() => {
    document.title = '404 — wxves9';
  }, []);

  return (
    <section className="min-h-[100svh] flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <div className="beams absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative">
        <p className="kicker mb-6">404</p>
        <h1 className="font-display headline-silver text-[28vw] md:text-[18vw] leading-[0.78] select-none">
          lost.
        </h1>
        <p className="font-mono-custom text-[11px] text-ash uppercase tracking-[0.3em] mt-6">
          nothing on this page.
        </p>
        <Link to="/" className="btn mt-10">
          <ArrowLeft size={14} />
          home
        </Link>
      </div>
    </section>
  );
}
