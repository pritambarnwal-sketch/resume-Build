import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import ThemeToggle from '../components/ThemeToggle';

const useScrollReveal = (options = {}) => {
  const [ref, setRef] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px', ...options }
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  return [setRef, isVisible];
};

const useCountUp = (end, duration, isVisible) => {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, isVisible]);
  return count;
};

const useHeaderScroll = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return scrolled;
};

/** Animated step-cycler: walks through 4 real builder steps every ~3.5s. */
const BUILDER_STEPS = [
  { idx: 1, total: 9, label: 'Profile', render: ProfileStep },
  { idx: 3, total: 9, label: 'Technical Skills', render: SkillsStep },
  { idx: 4, total: 9, label: 'Capstone', render: CapstoneStep },
  { idx: 9, total: 9, label: 'Templates', render: TemplatesStep },
];

function FieldLabel({ children }) {
  return (
    <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
      {children}
    </label>
  );
}

function Chip({ children, dashed = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium ${
        dashed
          ? 'border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
          : 'bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
      }`}
    >
      {children}
    </span>
  );
}

function ActiveInput({ children }) {
  return (
    <div className="w-full px-3 py-2 rounded-md border border-sky-300 dark:border-sky-500/40 bg-sky-50/40 dark:bg-sky-500/5 text-sm text-slate-900 dark:text-white font-medium ring-2 ring-sky-100 dark:ring-sky-500/20">
      {children}
      <span className="ml-0.5 inline-block w-px h-3 bg-sky-600 dark:bg-sky-400 align-middle animate-pulse" />
    </div>
  );
}

function StaticInput({ children, mono = false }) {
  return (
    <div className={`w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 text-sm text-slate-700 dark:text-slate-300 ${mono ? 'font-mono text-[12px]' : ''}`}>
      {children}
    </div>
  );
}

function ProfileStep() {
  return (
    <>
      <div>
        <FieldLabel>Full name</FieldLabel>
        <ActiveInput>Aria Sharma</ActiveInput>
      </div>
      <div className="mt-3">
        <FieldLabel>Role · Track</FieldLabel>
        <StaticInput>Full-Stack Engineer · GenC</StaticInput>
      </div>
      <div className="mt-3">
        <FieldLabel>Profile photo</FieldLabel>
        <div className="flex items-center gap-3 p-2.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold">
            AS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-slate-900 dark:text-white truncate">aria-sharma.jpg</p>
            <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">240 × 240 · uploaded</p>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            Done
          </span>
        </div>
      </div>
    </>
  );
}

function SkillsStep() {
  const groups = [
    { name: 'Programming', items: ['React', 'TypeScript', 'Python', 'Java'] },
    { name: 'Full stack', items: ['FastAPI', 'Node.js', 'PostgreSQL'] },
    { name: 'Tools', items: ['Git', 'Docker', 'AWS'] },
  ];
  return (
    <>
      {groups.map((g, i) => (
        <div key={g.name} className={i > 0 ? 'mt-3' : ''}>
          <FieldLabel>{g.name}</FieldLabel>
          <div className="flex flex-wrap gap-1.5">
            {g.items.map((s) => (
              <Chip key={s}>
                {s}
                <svg className="w-2.5 h-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Chip>
            ))}
            <Chip dashed>
              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
              </svg>
              Add
            </Chip>
          </div>
        </div>
      ))}
    </>
  );
}

function CapstoneStep() {
  return (
    <>
      <div>
        <FieldLabel>Project title</FieldLabel>
        <ActiveInput>Smart Inventory Optimizer</ActiveInput>
      </div>
      <div className="mt-3">
        <FieldLabel>Tech stack</FieldLabel>
        <div className="flex flex-wrap gap-1.5">
          {['React', 'FastAPI', 'PostgreSQL', 'AWS'].map((t) => (
            <Chip key={t}>
              {t}
              <svg className="w-2.5 h-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Chip>
          ))}
          <Chip dashed>
            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
            Add
          </Chip>
        </div>
      </div>
      <div className="mt-3">
        <FieldLabel>Responsibilities</FieldLabel>
        <ul className="space-y-1.5">
          {[
            'Built forecasting engine using gradient boosting',
            'Deployed to 12 warehouses across India',
            'Reduced stock-out events by 38% in 90 days',
          ].map((r) => (
            <li key={r} className="flex items-start gap-2 text-[11px] text-slate-700 dark:text-slate-300 leading-snug">
              <svg className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {r}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function TemplatesStep() {
  const templates = [
    { n: 'Classic', accent: 'bg-sky-500', selected: false },
    { n: 'Modern', accent: 'bg-indigo-500', selected: true },
    { n: 'Executive', accent: 'bg-slate-700 dark:bg-slate-500', selected: false },
  ];
  return (
    <>
      <div>
        <FieldLabel>Resume layout</FieldLabel>
        <div className="grid grid-cols-3 gap-2">
          {templates.map((t) => (
            <div
              key={t.n}
              className={`relative rounded-lg overflow-hidden border ${
                t.selected
                  ? 'border-sky-400 ring-2 ring-sky-100 dark:ring-sky-500/20 shadow-md'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className={`h-1.5 ${t.accent}`} />
              <div className="aspect-[3/4] p-2 bg-white dark:bg-slate-800/40 flex flex-col gap-1">
                <div className="h-1 rounded-full bg-slate-700 dark:bg-slate-300 w-2/3" />
                <div className="h-0.5 rounded-full bg-slate-300 dark:bg-slate-600 w-2/5 mb-1" />
                <div className="space-y-0.5">
                  <div className="h-0.5 rounded-full bg-slate-200 dark:bg-slate-700 w-full" />
                  <div className="h-0.5 rounded-full bg-slate-200 dark:bg-slate-700 w-4/5" />
                  <div className="h-0.5 rounded-full bg-slate-200 dark:bg-slate-700 w-3/4" />
                </div>
              </div>
              {t.selected && (
                <span className="absolute top-1.5 right-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-sky-500 text-white">
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
              )}
              <p className="px-1.5 py-1 border-t border-slate-100 dark:border-slate-700 text-[8px] font-mono text-center text-slate-500 dark:text-slate-400">{t.n}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3">
        <FieldLabel>Export format</FieldLabel>
        <div className="flex flex-wrap gap-1.5">
          <Chip>PDF</Chip>
          <Chip>LaTeX</Chip>
          <Chip>Live URL</Chip>
        </div>
      </div>
    </>
  );
}

function DossierPreview() {
  const [activeIdx, setActiveIdx] = useState(2); // start on Capstone (most filled visual)
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % BUILDER_STEPS.length);
    }, 3500);
    return () => clearInterval(id);
  }, [paused]);

  const step = BUILDER_STEPS[activeIdx];
  const StepBody = step.render;

  return (
    <div
      className="relative w-full max-w-md mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Floating badge */}
      <div className="absolute -top-3 left-6 z-30 px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold tracking-widest uppercase shadow-md">
        Builder
      </div>

      <div className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 overflow-hidden">
        {/* Top chrome */}
        <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
              Step {step.idx} / {step.total}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              SAVED
            </span>
          </div>
        </div>

        {/* Step progress bar with smooth fill */}
        <div className="px-5 pt-3">
          <div className="flex items-center gap-1">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                  i < step.idx ? 'bg-sky-500' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Body — cycles. Fixed min-height to prevent jumping. */}
        <div className="px-5 pt-5 pb-5 min-h-[300px]">
          <p className="text-[10px] font-bold tracking-widest text-sky-600 dark:text-sky-400 uppercase">
            Section · {step.label}
          </p>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight mt-1 mb-4">
            {step.label === 'Capstone' ? 'Capstone project' : step.label === 'Technical Skills' ? 'Technical skills' : step.label === 'Templates' ? 'Choose template' : 'Profile information'}
          </h3>

          {/* Animated step content */}
          <div key={activeIdx} className="animate-fade-in-up">
            <StepBody />
          </div>
        </div>

        {/* Footer with nav + cycle indicator dots */}
        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {BUILDER_STEPS.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeIdx ? 'w-5 bg-slate-900 dark:bg-white' : 'w-1.5 bg-slate-300 dark:bg-slate-600'
                }`}
              />
            ))}
          </div>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold shadow-md">
            Save &amp; continue
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [heroRef, heroVisible] = useScrollReveal();
  const [aboutRef, aboutVisible] = useScrollReveal();
  const [whyRef, whyVisible] = useScrollReveal();
  const [statsRef, statsVisible] = useScrollReveal();
  const [stepsRef, stepsVisible] = useScrollReveal();
  const scrolled = useHeaderScroll();
  const heroContainerRef = useRef(null);

  const stats1 = useCountUp(5000, 1500, statsVisible);
  const stats2 = useCountUp(50, 1200, statsVisible);
  const stats3 = useCountUp(98, 1000, statsVisible);

  useEffect(() => {
    const el = heroContainerRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, []);

  const steps = [
    {
      num: '01',
      title: 'Create your profile',
      desc: 'Enter your information, education, skills, and project work in a guided builder.',
    },
    {
      num: '02',
      title: 'Choose a template',
      desc: 'Select a professionally designed resume layout and complementary web portfolio.',
    },
    {
      num: '03',
      title: 'Export and share',
      desc: 'Download a print-ready PDF or LaTeX source. Share your portfolio with a single link.',
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-200">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-lg border-b border-slate-200/80 dark:border-slate-800/80'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-md bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-900 font-bold text-sm">
              G
            </span>
            <span className="font-display font-semibold text-[15px] tracking-tight text-slate-900 dark:text-white">
              GenC Dossier
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors">How it works</a>
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About</a>
          </nav>
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Link
              to="/login"
              className="hidden sm:inline-flex px-3.5 py-2 rounded-md text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Get started
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        ref={(node) => {
          heroRef(node);
          heroContainerRef.current = node;
        }}
        className="relative overflow-hidden bg-white dark:bg-slate-950"
      >
        {/* Subtle single-tone background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] rounded-full bg-sky-100/60 dark:bg-sky-500/10 blur-3xl" />
        </div>
        {/* Grid */}
        <div className="absolute inset-0 bg-grid-light dark:bg-grid opacity-40 pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        {/* Spotlight */}
        <div className="absolute inset-0 spotlight pointer-events-none opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20 sm:pt-28 sm:pb-28">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Copy */}
            <div
              className={`lg:col-span-7 transition-all duration-1000 ease-out ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 backdrop-blur text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-300 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                Built for Cognizant GenC trainees
              </div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[5rem] font-bold leading-[1.02] tracking-[-0.02em] text-slate-900 dark:text-white">
                A professional dossier,
                <span className="block text-slate-400 dark:text-slate-500">ready in minutes.</span>
              </h1>
              <p className="mt-7 text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                Build a polished resume and portfolio, choose a template, and export to PDF or LaTeX—everything
                you need to present your work to reviewers, mentors, and recruiters.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/signup"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold shadow-sm hover:opacity-90 transition-opacity"
                >
                  Start building
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-semibold hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                >
                  Learn more
                </a>
              </div>
              {/* Trust line */}
              <div className="mt-12 flex items-center gap-6 text-xs text-slate-500 dark:text-slate-500">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">Export PDF or LaTeX</span>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div
              className={`lg:col-span-5 transition-all duration-1000 delay-200 ease-out ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <DossierPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Stats — sober inline strip */}
      <section ref={statsRef} className="relative bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-4 transition-all duration-700 ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {[
            { v: `${stats1.toLocaleString()}+`, l: 'Dossiers created' },
            { v: `${stats2}+`, l: 'Resume and portfolio templates' },
            { v: `${stats3}%`, l: 'Trainee satisfaction rating' },
          ].map((s) => (
            <div key={s.l} className="flex flex-col sm:items-center sm:text-center">
              <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                {s.v}
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" ref={stepsRef} className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className={`max-w-2xl mb-16 transition-all duration-700 ${
              stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="text-xs font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase mb-4">How it works</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.05]">
              Three steps from blank page to published dossier.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`relative p-8 sm:p-10 bg-white dark:bg-slate-900 transition-all duration-700 ${
                  stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: stepsVisible ? `${i * 80}ms` : '0ms' }}
              >
                <div className="flex items-baseline gap-4 mb-5">
                  <span className="font-display text-2xl font-bold text-slate-300 dark:text-slate-700 tabular-nums">{step.num}</span>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" ref={aboutRef} className="py-24 sm:py-32 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center transition-all duration-700 ${
              aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase mb-4">About</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.05] mb-7">
                Built for the next generation of professionals.
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                GenC Dossier Generator helps trainees build polished portfolios that stand out. Whether you are
                preparing for placements, applying to programs, or showcasing achievements—the workflow is
                designed for clarity and speed.
              </p>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-9">
                A professional resume builder fused with customizable web portfolio templates. Export to LaTeX,
                share a public link, and let your work speak for itself.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:opacity-90 transition-opacity"
              >
                Get started
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            {/* Browser mockup with controlled vibrancy */}
            <div className="relative">
              {/* Soft halo behind device */}
              <div className="absolute -inset-6 bg-gradient-to-br from-sky-100/60 via-indigo-100/40 to-fuchsia-100/30 dark:from-sky-500/10 dark:via-indigo-500/10 dark:to-fuchsia-500/10 blur-2xl rounded-[2rem] pointer-events-none" />

              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-2 shadow-2xl shadow-slate-900/25">
                <div className="rounded-xl bg-white dark:bg-slate-950 overflow-hidden">
                  {/* Browser chrome */}
                  <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                    </div>
                    <div className="flex-1 px-3 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 text-center">
                      genc-dossier.app/p/aria-sharma
                    </div>
                  </div>
                  <div className="p-7">
                    {/* Live pill */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 mb-4">
                      <span className="relative flex w-1.5 h-1.5">
                        <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                        <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      </span>
                      <span className="text-[10px] font-bold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">Portfolio · Live</span>
                    </div>

                    {/* Name row with gradient avatar */}
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-500/25">
                        AS
                      </div>
                      <div>
                        <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">Aria Sharma</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Full-Stack Engineer · GenC</p>
                      </div>
                    </div>

                    {/* Project tiles with restrained color tints */}
                    <div className="mt-6 grid grid-cols-3 gap-2">
                      {[
                        { tint: 'from-sky-50 to-indigo-50 dark:from-sky-500/10 dark:to-indigo-500/10', bar: 'bg-sky-500', label: 'API' },
                        { tint: 'from-fuchsia-50 to-pink-50 dark:from-fuchsia-500/10 dark:to-pink-500/10', bar: 'bg-fuchsia-500', label: 'UI' },
                        { tint: 'from-emerald-50 to-teal-50 dark:from-emerald-500/10 dark:to-teal-500/10', bar: 'bg-emerald-500', label: 'ML' },
                      ].map((p) => (
                        <div key={p.label} className={`aspect-[4/3] rounded-lg bg-gradient-to-br ${p.tint} border border-slate-200/70 dark:border-slate-700/60 p-2 flex flex-col justify-between`}>
                          <div className={`h-1 w-6 rounded-full ${p.bar} opacity-80`} />
                          <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 tracking-wider">{p.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bio lines */}
                    <div className="mt-5 space-y-1.5">
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 w-full" />
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 w-5/6" />
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 w-3/4" />
                    </div>

                    {/* CTA row */}
                    <div className="mt-5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                        Last updated · today
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                        View resume
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features bento */}
      <section id="features" ref={whyRef} className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light dark:bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className={`max-w-2xl mb-14 transition-all duration-700 ${
              whyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="text-xs font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase mb-4">Workflow</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.05]">
              Built. Rendered.{' '}
              <span className="text-slate-400 dark:text-slate-500">Shared.</span>
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              A nine-section builder that validates as you go, a profile photo that ports to every layout,
              and a public link anyone can open.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5 auto-rows-[minmax(220px,auto)]">
            {/* Tile — Smart builder */}
            <div
              className={`md:col-span-2 relative overflow-hidden p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-700 delay-75 ${
                whyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-slate-400 dark:text-slate-500 uppercase">F.01</p>
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  SAVED
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">Nine-section dossier</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                Profile, education, skills, capstone, achievements, volunteering, sports, and strengths—each section validated as you go.
              </p>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">Step 6 / 9</span>
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">67%</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${i < 6 ? 'bg-sky-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Tile — Profile photo (NEW) */}
            <div
              className={`md:col-span-2 relative overflow-hidden p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-700 delay-150 ${
                whyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-slate-400 dark:text-slate-500 uppercase">F.02</p>
                <span className="text-[10px] font-bold tracking-wide text-slate-400 dark:text-slate-500">AUTO RESIZED</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">One photo, every template</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                Upload once. Auto-resized and rendered consistently across every resume layout and web portfolio.
              </p>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 p-3 flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/30">
                    AS
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">aria-sharma.jpg</p>
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">240 × 240 · 38 KB</p>
                </div>
              </div>
            </div>

            {/* Tile — One-link sharing */}
            <div
              className={`md:col-span-2 relative overflow-hidden p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-700 delay-200 ${
                whyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-slate-400 dark:text-slate-500 uppercase">F.03</p>
                <span className="text-[10px] font-bold tracking-wide text-slate-400 dark:text-slate-500">PUBLIC</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">Public dossier URL</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                Every dossier gets a unique share link. Reviewers open it directly—no account, no install, no PDF attachment.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                  <svg className="w-3 h-3 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  <span className="truncate">genc.app/p/x9k2a8</span>
                  <span className="ml-auto px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[9px] font-bold text-slate-500 dark:text-slate-400">COPY</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Live
                  </span>
                  <span>·</span>
                  <span>SSL secured</span>
                  <span>·</span>
                  <span>No auth needed</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32 relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-sky-500/15 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            Ready to build your dossier?
          </h2>
          <p className="mt-5 text-lg text-slate-400 max-w-xl mx-auto">
            Join GenC trainees creating polished portfolios for placements, programs, and beyond.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/signup"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-white text-slate-900 font-semibold hover:opacity-90 transition-opacity"
            >
              Get started
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-white/15 text-white font-semibold hover:bg-white/5 transition-colors"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-7 rounded-md bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-900 font-bold text-xs">G</span>
              <span className="font-display font-semibold text-slate-900 dark:text-white">GenC Dossier</span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs">
              Professional dossier builder for Cognizant GenC trainees.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-3">Product</p>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors">How it works</a>
              <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</a>
              <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About</a>
            </nav>
          </div>
          <div>
            <p className="text-xs font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-3">Account</p>
            <nav className="flex flex-col gap-2 text-sm">
              <Link to="/login" className="hover:text-slate-900 dark:hover:text-white transition-colors">Sign in</Link>
              <Link to="/signup" className="hover:text-slate-900 dark:hover:text-white transition-colors">Create account</Link>
            </nav>
          </div>
        </div>
        <div className="border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} GenC Dossier. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
