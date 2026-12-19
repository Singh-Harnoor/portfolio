import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROJECTS, SKILL_DOMAINS, SKILLS } from '../data/portfolioData';

function highlightLine(line) {
  // Lightweight, crisp token highlighter for dark obsidian code studio
  if (/^\s*(#|\/\/|--|%)/.test(line)) {
    return <span className="text-zinc-500 italic">{line}</span>;
  }

  const parts = line.split(
    /(".*?"|'.*?'|`.*?`|\b(?:import|from|def|return|class|super|export|async|function|const|let|await|public|final|SELECT|FROM|GROUP BY|ORDER BY|MATCH|RETURN|AS|module|input|output|wire|reg|always|begin|end|case|endcase|endmodule|switch|case|typedef|enum|if|else|script|template|setup|library|filter|summarise)\b)/g
  );

  return parts.map((part, idx) => {
    if (!part) return null;
    if (/^(".*"|'.*'|`.*`)$/.test(part)) {
      return (
        <span key={idx} className="text-[#E5C07B]">
          {part}
        </span>
      );
    }
    if (
      /^(import|from|def|return|class|super|export|async|function|const|let|await|public|final|SELECT|FROM|GROUP BY|ORDER BY|MATCH|RETURN|AS|module|input|output|wire|reg|always|begin|end|case|endcase|endmodule|switch|typedef|enum|if|else|script|template|setup|library|filter|summarise)$/.test(
        part
      )
    ) {
      return (
        <span key={idx} className="text-[#22D3EE]">
          {part}
        </span>
      );
    }
    return (
      <span key={idx} className="text-zinc-200">
        {part}
      </span>
    );
  });
}

export default function SkillsShowcase({ onSelectProject }) {
  const [activeDomain, setActiveDomain] = useState('all');
  const [activeSkillId, setActiveSkillId] = useState(SKILLS[0].id);
  const [copied, setCopied] = useState(false);

  const filteredSkills = useMemo(() => {
    if (activeDomain === 'all') return SKILLS;
    return SKILLS.filter((s) => s.domain === activeDomain);
  }, [activeDomain]);

  const activeSkill = useMemo(() => {
    return (
      SKILLS.find((s) => s.id === activeSkillId) ||
      filteredSkills[0] ||
      SKILLS[0]
    );
  }, [activeSkillId, filteredSkills]);

  const linkedProjects = useMemo(() => {
    return PROJECTS.filter((p) => activeSkill.relatedProjects.includes(p.id));
  }, [activeSkill]);

  const handleDomainChange = (domainId) => {
    setActiveDomain(domainId);
    const nextList =
      domainId === 'all'
        ? SKILLS
        : SKILLS.filter((s) => s.domain === domainId);
    if (nextList.length > 0 && !nextList.some((s) => s.id === activeSkillId)) {
      setActiveSkillId(nextList[0].id);
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeSkill.snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const marqueeItems = [...SKILLS, ...SKILLS];

  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5C07B]">
              02 · Skills &amp; Stack
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
              What I Build{' '}
              <span className="font-serif font-normal italic text-[#E5C07B]">
                With
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            From low-level Verilog and Assembly to machine learning models,
            full-stack apps, and UI design. Pick any skill below to browse
            sample code and the projects where I used it.
          </p>
        </div>

        {/* Kinetic Tech Ribbon */}
        <div className="marquee-track relative mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] py-3.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#060913] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#060913] to-transparent" />
          <div className="animate-marquee-left flex w-max items-center gap-3 px-4">
            {marqueeItems.map((skill, idx) => (
              <button
                key={`${skill.id}-${idx}`}
                type="button"
                onClick={() => {
                  setActiveDomain('all');
                  setActiveSkillId(skill.id);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                  activeSkill.id === skill.id
                    ? 'border-[#E5C07B]/55 bg-[#C10016]/25 text-[#F7ECE0]'
                    : 'border-white/10 bg-[#0A0F1D] text-slate-300 hover:border-[#E5C07B]/40 hover:text-[#F7F5F0]'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E5C07B]/85" />
                {skill.name}
              </button>
            ))}
          </div>
        </div>

        {/* Domain Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {SKILL_DOMAINS.map((domain) => {
            const active = activeDomain === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => handleDomainChange(domain.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'border-[#E5C07B]/55 bg-[#E5C07B]/15 text-[#F7F5F0] shadow-[0_0_24px_-8px_rgba(229,192,123,0.55)]'
                    : 'border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                <span>{domain.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-[#E5C07B]/20 text-[#E5C07B]'
                      : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  {domain.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Matrix + Live Code Studio */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Interactive Skill Cards Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {filteredSkills.map((skill) => {
              const isSelected = activeSkill.id === skill.id;
              return (
                <motion.button
                  layout
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveSkillId(skill.id)}
                  onMouseEnter={() => setActiveSkillId(skill.id)}
                  onMouseMove={handleCardMouseMove}
                  className={`spotlight-card group rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#E5C07B]/60 bg-gradient-to-br from-[#C10016]/[0.16] via-[#13192B] to-[#0A0F1D] shadow-[0_14px_40px_-18px_rgba(229,192,123,0.35)]'
                      : 'border-white/[0.09] bg-[#0B101F]/85 hover:border-white/25'
                  }`}
                >
                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {skill.domainLabel}
                      </span>
                      <h3 className="mt-0.5 font-display text-base font-bold text-[#F5F3EE] group-hover:text-white">
                        {skill.name}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 rounded-lg border px-2 py-0.5 font-mono text-[10px] ${
                        isSelected
                          ? 'border-[#E5C07B]/40 bg-[#E5C07B]/15 text-[#E5C07B]'
                          : 'border-white/10 bg-white/[0.03] text-zinc-400'
                      }`}
                    >
                      {skill.tier}
                    </span>
                  </div>
                  <p className="relative z-10 mt-2 text-xs leading-relaxed text-zinc-400">
                    {skill.tagline}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Sticky Live Code Studio Inspector */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="glass-panel overflow-hidden rounded-3xl border border-white/12 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.9)]">
              {/* IDE Window Chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-300">
                    <Terminal className="h-3.5 w-3.5 text-[#E5C07B]" />
                    <span>{activeSkill.fileName}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#E5C07B]/50 hover:text-[#E5C07B]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Active Skill Banner */}
              <div className="border-b border-white/[0.06] bg-gradient-to-r from-[#C10016]/[0.14] via-transparent to-[#E5C07B]/[0.09] px-5 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[#E5C07B]" />
                    <span className="font-display text-lg font-bold text-[#F7F5F0]">
                      {activeSkill.name}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#DCEEFB]/30 bg-[#DCEEFB]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#DCEEFB]">
                    {activeSkill.language}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {activeSkill.tagline}
                </p>
              </div>

              {/* Syntax Highlighted Code View */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-x-auto bg-[#050609]/85 p-5 font-mono text-xs leading-6"
                >
                  {activeSkill.snippet.split('\n').map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="code-line-number w-5 shrink-0 text-right">
                        {i + 1}
                      </span>
                      <span className="whitespace-pre">
                        {highlightLine(line)}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Proof-of-Work Project Links */}
              <div className="border-t border-white/[0.08] bg-white/[0.02] px-5 py-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-[#E5C07B]" />
                  Used In These Projects
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {linkedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject?.(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-all hover:border-[#E5C07B]/50 hover:bg-[#E5C07B]/10 hover:text-[#E5C07B]"
                    >
                      <Layers className="h-3 w-3" />
                      {project.shortTitle}
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
