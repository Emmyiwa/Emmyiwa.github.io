'use client';

import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Monitor, Smartphone, Users, ArrowRight } from 'lucide-react';
import { ProjectItem } from '@/data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setViewMode('desktop');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 px-6 py-4 backdrop-blur-md">
          <div>
            <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
              CASE STUDY {project.number} · {project.category}
            </span>
            <h3
              id="modal-project-title"
              className="mt-1 text-xl font-bold text-slate-950 dark:text-white sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-7">
          {/* Screenshot Viewer */}
          <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900/90 p-4">
            {project.mobileImage && (
              <div className="mb-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    viewMode === 'desktop'
                      ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-slate-700 dark:text-zinc-300'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  Web Portal
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    viewMode === 'mobile'
                      ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-slate-700 dark:text-zinc-300'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Flutter App Screens
                </button>
              </div>
            )}

            {viewMode === 'mobile' && project.mobileImage ? (
              <div className="flex flex-wrap items-center justify-center gap-6 py-2">
                <div className="w-56 overflow-hidden rounded-2xl border-4 border-zinc-800 bg-zinc-950 shadow-xl">
                  <div className="bg-zinc-900 py-1 text-center font-mono text-[10px] text-zinc-400">
                    Customer Login
                  </div>
                  <img
                    src={project.mobileImage}
                    alt={`${project.title} Flutter login screen`}
                    className="w-full h-auto object-cover"
                  />
                </div>
                {project.mobileSecondaryImage && (
                  <div className="w-56 overflow-hidden rounded-2xl border-4 border-zinc-800 bg-zinc-950 shadow-xl">
                    <div className="bg-zinc-900 py-1 text-center font-mono text-[10px] text-zinc-400">
                      App Launch
                    </div>
                    <img
                      src={project.mobileSecondaryImage}
                      alt={`${project.title} Flutter splash screen`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                <img
                  src={project.desktopImage}
                  alt={project.imageAlt}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </div>

          {/* Architecture Flow Strip */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              System Architecture Flow
            </h4>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {project.architectureFlow.map((step, index) => (
                <React.Fragment key={step}>
                  <div className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs font-medium text-slate-800 dark:text-zinc-200">
                    <span className="mr-1.5 text-sky-600 dark:text-sky-400">0{index + 1}</span>
                    {step}
                  </div>
                  {index < project.architectureFlow.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-zinc-600" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 dark:border-zinc-800 p-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                The Problem
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                {project.problem}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-zinc-800 p-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Architecture &amp; Solution
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Engineering Highlights */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Engineering Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals & Tech Stack */}
          <div className="grid gap-6 sm:grid-cols-2 border-t border-slate-200 dark:border-zinc-800 pt-6">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                <Users className="h-3.5 w-3.5" />
                <span>Supported Roles</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-3 py-1 text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Technologies Used
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-sky-500/20 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-700 dark:text-sky-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
