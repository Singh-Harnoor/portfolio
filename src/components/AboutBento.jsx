import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Cpu, Database, Globe2, Quote } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PILLARS = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Real-time emotion-aware NLP assistants, predictive ML pipelines, and live LLM orchestration.',
    accent: 'text-[#DCEEFB]',
  },
  {
    icon: Code2,
    title: 'Full-Stack & Mobile',
    desc: 'Cross-platform Flutter, Ionic, Angular, Vue, React, Java REST APIs, and Neo4j graph backends.',
    accent: 'text-[#E5C07B]',
  },
  {
    icon: Cpu,
    title: 'Embedded & Hardware',
    desc: 'BeagleBone AI IoT automation, Dragon 12 assembly microcontrollers, RISC-V, and Verilog.',
    accent: 'text-emerald-300',
  },
  {
    icon: Database,
    title: 'Big Data & Automation',
    desc: 'Statistical modeling, SQL & Neo4j databases, Selenium browser automation, and cloud-ready workflows.',
    accent: 'text-rose-300',
  },
];

export default function AboutBento() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5C07B]">
              01 · About
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
              Who is{' '}
              <span className="font-serif font-normal italic text-[#E5C07B]">
                Harnoor?
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Working across artificial intelligence, big data science, and
            full-stack software engineering.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Narrative Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C07B]/25 bg-[#E5C07B]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F7ECE0]">
              Background
            </div>
            <p className="mt-6 text-xl font-medium leading-relaxed text-[#F5F3EE] sm:text-2xl">
              {PROFILE.intro}
            </p>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              {PROFILE.story}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5 border-t border-white/[0.08] pt-6">
              {[
                'Computer Science',
                'AI & ML Engineering',
                'Big Data Science',
                'Full-Stack & Embedded',
                'Selenium Automation',
                'Public Speaking (SIBOS)',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Stack: Manifesto Quote + Global Footprint */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="relative overflow-hidden rounded-3xl border border-[#E5C07B]/35 bg-gradient-to-br from-[#610918]/80 via-[#190C16] to-[#080C17] p-7 shadow-[inset_0_1px_0_rgba(247,231,194,0.22)] sm:p-8"
            >
              <Quote className="h-8 w-8 text-[#E5C07B]/75" />
              <blockquote className="mt-4 font-serif text-3xl italic leading-snug text-[#F7F5F0] sm:text-4xl">
                {PROFILE.quote}
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#E5C07B]/70" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5C07B]">
                  Harnoor Singh
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="glass-panel flex flex-1 flex-col justify-between rounded-3xl p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Where I&apos;ve Worked
                </span>
                <Globe2 className="h-5 w-5 text-[#DCEEFB]" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#DCEEFB]">
                    North America
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-[#F7F5F0]">
                    Toronto, CA
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    York University · SIBOS · New Circles
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#E5C07B]">
                    Europe
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-[#F7F5F0]">
                    Warsaw &amp; Enschede
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Kozminski University · University of Twente
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom 4 Craft Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon className={`h-5 w-5 ${pillar.accent}`} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#F5F3EE]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
