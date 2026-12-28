import { Link } from 'react-router-dom';
import { Instagram, XMark, Mail, ArrowUpRight } from './Icons';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', link: 'https://instagram.com/wxves9' },
  { icon: XMark, label: 'X', link: 'https://x.com/wxves9' },
  { icon: Mail, label: 'Email', link: 'mailto:hello@wxves9.com' },
];

export default function Footer() {
  return (
    <footer className="relative px-6 md:px-10 pt-20 pb-40 border-t hairline overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12">
          <Link to="/" className="group inline-block">
            <span className="block font-display text-[19vw] md:text-[13vw] leading-[0.78] text-bone/[0.09] transition-colors duration-700 group-hover:text-bone/[0.16] select-none">
              wxves9
            </span>
          </Link>

          <div className="flex flex-col items-start md:items-end gap-5 shrink-0">
            <div className="flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid place-items-center w-11 h-11 border hairline text-ash hover:bg-bone hover:text-ink hover:border-bone transition-colors duration-300"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
            <a
              href="mailto:hello@wxves9.com"
              className="link-line font-mono-custom text-[11px] tracking-[0.2em] uppercase text-ash hover:text-bone transition-colors"
            >
              hello@wxves9.com
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="rule mb-6" />

        <div className="flex flex-col md:flex-row justify-between gap-2 font-mono-custom text-[10px] text-smear uppercase tracking-[0.22em]">
          <p>© 2025 Rem's Creatives</p>
          <p>bloom × grace × tides × seashells</p>
        </div>
      </div>
    </footer>
  );
}
