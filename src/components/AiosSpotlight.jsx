import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Send,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { AIOS_PRESETS, PROFILE } from '../data/portfolioData';

export default function AiosSpotlight() {
  const [activePreset, setActivePreset] = useState(AIOS_PRESETS[0]);

  return (
    <section id="aios" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#E5C07B]/28 bg-gradient-to-br from-[#2B0A14] via-[#0D1324] to-[#060913] p-6 shadow-[inset_0_1px_0_rgba(247,231,194,0.18)] sm:p-10 lg:p-12">
          {/* Ambient warm hearth & winter frost glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E5C07B]/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C10016]/18 blur-3xl"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Narrative */}
            <div className="min-w-0 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C07B]/35 bg-[#E5C07B]/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5C07B]">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Project
              </div>

              <h2 className="mt-5 font-display text-[1.95rem] font-extrabold tracking-tight text-[#F7F5F0] sm:text-5xl">
                Meet{' '}
                <span className="font-serif font-normal italic text-[#E5C07B]">
                  AIos
                </span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                A live LLM orchestration demo that turns everyday natural
                language requests into structured tool calls and real workflow
                actions.
              </p>

              {/* Preset Triggers */}
              <div className="mt-7">
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                  Try a sample prompt
                </span>
                <div className="mt-3 flex flex-col gap-2">
                  {AIOS_PRESETS.map((preset) => {
                    const active = preset.id === activePreset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setActivePreset(preset)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                          active
                            ? 'border-[#E5C07B]/60 bg-[#E5C07B]/12 text-[#F7F5F0]'
                            : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span className="truncate pr-3">
                          &ldquo;{preset.prompt}&rdquo;
                        </span>
                        <Send
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-[#E5C07B]' : 'text-slate-500'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* External Launch CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.aiosUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-[#E5C07B] px-6 py-3.5 text-sm font-bold text-[#060913] transition-all hover:bg-[#F7F5F0] hover:shadow-[0_14px_38px_-10px_rgba(229,192,123,0.6)]"
                >
                  Try AIos Live
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <span className="font-mono text-xs text-slate-400">
                  singh-harnoor.github.io/AIos
                </span>
              </div>
            </div>

            {/* Right Interactive Console Preview */}
            <div className="min-w-0 lg:col-span-7">
              <div className="glass-panel overflow-hidden rounded-3xl border border-white/12 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]">
                {/* Console Header */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <Bot className="h-4 w-4 text-[#22D3EE]" />
                    <span className="font-mono text-xs font-medium text-[#F5F3EE]">
                      AIos Orchestration Demo (Live LLM)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      ID: test_user001
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Connected
                    </span>
                  </div>
                </div>

                {/* Animated Console Output */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreset.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5 p-6"
                  >
                    {/* User Query Bubble */}
                    <div className="flex justify-end">
                      <div className="max-w-md rounded-2xl rounded-tr-sm border border-[#22D3EE]/30 bg-[#22D3EE]/12 px-4 py-3 text-sm text-[#F5F3EE]">
                        {activePreset.prompt}
                      </div>
                    </div>

                    {/* Orchestration Routing Trace */}
                    <div className="rounded-2xl border border-white/[0.07] bg-[#050609]/80 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#E5C07B]">
                          <Workflow className="h-3.5 w-3.5" />
                          ROUTER // {activePreset.intent}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                          <Cpu className="h-3 w-3 text-[#22D3EE]" />
                          {activePreset.latency}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-2">
                        {activePreset.steps.map((step, i) => (
                          <li
                            key={step}
                            className="flex items-start gap-2.5 font-mono text-xs text-zinc-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>
                              <span className="text-zinc-500">0{i + 1}.</span>{' '}
                              {step}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Assistant Response */}
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 font-mono text-xs font-bold text-[#22D3EE]">
                        AI
                      </div>
                      <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-zinc-200">
                        {activePreset.response}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Simulated Prompt Input Bar */}
                <div className="border-t border-white/[0.08] bg-[#050609]/70 px-5 py-3.5">
                  <a
                    href={PROFILE.aiosUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-zinc-400 transition-colors hover:border-[#22D3EE]/40 hover:text-zinc-200"
                  >
                    <span>
                      Type your query in the live AIos server (e.g., &lsquo;Draft
                      an email&rsquo;)...
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#22D3EE]">
                      Open Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
