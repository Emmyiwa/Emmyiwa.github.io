import React from 'react';
import Link from 'next/link';
import { Award, GraduationCap, ArrowUpRight, CheckCircle, Clock } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, TIMEZONE_OVERLAP } from '@/data/portfolio';

export function About() {
  const workingStyle = [
    'Clear written updates, clean Git commits, and structured documentation',
    'Honest scoping on backend, frontend, and Flutter API integration',
    'Consistent daily overlap with UK, EU, and US East Coast teams',
  ];

  return (
    <section id="about" className="border-b border-slate-200 dark:border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              About &amp; Background
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Practical Engineering, Built for Real Workflows
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
              I&apos;m Emmanuel Oluwabusola Iwalewa, a Nigerian full-stack web and Flutter mobile
              developer with 2–3 years of hands-on experience designing multi-role web software. My
              core strength is translating messy real-world workflows—mall merchant approvals,
              courier dispatch chains, polytechnic exam portals, and student support bots—into
              dependable PHP/MySQL backends and clean modern interfaces.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
              Alongside web engineering with PHP, React, TypeScript, and Tailwind CSS, I build
              cross-platform Flutter apps that consume REST APIs cleanly—making me especially useful
              for startups and freelance clients who need one engineer to bridge web admin panels
              and mobile user journeys.
            </p>

            <ul className="space-y-2.5 pt-2">
              {workingStyle.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-300"
                >
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Global Timezone Overlap Bar */}
            <div className="mt-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  <span>Remote Timezone Overlap</span>
                </div>
                <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  WAT · UTC+1
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {TIMEZONE_OVERLAP.map((tz) => (
                  <div key={tz.region}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800 dark:text-zinc-200">
                        {tz.region}{' '}
                        <span className="font-mono text-[11px] text-slate-400">({tz.offset})</span>
                      </span>
                      <span className="font-mono text-[11px] text-slate-600 dark:text-zinc-400">
                        {tz.overlap}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
                        style={{ width: `${tz.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                Read full printable CV
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                <GraduationCap className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>Education</span>
              </div>
              <div className="mt-4 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.title}
                    className="border-l-2 border-slate-200 dark:border-zinc-800 pl-4"
                  >
                    <p className="font-mono text-[11px] text-sky-600 dark:text-sky-400">
                      {edu.period}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold text-slate-950 dark:text-white">
                      {edu.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                <Award className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>Certifications</span>
              </div>
              <div className="mt-4 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="border-l-2 border-slate-200 dark:border-zinc-800 pl-4"
                  >
                    <p className="font-mono text-[11px] text-sky-600 dark:text-sky-400">
                      {cert.year}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold text-slate-950 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
