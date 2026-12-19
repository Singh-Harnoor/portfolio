import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuickMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      message || "Hi Harnoor, I'd love to connect about an opportunity!"
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const socialCards = [
    {
      name: 'LinkedIn',
      handle: PROFILE.socials.linkedin.handle,
      href: PROFILE.socials.linkedin.href,
      icon: Linkedin,
      accent: 'group-hover:text-[#22D3EE]',
    },
    {
      name: 'GitHub',
      handle: PROFILE.socials.github.handle,
      href: PROFILE.socials.github.href,
      icon: Github,
      accent: 'group-hover:text-[#F5F3EE]',
    },
    {
      name: 'X (Twitter)',
      handle: PROFILE.socials.x.handle,
      href: PROFILE.socials.x.href,
      icon: Send,
      accent: 'group-hover:text-[#E5C07B]',
    },
  ];

  return (
    <footer id="contact" className="relative pb-12 pt-12 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[2.25rem] border border-[#E5C07B]/25 bg-gradient-to-br from-[#340915] via-[#0E1322] to-[#060913] p-7 shadow-[inset_0_1px_0_rgba(247,231,194,0.18)] sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,192,123,0.16),rgba(193,0,22,0.12)_48%,transparent_75%)] blur-3xl"
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12">
            {/* Left Call to Action */}
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5C07B]">
                06 · Contact
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[#F7F5F0] sm:text-5xl">
                Let&apos;s work{' '}
                <span className="font-serif font-normal italic text-[#E5C07B]">
                  together.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Looking for an AI / ML Engineer, Software Engineer, or Big Data
                Scientist? Feel free to reach out — always happy to chat about
                interesting roles, projects, or engineering ideas.
              </p>

              {/* Primary Email Copy + Mailto Pill */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.socials.email.href}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-[#F5F3EE] px-6 py-3.5 text-sm font-bold text-[#050609] transition-all hover:bg-[#E5C07B]"
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 font-mono text-xs text-zinc-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              {/* Social Cards */}
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {socialCards.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:border-white/20 hover:bg-white/[0.05]"
                    >
                      <div className="flex items-center justify-between">
                        <Icon
                          className={`h-4 w-4 text-zinc-400 transition-colors ${s.accent}`}
                        />
                        <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
                      </div>
                      <div className="mt-4">
                        <div className="text-sm font-semibold text-[#F5F3EE]">
                          {s.name}
                        </div>
                        <div className="truncate font-mono text-[11px] text-zinc-300">
                          {s.handle}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Quick Message Composer */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleQuickMail}
                className="glass-panel rounded-3xl p-6"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-[#E5C07B]">
                  Send a Quick Note
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Write a short message and open it right in your email app.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050609]/80 px-4 py-2.5 text-sm text-[#F5F3EE] placeholder-zinc-500 focus:border-[#22D3EE]/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, project, or collaboration..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#050609]/80 px-4 py-2.5 text-sm text-[#F5F3EE] placeholder-zinc-500 focus:border-[#22D3EE]/60 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5C07B]/45 bg-gradient-to-r from-[#8C101E]/75 to-[#C10016]/65 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#F7ECE0] transition-all hover:border-[#E5C07B] hover:from-[#A31324] hover:to-[#C10016]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#E5C07B]" />
                    Send via Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Architectural Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-3 font-mono">
            <span className="font-bold tracking-[0.22em] text-[#F7F5F0]">
              {PROFILE.monogram}
            </span>
            <span>·</span>
            <span>© {new Date().getFullYear()} Harnoor Singh</span>
          </div>
          <div className="font-mono text-[11px] text-[#E5C07B]/85">
            ✦ Winter Edition · Happy Holidays ✦
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#E5C07B]/50 hover:text-[#E5C07B]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
