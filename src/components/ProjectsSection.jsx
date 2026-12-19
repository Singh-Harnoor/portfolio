import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Calendar,
  Cpu,
  Eye,
  GitBranch,
  MapPin,
  Radio,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';

/* Working Interactive Dragon 12 Mini Calculator */
function DragonCalculatorVisual({ compact = false }) {
  const [display, setDisplay] = useState('12');
  const [prevVal, setPrevVal] = useState(null);
  const [op, setOp] = useState(null);
  const [resetNext, setResetNext] = useState(true);

  const pressKey = (key, e) => {
    e?.stopPropagation();
    if (key === 'C') {
      setDisplay('0');
      setPrevVal(null);
      setOp(null);
      setResetNext(false);
      return;
    }
    if (['+', '-', '×'].includes(key)) {
      setPrevVal(parseFloat(display));
      setOp(key);
      setResetNext(true);
      return;
    }
    if (key === '=') {
      if (prevVal === null || !op) return;
      const curr = parseFloat(display);
      let res = curr;
      if (op === '+') res = prevVal + curr;
      if (op === '-') res = prevVal - curr;
      if (op === '×') res = prevVal * curr;
      setDisplay(String(Number(res.toFixed(4))));
      setPrevVal(null);
      setOp(null);
      setResetNext(true);
      return;
    }
    if (resetNext || display === '0') {
      setDisplay(key);
      setResetNext(false);
    } else if (display.length < 8) {
      setDisplay(display + key);
    }
  };

  const keys = ['7', '8', '9', '+', '1', '2', '3', '×', 'C', '0', '-', '='];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`mx-auto w-full max-w-[240px] rounded-2xl border border-white/12 bg-[#050609]/95 p-3 shadow-inner ${
        compact ? '' : 'max-w-[270px] p-4'
      }`}
    >
      <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-500">
        <span>DRAGON-12 // ASM</span>
        <span className="text-emerald-400">READY</span>
      </div>
      <div className="mb-2.5 rounded-lg border border-[#22D3EE]/25 bg-[#0A131A] px-3 py-2 text-right font-mono text-lg font-semibold text-[#22D3EE]">
        {op && prevVal !== null ? (
          <span className="mr-1.5 text-[10px] text-zinc-500">
            {prevVal} {op}
          </span>
        ) : null}
        {display}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {keys.map((k) => {
          const isOp = ['+', '-', '×', '='].includes(k);
          const isClear = k === 'C';
          return (
            <button
              key={k}
              type="button"
              onClick={(e) => pressKey(k, e)}
              className={`rounded-lg py-1.5 font-mono text-xs font-semibold transition-all active:scale-95 ${
                isOp
                  ? 'border border-[#22D3EE]/35 bg-[#22D3EE]/15 text-[#22D3EE] hover:bg-[#22D3EE]/25'
                  : isClear
                  ? 'border border-rose-400/30 bg-rose-400/10 text-rose-300 hover:bg-rose-400/20'
                  : 'border border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.1]'
              }`}
            >
              {k}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* Custom Bespoke Visual Header for Each Project */
function ProjectVisual({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualType === 'sibos-sentiment') {
    const metrics = [
      { label: 'Empathy Alignment', value: 96, color: 'bg-[#22D3EE]' },
      { label: 'Real-Time NLP Tone', value: 92, color: 'bg-[#E5C07B]' },
      { label: 'Proactive Context', value: 89, color: 'bg-emerald-400' },
    ];
    return (
      <div className="relative flex h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.16),rgba(5,6,9,0.95)_70%)] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#22D3EE]">
            <Activity className="h-3.5 w-3.5" />
            SIBOS Live Sentiment Engine
          </span>
          <span className="rounded-full border border-[#E5C07B]/35 bg-[#E5C07B]/10 px-2 py-0.5 font-mono text-[10px] text-[#E5C07B]">
            Keynote Demo
          </span>
        </div>
        <div className="space-y-2.5">
          {metrics.map((m) => (
            <div key={m.label}>
              <div className="flex justify-between font-mono text-[11px] text-zinc-300">
                <span>{m.label}</span>
                <span>{m.value}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  className={`h-full rounded-full ${m.color}`}
                  style={{ width: `${m.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['WebUI', 'Furhat Robotics', 'Mobile', 'AR/VR'].map((ch) => (
            <span
              key={ch}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (project.visualType === 'scribe-waveform') {
    const heights = [38, 64, 88, 52, 95, 70, 44, 82, 60, 92, 48, 76, 54, 68];
    return (
      <div className="relative flex h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_20%_80%,rgba(229,192,123,0.14),rgba(5,6,9,0.96)_70%)] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="text-[#E5C07B]">ScriBe // Media Telemetry</span>
          <span>UT Research Suite</span>
        </div>
        <div className="flex h-24 items-end justify-between gap-1.5 px-1">
          {heights.map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [`${h * 0.55}%`, `${h}%`, `${h * 0.65}%`] }}
              transition={{
                duration: 2.2 + (i % 4) * 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`w-full rounded-t-md ${
                i % 3 === 0
                  ? 'bg-gradient-to-t from-[#22D3EE]/35 to-[#22D3EE]'
                  : 'bg-gradient-to-t from-[#E5C07B]/25 to-[#E5C07B]/85'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>Ionic · Angular · Capacitor</span>
          <span className="text-[#22D3EE]">Vue.js Dashboard</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'neo4j-graph') {
    return (
      <div className="relative flex h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06080E] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
            <GitBranch className="h-3.5 w-3.5" />
            Neo4j Shortest Path
          </span>
          <span>HTTP 200 OK</span>
        </div>
        <svg viewBox="0 0 320 110" className="h-28 w-full">
          <line
            x1="46"
            y1="56"
            x2="130"
            y2="26"
            stroke="rgba(34,211,238,0.45)"
            strokeWidth="1.5"
          />
          <line
            x1="130"
            y1="26"
            x2="210"
            y2="78"
            stroke="rgba(229,192,123,0.55)"
            strokeWidth="1.5"
          />
          <line
            x1="210"
            y1="78"
            x2="278"
            y2="46"
            stroke="rgba(34,211,238,0.65)"
            strokeWidth="1.8"
          />
          <line
            x1="46"
            y1="56"
            x2="145"
            y2="88"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="46" cy="56" r="16" fill="#0F121A" stroke="#22D3EE" strokeWidth="1.5" />
          <text x="46" y="60" textAnchor="middle" fill="#F5F3EE" fontSize="8" fontFamily="monospace">
            ACTOR
          </text>
          <circle cx="130" cy="26" r="14" fill="#0F121A" stroke="#E5C07B" strokeWidth="1.5" />
          <text x="130" y="29" textAnchor="middle" fill="#E5C07B" fontSize="7" fontFamily="monospace">
            FILM
          </text>
          <circle cx="210" cy="78" r="14" fill="#0F121A" stroke="#E5C07B" strokeWidth="1.5" />
          <text x="210" y="81" textAnchor="middle" fill="#E5C07B" fontSize="7" fontFamily="monospace">
            CO-STAR
          </text>
          <circle cx="278" cy="46" r="18" fill="#22D3EE" fillOpacity="0.16" stroke="#22D3EE" strokeWidth="2" />
          <text x="278" y="49" textAnchor="middle" fill="#22D3EE" fontSize="8" fontFamily="monospace">
            BACON
          </text>
          <circle cx="145" cy="88" r="8" fill="#0F121A" stroke="rgba(255,255,255,0.22)" />
        </svg>
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>Java REST Backend</span>
          <span className="text-[#E5C07B]">baconNumber = 2</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'eye-gaze') {
    return (
      <div className="relative flex h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_55%_48%,rgba(34,211,238,0.2),rgba(5,6,9,0.98)_65%)] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
            <Eye className="h-3.5 w-3.5" />
            OpenCV Pupil Reticle
          </span>
          <span>50€ Optics Rig</span>
        </div>
        <div className="relative mx-auto flex h-24 w-44 items-center justify-center">
          <div className="absolute h-20 w-20 rounded-full border border-dashed border-[#22D3EE]/45" />
          <div className="absolute h-12 w-12 rounded-full border border-[#E5C07B]/60 bg-[#22D3EE]/10" />
          <div className="h-3 w-3 rounded-full bg-[#22D3EE] shadow-[0_0_18px_#22D3EE]" />
          <div className="absolute inset-x-0 h-[1px] bg-white/10" />
          <div className="absolute inset-y-0 w-[1px] bg-white/10" />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>Gaze Coords → .xlsx</span>
          <span className="text-emerald-300">Calibrated ✓</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'iot-scheduler') {
    return (
      <div className="relative flex h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_25%_25%,rgba(34,211,238,0.15),rgba(5,6,9,0.97)_70%)] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
            <Radio className="h-3.5 w-3.5" />
            BeagleBone AI Node
          </span>
          <span className="text-emerald-300">CRON ACTIVE</span>
        </div>
        <div className="space-y-2 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 font-mono text-[11px]">
          <div className="flex items-center justify-between text-zinc-300">
            <span>POLL_ENGINE</span>
            <span className="text-[#E5C07B]">Scheduled</span>
          </div>
          <div className="text-zinc-400">
            &gt; Dispatching automated poll via Twitter API v2...
          </div>
          <div className="flex gap-1.5 pt-1">
            <span className="rounded bg-[#22D3EE]/15 px-2 py-0.5 text-[10px] text-[#22D3EE]">
              Python Daemon
            </span>
            <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[10px] text-zinc-300">
              Edge IoT
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span>Embedded Linux</span>
          <span>Zero-Touch Automation</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'interactive-calculator') {
    return (
      <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_50%_0%,rgba(229,192,123,0.14),rgba(5,6,9,0.97)_75%)] p-3">
        <DragonCalculatorVisual compact />
      </div>
    );
  }

  // Image-backed project card (Household Income / Interview Predictor)
  return (
    <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_50%_20%,rgba(229,192,123,0.13),rgba(5,6,9,0.97)_75%)] p-5">
      <div className="bg-architectural-grid absolute inset-0 opacity-60" />
      {!imgFailed && project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.title}
          onError={() => setImgFailed(true)}
          className="relative z-10 max-h-36 w-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="relative z-10 flex flex-col items-center text-center">
          <Cpu className="h-10 w-10 text-[#22D3EE]" />
          <span className="mt-2 font-mono text-xs text-zinc-400">
            {project.projectType}
          </span>
        </div>
      )}
      <span className="absolute bottom-3 right-3 z-20 rounded-lg border border-white/10 bg-[#050609]/85 px-2.5 py-1 font-mono text-[10px] text-[#E5C07B]">
        Jupyter · ML Pipeline
      </span>
    </div>
  );
}

export default function ProjectsSection({ selectedProject, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, onSelectProject]);

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5C07B]">
              03 · Projects
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
              Selected{' '}
              <span className="font-serif font-normal italic text-[#E5C07B]">
                Projects
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'border-[#E5C07B]/55 bg-[#E5C07B]/15 text-[#F7F5F0]'
                      : 'border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/25 hover:text-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
              onClick={() => onSelectProject(project)}
              className="glass-panel glass-panel-hover group flex cursor-pointer flex-col justify-between rounded-3xl p-5 sm:p-6"
            >
              <div>
                <ProjectVisual project={project} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#DCEEFB]/25 bg-[#DCEEFB]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#DCEEFB]">
                    {project.projectType}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {project.date}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#F5F3EE] transition-colors group-hover:text-[#E5C07B]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#F7F5F0] transition-colors group-hover:text-[#E5C07B]">
                  Read More
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Rich Case Study Modal rendered in a portal above the fixed navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => onSelectProject(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={selectedProject.title}
                  className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/15 p-6 shadow-2xl sm:p-8"
                >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                    <Sparkles className="h-3 w-3" />
                    {selectedProject.projectType}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#F5F3EE] sm:text-3xl">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project case study"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Meta Bar */}
              <div className="mt-5 grid gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-xs sm:grid-cols-3">
                <div className="flex items-center gap-2 text-zinc-300">
                  <UserCheck className="h-4 w-4 shrink-0 text-[#E5C07B]" />
                  <span>{selectedProject.role}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Calendar className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                  <span>{selectedProject.date}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{selectedProject.location}</span>
                </div>
              </div>

              {/* Visual Preview */}
              <div className="mt-6">
                <ProjectVisual project={selectedProject} />
              </div>

              {/* Overview */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Overview
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                  {selectedProject.overview}
                </p>
              </div>

              {/* Highlights / Key Features */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  {selectedProject.highlightsTitle}
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {selectedProject.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
                    >
                      <div className="text-sm font-semibold text-[#E5C07B]">
                        {item.label}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technological Toolbox */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Technological Toolbox
                </h4>
                <div className="mt-3 space-y-2">
                  {selectedProject.toolbox.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex flex-col gap-1 rounded-xl border border-white/[0.06] bg-[#050609]/70 px-4 py-3 sm:flex-row sm:items-center sm:gap-3"
                    >
                      <span className="shrink-0 font-mono text-xs font-semibold text-[#22D3EE]">
                        {tool.name}
                      </span>
                      <span className="hidden text-zinc-600 sm:inline">—</span>
                      <span className="text-xs text-zinc-300">
                        {tool.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Impact */}
              <div className="mt-6 rounded-2xl border border-[#E5C07B]/25 bg-gradient-to-r from-[#E5C07B]/10 via-transparent to-transparent p-5">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#E5C07B]">
                  Impact &amp; Significance
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                  {selectedProject.impact}
                </p>
              </div>

              {/* Modal Footer CTA */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="rounded-xl border border-white/12 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:bg-white/[0.05]"
                >
                  Close Case Study
                </button>
                <a
                  href={selectedProject.link}
                  target={
                    selectedProject.link.startsWith('mailto:')
                      ? undefined
                      : '_blank'
                  }
                  rel={
                    selectedProject.link.startsWith('mailto:')
                      ? undefined
                      : 'noreferrer'
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F5F3EE] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050609] transition-all hover:bg-[#E5C07B]"
                >
                  {selectedProject.linkLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
