import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Snowflake, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'aios', label: 'AIos' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

/**
 * Delicate frosted snow-cap & translucent crystal icicles along the header edge
 * (inspired by modern winter iced-bar UI polish).
 */
function GeminiIcedRim({ position = 'bottom' }) {
  if (position === 'top-cap') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[12px] w-full"
      >
        <defs>
          <linearGradient id="snowCapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#E6F4FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#CFE8FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1200,0 L1200,6 C1155,11 1120,4 1075,8 C1025,13 980,5 930,9 C880,12 835,4 785,8 C735,12 690,5 640,9 C590,13 545,4 495,8 C445,12 400,5 350,9 C300,13 255,4 205,8 C155,12 110,5 60,9 C30,11 12,7 0,6 Z"
          fill="url(#snowCapGrad)"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 22"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-4 -bottom-[14px] z-20 h-[15px] w-[calc(100%-2rem)] drop-shadow-[0_3px_6px_rgba(186,230,255,0.28)]"
    >
      <defs>
        <linearGradient id="icicleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5FBFF" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#CBE8FF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#9ED4FF" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {/* Frosted glassy icicle fringe with gentle varied lengths */}
      <path
        d="M0,0 L1200,0 L1200,2
           C1186,3 1180,10 1176,12 C1172,10 1168,3 1152,2
           C1130,2 1122,7 1118,9 C1114,7 1106,2 1085,2
           C1058,3 1052,15 1047,18 C1042,15 1037,3 1018,2
           C990,2 984,9 979,11 C974,9 968,2 940,2
           C910,3 904,13 899,16 C894,13 888,3 866,2
           C832,2 825,8 820,10 C815,8 808,2 780,2
           C752,3 746,16 741,19 C736,16 730,3 708,2
           C674,2 666,9 661,11 C656,9 648,2 618,2
           C590,3 584,13 579,15 C574,13 568,3 546,2
           C512,2 504,11 499,14 C494,11 486,2 456,2
           C426,3 420,17 415,20 C410,17 404,3 382,2
           C352,2 345,8 340,10 C335,8 328,2 298,2
           C270,3 264,14 259,16 C254,14 248,3 226,2
           C194,2 186,9 181,11 C176,9 168,2 138,2
           C112,3 106,15 101,18 C96,15 90,3 68,2
           C42,2 35,9 30,11 C25,9 18,3 0,2 Z"
        fill="url(#icicleGrad)"
      />
    </svg>
  );
}

/**
 * Tiny, delicate snowfall confined strictly inside the iced top bar / navbar surface.
 */
function IcedBarSnow({ enabled = true, density = 42 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!enabled) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animId;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const flakes = Array.from({ length: density }, () => ({
      x: Math.random() * Math.max(width, 400),
      y: Math.random() * Math.max(height, 40),
      r: Math.random() * 0.95 + 0.45,
      vy: Math.random() * 0.34 + 0.16,
      vx: Math.random() * 0.18 + 0.04,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.55 + 0.32,
    }));

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.025;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!prefersReducedMotion) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(t + f.phase) * 0.16;

          if (f.y > height + 2) {
            f.y = -2;
            f.x = Math.random() * width;
          }
          if (f.x > width + 2) f.x = -2;
          if (f.x < -2) f.x = width + 2;
        }

        const edgeFade = f.y > height * 0.72 ? (height - f.y) / (height * 0.28) : 1;
        const opacity = Math.max(0, f.alpha * Math.min(1, edgeFade));

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 250, 255, ${opacity})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [enabled, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

export default function Navbar({ flurriesEnabled, onToggleFlurries }) {
  const [activeSection, setActiveSection] = useState('top');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showHolidayBar, setShowHolidayBar] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const tracked = [...NAV_ITEMS, { id: 'contact', label: 'Contact' }];
      const offsets = tracked.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: el.getBoundingClientRect().top };
      });
      const current = offsets
        .filter((o) => o.top <= 200)
        .sort((a, b) => b.top - a.top)[0];
      setActiveSection(current ? current.id : 'top');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Deep wine-red holiday top bar with frosted snow glaze & micro-snowfall */}
      {showHolidayBar && (
        <div className="iced-top-ribbon relative overflow-hidden px-8 py-2 text-center">
          <IcedBarSnow enabled={flurriesEnabled} density={44} />

          {/* Frosted crystal rim across top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#DCEEFB]/25 via-white/80 to-[#DCEEFB]/25"
          />

          <p className="relative z-10 font-mono text-[10px] font-medium tracking-[0.22em] text-[#FFF6F2] drop-shadow-[0_1px_6px_rgba(32,3,10,0.85)] sm:text-[11px]">
            <span className="text-[#E5C07B]">❄</span>{' '}
            WISHING YOU A WARM &amp; JOYFUL HOLIDAY SEASON · WINTER 2026{' '}
            <span className="text-[#E5C07B]">❄</span>
          </p>

          <button
            type="button"
            onClick={() => setShowHolidayBar(false)}
            aria-label="Dismiss holiday banner"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded p-1 text-[#FFE4E6]/75 transition-colors hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Crystalline ice-to-gold hairline scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#E6F4FF] via-[#FFFFFF] to-[#E5C07B]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-3.5 sm:px-6 lg:px-8">
        <div className="relative">
          <nav
            aria-label="Primary navigation"
            className={`iced-navbar relative overflow-hidden flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
              scrolled ? 'shadow-[0_24px_60px_-20px_rgba(24,2,8,0.95)]' : ''
            }`}
          >
            {/* Tiny snowfall drifting inside the deep wine-red iced navbar */}
            <IcedBarSnow enabled={flurriesEnabled} density={34} />

            {/* Soft frosted snow-cap drape along the top inside lip */}
            <GeminiIcedRim position="top-cap" />

            {/* Brand Monogram */}
            <a
              href="#top"
              className="group relative z-10 flex items-center gap-3 focus:outline-none"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5E1BE]/45 bg-gradient-to-br from-white/20 via-[#5E0A1B] to-transparent font-display text-sm font-extrabold tracking-tighter text-[#FFF8F4] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-colors group-hover:border-[#E5C07B] group-hover:text-[#E5C07B]">
                N
              </span>
              <div className="flex flex-col">
                <span className="font-display text-sm font-bold tracking-[0.22em] text-[#FFF8F4]">
                  {PROFILE.monogram}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2D5D9]">
                  Harnoor Singh
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <div className="relative z-10 hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-[#F6DCE0]/85 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-[#EAF6FF]/35 bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="relative z-10 hidden items-center gap-2.5 lg:flex">
              <button
                type="button"
                onClick={onToggleFlurries}
                title={flurriesEnabled ? 'Pause snow' : 'Enable snow'}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 font-mono text-xs transition-all ${
                  flurriesEnabled
                    ? 'border-[#E6F4FF]/40 bg-[#E6F4FF]/15 text-[#F4FAFF] hover:border-[#E6F4FF]/70'
                    : 'border-white/15 bg-black/20 text-[#F2D5D9]/75 hover:text-white'
                }`}
              >
                <Snowflake
                  className={`h-3.5 w-3.5 ${flurriesEnabled ? 'text-[#E6F4FF]' : 'text-[#F2D5D9]/60'}`}
                />
                {flurriesEnabled ? 'Snow' : 'Calm'}
              </button>

              <a
                href={PROFILE.aiosUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#E5C07B]/50 bg-[#E5C07B]/15 px-3.5 py-2 font-mono text-xs font-medium text-[#FCE6B5] transition-all hover:border-[#E5C07B]/85 hover:bg-[#E5C07B]/25"
              >
                AIos Live
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="#contact"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  activeSection === 'contact'
                    ? 'bg-[#E5C07B] text-[#2B040D]'
                    : 'bg-[#FFF8F4] text-[#3A050F] hover:bg-[#E5C07B]'
                }`}
              >
                Let&apos;s Talk
              </a>
            </div>

            {/* Mobile / Tablet Controls */}
            <div className="relative z-10 flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={onToggleFlurries}
                aria-label="Toggle winter snow"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                  flurriesEnabled
                    ? 'border-[#E6F4FF]/40 bg-[#E6F4FF]/15 text-[#F4FAFF]'
                    : 'border-white/15 bg-black/20 text-[#F2D5D9]/75'
                }`}
              >
                <Snowflake className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6F4FF]/25 bg-white/[0.1] text-[#FFF8F4]"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          {/* Subtle frosted crystal icicles clinging gently along the bottom lip */}
          <GeminiIcedRim position="bottom" />
        </div>

        {/* Mobile / Tablet Dropdown */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="iced-navbar mt-3 rounded-2xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#FFF4F6] hover:bg-white/[0.1]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/15 pt-3">
                <a
                  href={PROFILE.aiosUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E5C07B]/50 bg-[#E5C07B]/15 px-3 py-2.5 font-mono text-xs text-[#FCE6B5]"
                >
                  AIos Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-xl bg-[#FFF8F4] px-3 py-2.5 text-xs font-semibold text-[#3A050F]"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}
