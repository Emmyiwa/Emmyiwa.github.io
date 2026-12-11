'use client';

import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Remote Full-Time Role');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${inquiryType} from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nInquiry Type: ${inquiryType}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                Get In Touch
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                Let&apos;s Work Together
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                Open to remote software engineering roles worldwide as well as freelance web and
                Flutter app builds. Expect a fast, clear response within 24 hours.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-zinc-500">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-medium text-slate-900 dark:text-zinc-100 hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-600"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-4 hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-zinc-500">
                    Phone / WhatsApp
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-4 text-sm font-medium text-slate-800 dark:text-zinc-200 hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-4 text-sm font-medium text-slate-800 dark:text-zinc-200 hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <Github className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-type"
                  className="block font-mono text-xs font-medium text-slate-700 dark:text-zinc-300"
                >
                  Engagement Type
                </label>
                <select
                  id="inquiry-type"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:border-sky-500 focus:outline-none"
                >
                  <option>Remote Full-Time Role</option>
                  <option>Contract / Freelance Web Project</option>
                  <option>Web + Flutter Mobile MVP</option>
                  <option>Technical Interview / General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-slate-700 dark:text-zinc-300"
                >
                  Project or Role Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, timeline, or system you want to build..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-slate-800 dark:hover:bg-white transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
                {sentNotice && (
                  <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    Mail draft opened for {PROFILE.email}.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
