import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Cpu,
  Github,
  Layers,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/portfolioData';

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-36 sm:pt-40 lg:pb-28 lg:pt-44"
    >
      {/* Warm Cartier hearth glow + winter moonlight atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,192,123,0.14)_0%,rgba(193,0,22,0.1)_38%,rgba(147,197,253,0.06)_60%,transparent_76%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C10016] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E11D48]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-200">
                {PROFILE.monogram} · Toronto &amp; Europe
              </span>
              <span className="hidden text-slate-600 sm:inline">|</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5C07B]">
                Open to New Roles
              </span>
            </motion.div>

            {/* Sculpted Display Name */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-7"
            >
              <h1 className="font-display text-[2.15rem] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F3EE] sm:text-6xl lg:text-[4.15rem] xl:text-[4.65rem]">
                HARNOOR
                <span className="block text-gradient-editorial">SINGH</span>
              </h1>
            </motion.div>

            {/* Kinetic Role Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              {PROFILE.roles.map((role, idx) => {
                const active = idx === roleIdx;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setRoleIdx(idx)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-300 ${
                      active
                        ? 'border-[#E5C07B]/55 bg-[#E5C07B]/15 text-[#F7E7C2] shadow-[0_0_24px_-6px_rgba(229,192,123,0.45)]'
                        : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </motion.div>

            {/* Editorial Manifesto Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
            >
              A bridge between{' '}
              <span className="font-serif text-2xl italic text-[#E5C07B] sm:text-[1.7rem]">
                aesthetic
              </span>{' '}
              and{' '}
              <span className="font-serif text-2xl italic text-[#DCEEFB] sm:text-[1.7rem]">
                logic
              </span>{' '}
              — building emotion-aware AI, full-stack apps, and embedded systems
              with an eye for design.
            </motion.p>

            {/* Action Cluster */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#skills"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#F7F5F0] px-6 py-3.5 text-sm font-semibold text-[#060913] transition-all duration-300 hover:bg-[#E5C07B] hover:shadow-[0_12px_40px_-10px_rgba(229,192,123,0.55)]"
              >
                See My Skills
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={PROFILE.aiosUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-2xl border border-[#C10016]/55 bg-gradient-to-r from-[#8C101E]/45 to-[#C10016]/30 px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-[#F7ECE0] transition-all hover:border-[#E5C07B]/70 hover:from-[#A31324]/60 hover:to-[#C10016]/45"
              >
                <Sparkles className="h-4 w-4 text-[#E5C07B]" />
                Try AIos Live
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.socials.github.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-[#F5F3EE]"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.socials.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-[#F5F3EE]"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Editorial Right Column: 3D Avatar Pedestal & Telemetry */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="relative lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
              {/* Top Telemetry Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#E5C07B]" />
                  <span className="font-mono text-xs text-slate-300">
                    noor.profile // winter &apos;26
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C07B]/30 bg-[#C10016]/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F7ECE0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5C07B]" />
                  Online
                </span>
              </div>

              {/* Portrait Pedestal */}
              <div className="relative mt-5 flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[#DCEEFB]/15 bg-[radial-gradient(circle_at_50%_18%,rgba(229,192,123,0.16),rgba(193,0,22,0.08)_40%,rgba(8,12,24,0.96)_76%)] p-6">
                <div
                  aria-hidden="true"
                  className="bg-architectural-grid absolute inset-0 opacity-60"
                />

                {/* Giant subtle watermark behind 3D avatar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-6 select-none text-center font-display text-7xl font-extrabold tracking-[0.22em] text-white/[0.05]"
                >
                  NOOR
                </span>

                {!avatarError ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt="Harnoor Singh 3D Avatar"
                    onError={() => setAvatarError(true)}
                    className="relative z-10 max-h-[300px] w-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 font-display text-4xl font-extrabold text-[#F5F3EE]">
                      NOOR
                    </div>
                    <p className="mt-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
                      Creative Technologist
                    </p>
                  </div>
                )}

                {/* Floating Domain Pills */}
                <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 rounded-xl border border-[#DCEEFB]/20 bg-[#060913]/85 px-3 py-1.5 backdrop-blur-md">
                  <Cpu className="h-3.5 w-3.5 text-[#DCEEFB]" />
                  <span className="font-mono text-[11px] text-slate-200">
                    AI · ML · Embedded
                  </span>
                </div>

                <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-xl border border-[#E5C07B]/30 bg-[#060913]/85 px-3 py-1.5 backdrop-blur-md">
                  <Layers className="h-3.5 w-3.5 text-[#E5C07B]" />
                  <span className="font-mono text-[11px] text-[#E5C07B]">
                    Fashion &amp; UI/UX
                  </span>
                </div>
              </div>

              {/* Bottom Spec Strip */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Base
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 font-medium text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-[#E5C07B]" />
                    Toronto · Enschede
                  </span>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Signature
                  </span>
                  <span className="mt-0.5 block truncate font-medium text-[#E5C07B]">
                    Aesthetic × Logic
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* High-Impact Proof Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-20 lg:grid-cols-5"
        >
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="glass-panel glass-panel-hover rounded-2xl p-5"
            >
              <div className="font-display text-2xl font-extrabold tracking-tight text-[#F5F3EE] sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#E5C07B]">
                {metric.label}
              </div>
              <div className="mt-1 text-xs leading-snug text-zinc-400">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
