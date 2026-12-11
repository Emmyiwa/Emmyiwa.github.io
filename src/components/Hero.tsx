'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Globe,
  Layers,
  Smartphone,
  Terminal,
  Server,
  Database,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

type SnapshotTab = 'architecture' | 'mobile' | 'remote';

export function Hero() {
  const [activeTab, setActiveTab] = useState<SnapshotTab>('architecture');

  const highlights = [
    { icon: Terminal, label: 'Experience', value: '2–3 Years Building Systems' },
    { icon: Layers, label: 'Architecture', value: 'Multi-Role Web & REST APIs' },
    { icon: Smartphone, label: 'Mobile', value: 'Flutter Cross-Platform' },
    { icon: Globe, label: 'Collaboration', value: 'Lagos (UTC+1) · EU/UK/US Overlap' },
  ];

  return (
    <section className="relative overflow-hidden border-b border-slate-200 dark:border-zinc-800/80 bg-grid-pattern">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-sky-500/8 to-transparent dark:from-sky-400/10" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Positioning */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{PROFILE.availability}</span>
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-sky-400">
              {PROFILE.name} — {PROFILE.title}
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.1]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-zinc-100 px-5 py-3 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-slate-800 dark:hover:bg-white transition-colors"
              >
                View Case Studies
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-zinc-100 hover:border-slate-400 dark:hover:border-zinc-600 transition-colors"
              >
                <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Resume / CV
              </Link>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send Email"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 shadow-xl shadow-slate-900/5 dark:shadow-black/50 backdrop-blur-sm">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 bg-slate-50/90 dark:bg-zinc-900/80 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                  system-blueprint.json
                </span>
              </div>

              {/* Interactive Tabs */}
              <div className="grid grid-cols-3 gap-1 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40 p-1.5">
                {(
                  [
                    { id: 'architecture', label: 'Web + API' },
                    { id: 'mobile', label: 'Flutter App' },
                    { id: 'remote', label: 'Remote Fit' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950 shadow-sm'
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-zinc-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-5 min-h-[250px] flex flex-col justify-between">
                {activeTab === 'architecture' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        Typical Delivery Stack
                      </span>
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                        Core Strength
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/70 p-3">
                        <Layers className="h-4 w-4 shrink-0 text-sky-500" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                            Client Interfaces
                          </p>
                          <p className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                            React · Next.js · Tailwind · Flutter
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/70 p-3">
                        <Server className="h-4 w-4 shrink-0 text-indigo-500" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                            API &amp; Business Logic
                          </p>
                          <p className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                            PHP 8+ (PDO) · REST/JSON · RBAC Auth
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/70 p-3">
                        <Database className="h-4 w-4 shrink-0 text-emerald-500" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                            Relational Data &amp; Reports
                          </p>
                          <p className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                            MySQL / MariaDB · Prepared SQL · Audit Logs
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'mobile' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        ShopLink Mobile Integration
                      </span>
                      <span className="rounded-full bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-600 dark:text-sky-400">
                        Flutter / Dart
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                      API-connected Flutter customer applications built to pair directly with PHP
                      web backends—handling authentication, wallets, cart, and order tracking.
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 font-mono text-[11px]">
                      <div className="rounded-lg border border-slate-200 dark:border-zinc-800 p-2.5">
                        <span className="text-slate-400">State</span>
                        <p className="mt-0.5 font-semibold text-slate-900 dark:text-zinc-100">
                          Riverpod / Provider
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 dark:border-zinc-800 p-2.5">
                        <span className="text-slate-400">Networking</span>
                        <p className="mt-0.5 font-semibold text-slate-900 dark:text-zinc-100">
                          Dio &amp; REST JSON
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 dark:border-zinc-800 p-2.5">
                        <span className="text-slate-400">Storage</span>
                        <p className="mt-0.5 font-semibold text-slate-900 dark:text-zinc-100">
                          Secure Token Store
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-200 dark:border-zinc-800 p-2.5">
                        <span className="text-slate-400">Payments</span>
                        <p className="mt-0.5 font-semibold text-slate-900 dark:text-zinc-100">
                          Paystack Ready
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'remote' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        Global Team Overlap
                      </span>
                      <Clock className="h-3.5 w-3.5 text-emerald-500" />
                    </div>

                    <div className="space-y-2.5 font-mono text-xs">
                      <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-zinc-800 px-3 py-2">
                        <span className="text-slate-600 dark:text-zinc-400">UK (GMT)</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          8h overlap / day
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-zinc-800 px-3 py-2">
                        <span className="text-slate-600 dark:text-zinc-400">EU (CET)</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          9h full overlap
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-zinc-800 px-3 py-2">
                        <span className="text-slate-600 dark:text-zinc-400">US East (EST)</span>
                        <span className="font-semibold text-sky-600 dark:text-sky-400">
                          4–5h morning overlap
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">
                    4 featured systems ready to inspect
                  </span>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/70 p-4 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  <Icon className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  <span>{item.label}</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
