import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { EDUCATION_DEGREES } from '../data/portfolioData';

export default function EducationSection() {
  const [selectedDegreeId, setSelectedDegreeId] = useState(
    EDUCATION_DEGREES[0].id
  );
  const [activeTrack, setActiveTrack] = useState('all');
  const [showAllCourses, setShowAllCourses] = useState(false);

  const selectedDegree = useMemo(
    () =>
      EDUCATION_DEGREES.find((d) => d.id === selectedDegreeId) ||
      EDUCATION_DEGREES[0],
    [selectedDegreeId]
  );

  const handleSelectDegree = (id) => {
    setSelectedDegreeId(id);
    setActiveTrack('all');
    setShowAllCourses(false);
  };

  const filteredCourses = useMemo(() => {
    if (activeTrack === 'all') return selectedDegree.courses;
    return selectedDegree.courses.filter((c) => c.track === activeTrack);
  }, [activeTrack, selectedDegree]);

  const visibleCourses = useMemo(() => {
    if (activeTrack !== 'all' || showAllCourses) return filteredCourses;
    return filteredCourses.slice(0, 8);
  }, [activeTrack, filteredCourses, showAllCourses]);

  const trackCounts = useMemo(() => {
    const counts = { all: selectedDegree.courses.length };
    selectedDegree.courses.forEach((c) => {
      counts[c.track] = (counts[c.track] || 0) + 1;
    });
    return counts;
  }, [selectedDegree]);

  return (
    <section id="education" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5C07B]">
              05 · Education
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
              Education &amp;{' '}
              <span className="font-serif font-normal italic text-[#E5C07B]">
                Coursework
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Graduate studies in Big Data Science at Kozminski University and an
            Honours Computer Science degree from York University. Select either
            degree to explore its courses and skills.
          </p>
        </div>

        {/* Dual Degree Selector Cards */}
        <div className="grid gap-5 lg:grid-cols-2">
          {EDUCATION_DEGREES.map((deg, idx) => {
            const isSelected = deg.id === selectedDegree.id;
            return (
              <motion.button
                key={deg.id}
                type="button"
                onClick={() => handleSelectDegree(deg.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-[2rem] border p-6 text-left transition-all duration-300 sm:p-7 ${
                  isSelected
                    ? 'border-[#E5C07B]/55 bg-gradient-to-br from-[#2B0A14]/75 via-[#0E1528] to-[#060913] shadow-[inset_0_1px_0_rgba(247,231,194,0.22),0_22px_60px_-24px_rgba(229,192,123,0.28)]'
                    : 'glass-panel hover:border-white/25'
                }`}
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                          isSelected
                            ? 'border-[#E5C07B]/45 bg-[#E5C07B]/15 text-[#E5C07B]'
                            : 'border-white/12 bg-white/[0.04] text-slate-300'
                        }`}
                      >
                        <GraduationCap className="h-3.5 w-3.5" />
                        {deg.programTag}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300">
                        {deg.period}
                      </span>
                    </div>

                    {/* GPA / ECTS Stat Pill */}
                    <span className="rounded-xl border border-[#E5C07B]/40 bg-[#E5C07B]/14 px-3 py-1 font-mono text-xs font-bold text-[#F5D99B]">
                      {deg.badgeStat}
                    </span>
                  </div>

                  {/* Degree Title & University */}
                  <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-[#F7F5F0] sm:text-2xl">
                    {deg.degree}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
                    <span className="font-semibold text-[#F7ECE0]">
                      {deg.institution}
                    </span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-300">{deg.school}</span>
                  </div>

                  <div className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-[#E5C07B]" />
                    {deg.location}
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {deg.summary}
                  </p>
                </div>

                {/* Highlights / Honours Shelf */}
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#060913]/65 p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#E5C07B]">
                      <Award className="h-3.5 w-3.5" />
                      {deg.id === 'bachelors'
                        ? 'Honours & Scholarships'
                        : 'Semester 1 Progress'}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10px] ${
                        isSelected ? 'text-[#DCEEFB]' : 'text-slate-400'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#E5C07B]" />
                          Viewing Coursework
                        </>
                      ) : (
                        'Click to view courses'
                      )}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {deg.highlights.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-slate-200">{item.title}</span>
                        <span className="shrink-0 rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#E5C07B]">
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Coursework Filter Header */}
        <div className="mt-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-[#E5C07B]" />
            <h3 className="font-display text-lg font-bold text-[#F7F5F0]">
              {selectedDegree.shortLabel} — Courses &amp; Skills
            </h3>
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300">
              {filteredCourses.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {selectedDegree.tracks.map((track) => {
              const active = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrack(track.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'border-[#E5C07B]/55 bg-[#E5C07B]/15 text-[#F7F5F0]'
                      : 'border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/25 hover:text-slate-200'
                  }`}
                >
                  <span>{track.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? 'bg-[#E5C07B]/20 text-[#E5C07B]'
                        : 'bg-white/[0.06] text-slate-400'
                    }`}
                  >
                    {trackCounts[track.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Courses Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedDegree.id}-${activeTrack}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
          >
            {visibleCourses.map((course) => (
              <article
                key={`${selectedDegree.id}-${course.code}-${course.title}`}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-[#DCEEFB]/25 bg-[#DCEEFB]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#DCEEFB]">
                      {course.code}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {course.term}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-sm font-bold leading-snug text-[#F7F5F0]">
                    {course.title}
                  </h4>

                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {course.focus}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/[0.07] pt-3.5">
                  <div className="mb-2 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#E5C07B]/90">
                    <Sparkles className="h-3 w-3" />
                    Skills Acquired
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {course.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-[#060913]/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Expand / Collapse All Courses Button when on "All Courses" and > 8 */}
        {activeTrack === 'all' && selectedDegree.courses.length > 8 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllCourses((v) => !v)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#E5C07B]/35 bg-white/[0.03] px-5 py-3 font-mono text-xs font-medium text-[#F7ECE0] transition-all hover:border-[#E5C07B]/70 hover:bg-[#E5C07B]/12"
            >
              {showAllCourses ? (
                <>
                  Show Fewer Courses
                  <ChevronUp className="h-4 w-4 text-[#E5C07B]" />
                </>
              ) : (
                <>
                  View All {selectedDegree.courses.length} Courses
                  <ChevronDown className="h-4 w-4 text-[#E5C07B]" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
