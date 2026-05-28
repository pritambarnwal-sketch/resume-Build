import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BARS = [
  { num: '01', width: 'w-20', color: '#6366f1' },
  { num: '02', width: 'w-36', color: '#818cf8' },
  { num: '03', width: 'w-52', color: '#a78bfa' },
  { num: '04', width: 'w-64', color: '#c084fc' },
  { num: '05', width: 'w-56', color: '#e879f9' },
  { num: '06', width: 'w-44', color: '#f472b6' },
  { num: '07', width: 'w-32', color: '#fb7185' },
  { num: '08', width: 'w-24', color: '#fb923c' },
  { num: '09', width: 'w-16', color: '#fbbf24' },
];

const NAV_LINKS = [
  { label: 'Templates', href: '#templates' },
  { label: 'Examples', href: '#examples' },
  { label: 'Features', href: '#features' },
  { label: 'Docs', href: '#docs' },
];

const TRUST_ITEMS = [
  'No credit card required',
  'Export PDF, LaTeX, or web',
  'Public share link at /p/{shareId}',
];

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.5, ease },
  }),
};

function CornerBrackets() {
  const base = 'absolute w-3.5 h-3.5 pointer-events-none';
  const stroke = 'border-white/25';
  return (
    <>
      <span className={`${base} ${stroke} top-0 left-0 border-t border-l`} />
      <span className={`${base} ${stroke} top-0 right-0 border-t border-r`} />
      <span className={`${base} ${stroke} bottom-0 left-0 border-b border-l`} />
      <span className={`${base} ${stroke} bottom-0 right-0 border-b border-r`} />
    </>
  );
}

function CmdGlyph({ className = '' }) {
  return <span className={className} aria-hidden="true">⌘</span>;
}

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-[#0a0e1a] text-white font-sans antialiased selection:bg-white/15 selection:text-white"
      style={{ fontFeatureSettings: '"ss01", "cv11"' }}
    >
      {/* Background: faint grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      {/* Background: radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* Sticky top nav */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0a0e1a]/70 backdrop-blur-lg border-b border-white/[0.14]'
            : 'border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <a href="/" className="text-[15px] font-medium tracking-tight text-white inline-flex items-center gap-2">
            <CmdGlyph className="text-white/80" /> GenC Dossier
          </a>
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-normal text-white/65">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="/login" className="hidden sm:inline text-[13px] text-white/65 hover:text-white transition-colors">
              Sign in
            </a>
            <a
              href="/signup"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[13px] font-medium hover:bg-white/90 transition-colors"
            >
              Start free <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main hero box */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 pt-28 sm:pt-32 pb-20">
        <div className="relative pt-10 pb-12">
          <CornerBrackets />

          {/* Announcement pill */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-12 flex justify-center"
          >
            <a
              href="#sample"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[13px] text-white/70 hover:text-white hover:border-white/15 transition-colors backdrop-blur-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" aria-hidden="true" />
              Now with one-click LaTeX export —{' '}
              <span className="text-white underline underline-offset-2 decoration-white/30 group-hover:decoration-white/70">
                see a sample dossier
              </span>
            </a>
          </motion.div>

          {/* Two-column grid */}
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-8 items-center">
            {/* LEFT */}
            <div>
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={1}
                className="font-medium text-white"
                style={{
                  fontSize: 'clamp(40px, 6vw, 64px)',
                  lineHeight: 1.02,
                  letterSpacing: '-0.02em',
                }}
              >
                Your dossier,
                <br />
                <span className="text-white/45">in nine steps.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={2}
                className="mt-6 text-base text-white/60 max-w-sm leading-relaxed"
              >
                A polished resume and shareable portfolio for GenC trainees. Export to PDF, LaTeX, or web in one click.
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={3}
                className="mt-8 flex items-center gap-3 flex-wrap"
              >
                <a
                  href="/signup"
                  className="group inline-flex items-center gap-2 pl-1.5 pr-5 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[14px] font-medium hover:bg-white/90 transition-colors"
                >
                  <span
                    className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-md bg-[#0a0e1a] text-white text-[11px]"
                    aria-hidden="true"
                  >
                    ⌘
                  </span>
                  Start building
                </a>
                <a
                  href="#templates"
                  className="text-[14px] text-white/85 hover:text-white transition-colors"
                >
                  Explore templates
                </a>
              </motion.div>
            </div>

            {/* RIGHT — decorative bars composition */}
            <div className="relative w-[70%] mx-auto md:mx-0 md:w-auto md:max-w-[440px] md:ml-auto md:justify-self-end">
              {/* Ambient halo behind the composition */}
              <div
                className="absolute -inset-10 pointer-events-none blur-3xl opacity-40"
                style={{
                  background:
                    'radial-gradient(circle at 70% 50%, rgba(192, 132, 252, 0.45), transparent 60%), radial-gradient(circle at 90% 70%, rgba(251, 146, 60, 0.35), transparent 55%), radial-gradient(circle at 60% 30%, rgba(99, 102, 241, 0.4), transparent 60%)',
                }}
              />

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={4}
                className="relative mb-3 flex justify-end"
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-white/30">
                  9 STEPS · 1 DOSSIER
                </span>
              </motion.div>

              <div className="relative flex flex-col items-end gap-2.5">
                {BARS.map((b, i) => (
                  <div key={b.num} className="flex items-center gap-3 justify-end">
                    <span className="font-mono text-[11px] text-white/35 w-10 text-right tabular-nums">
                      {b.num}
                    </span>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{
                        scaleX: 1,
                        opacity: [1, 0.78, 1],
                      }}
                      transition={{
                        scaleX: {
                          delay: 0.45 + i * 0.06,
                          duration: 0.4,
                          ease,
                        },
                        opacity: {
                          delay: 1.4,
                          duration: 0.8,
                          times: [0, 0.5, 1],
                          repeat: Infinity,
                          repeatDelay: 6,
                          ease,
                        },
                      }}
                      className={`relative h-4 rounded ${b.width}`}
                      style={{
                        background: `linear-gradient(90deg, ${b.color}cc 0%, ${b.color} 35%, ${b.color} 70%, #ffffff33 100%), ${b.color}`,
                        boxShadow: `0 0 0 1px ${b.color}33, 0 0 28px ${b.color}66, 0 0 8px ${b.color}cc`,
                        transformOrigin: 'right',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={6}
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/50"
        >
          {TRUST_ITEMS.map((t) => (
            <span key={t} className="inline-flex items-center gap-2">
              <svg
                className="w-3.5 h-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4ade80"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
