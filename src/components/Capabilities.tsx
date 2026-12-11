import React from 'react';
import { Code2, Database, Layout, Smartphone } from 'lucide-react';
import { CAPABILITIES, STACK_GROUPS } from '@/data/portfolio';

const CAPABILITY_ICONS = [Database, Layout, Code2, Smartphone];

export function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-slate-200 dark:border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            Capabilities &amp; Stack
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            How I Help Teams &amp; Clients Ship
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
            Strongest in full-stack web engineering (PHP/MySQL, React, REST APIs) with practical
            Flutter mobile integration when products need a cross-platform mobile companion.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
            return (
              <div
                key={cap.title}
                className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-sky-600 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {cap.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark p-6 sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Technical Matrix
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_GROUPS.map((group) => (
              <div key={group.group}>
                <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {group.group}
                </h4>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-zinc-400"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-500/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
