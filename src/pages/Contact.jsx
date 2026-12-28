import { useEffect, useState } from 'react';
import { Instagram, XMark, Mail, ArrowUpRight, ArrowRight } from '../components/Icons';
import FadeIn from '../components/FadeIn';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', handle: '@wxves9', link: 'https://instagram.com/wxves9' },
  { icon: XMark, label: 'X', handle: '@wxves9', link: 'https://x.com/wxves9' },
  { icon: Mail, label: 'Email', handle: 'hello@wxves9.com', link: 'mailto:hello@wxves9.com' },
];

const fieldClass =
  'w-full bg-transparent border-b hairline py-3 text-bone placeholder:text-smear focus:outline-none focus:border-bone transition-colors duration-300';

const Field = ({ label, ...props }) => (
  <label className="block">
    <span className="kicker">{label}</span>
    <input {...props} className={fieldClass} />
  </label>
);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'contact — wxves9';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name || 'the web'} — wxves9`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:hello@wxves9.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="pt-28 md:pt-36 pb-40 px-6 md:px-10 min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <FadeIn>
          <div className="pb-10 border-b hairline mb-12 md:mb-16">
            <p className="kicker mb-4">contact</p>
            <h1 className="font-display headline-silver text-7xl md:text-9xl leading-[0.8]">
              say hello
            </h1>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-12 gap-12 md:gap-10">
          {/* Direct links */}
          <div className="md:col-span-5">
            <FadeIn>
              <a
                href="mailto:hello@wxves9.com"
                className="group inline-flex items-baseline gap-3 font-display text-4xl md:text-5xl text-bone hover:text-bone/70 transition-colors break-all"
              >
                hello@wxves9.com
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-ash group-hover:text-bone group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                />
              </a>
            </FadeIn>

            <FadeIn delay={120}>
              <div className="mt-12 border-t hairline">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-5 border-b hairline text-ash hover:text-bone transition-colors duration-300"
                  >
                    <social.icon size={17} className="shrink-0" />
                    <span className="font-mono-custom text-[11px] uppercase tracking-[0.28em] w-24">
                      {social.label}
                    </span>
                    <span className="font-mono-custom text-[12px] text-ash group-hover:text-bone flex-1 truncate">
                      {social.handle}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 opacity-40 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
                    />
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Form */}
          <div className="md:col-span-6 md:col-start-7">
            <FadeIn delay={80}>
              <form onSubmit={handleSubmit} className="space-y-9">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-9">
                  <Field
                    label="name"
                    type="text"
                    required
                    placeholder="your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <Field
                    label="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <label className="block">
                  <span className="kicker">message</span>
                  <textarea
                    required
                    rows={5}
                    placeholder="write here"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${fieldClass} resize-none`}
                  />
                </label>
                <div className="flex items-center gap-5 pt-2">
                  <button type="submit" className="btn">
                    send
                    <ArrowRight size={14} />
                  </button>
                  {sent && (
                    <span className="font-mono-custom text-[10px] uppercase tracking-[0.24em] text-ash">
                      opening your mail app…
                    </span>
                  )}
                </div>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
