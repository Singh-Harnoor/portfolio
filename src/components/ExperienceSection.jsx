import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, TrendingUp } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative pb-12 pt-20 lg:pb-16 lg:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5C07B]">
              04 · Experience
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
              Work{' '}
              <span className="font-serif font-normal italic text-[#E5C07B]">
                Experience
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            From building research software in the Netherlands to teaching web
            design and leading teams in Toronto.
          </p>
        </div>

        {/* Editorial Vertical Timeline */}
        <div className="relative">
          {/* Timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[1px] bg-gradient-to-b from-[#C10016] via-[#E5C07B]/65 to-transparent md:left-6"
          />

          <div className="space-y-7">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Glowing Milestone Node */}
                <span className="absolute left-[11px] top-7 flex h-3 w-3 items-center justify-center md:left-[19px]">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#E5C07B]/35" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E5C07B] shadow-[0_0_12px_#E5C07B]" />
                </span>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                          {item.period}
                        </span>
                        <span className="rounded-lg border border-[#DCEEFB]/25 bg-[#DCEEFB]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#DCEEFB]">
                          {item.type}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#F5F3EE] sm:text-2xl">
                        {item.role}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-400">
                        <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                          <Briefcase className="h-3.5 w-3.5 text-[#E5C07B]" />
                          {item.organization}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                          <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Quantified Impact Badge */}
                    <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-2xl border border-[#E5C07B]/30 bg-[#E5C07B]/10 px-4 py-2 font-mono text-xs font-semibold text-[#E5C07B]">
                      <TrendingUp className="h-4 w-4" />
                      {item.impactMetric}
                    </div>
                  </div>

                  {/* Bullet Achievements */}
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5C07B]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills Used */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-[#050609]/60 px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
