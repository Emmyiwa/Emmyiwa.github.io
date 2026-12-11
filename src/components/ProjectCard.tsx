'use client';

import React from 'react';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import { ProjectItem } from '@/data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, 5);
  const extraCount = project.stack.length - visibleStack.length;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-card-light dark:bg-card-dark transition-all duration-200 hover:border-slate-300 dark:hover:border-zinc-700 hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/50">
      {/* Device Preview Frame */}
      <div
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        className="relative cursor-pointer border-b border-slate-200 dark:border-zinc-800 bg-gradient-to-br from-slate-100 to-slate-200/70 dark:from-zinc-900 dark:to-zinc-950 p-4 sm:p-5 overflow-hidden"
      >
        {/* Minimal browser chrome */}
        <div className="overflow-hidden rounded-xl border border-slate-300/80 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 shadow-md">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/95 px-3 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-zinc-700" />
            </div>
            <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
              {project.id}.local
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
            <img
              src={project.desktopImage}
              alt={project.imageAlt}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10" />
          </div>
        </div>

        {/* Overlapping Flutter Mobile Frame for Web + Mobile Project */}
        {project.mobileImage && (
          <div className="absolute bottom-3 right-5 w-[25%] max-w-[116px] overflow-hidden rounded-2xl border-2 border-slate-800 dark:border-zinc-700 bg-zinc-950 shadow-2xl transition-transform duration-300 group-hover:-translate-y-1.5">
            <div className="flex justify-center py-1 bg-zinc-900">
              <span className="h-1 w-6 rounded-full bg-zinc-700" />
            </div>
            <div className="aspect-[9/17] w-full overflow-hidden bg-white">
              <img
                src={project.mobileImage}
                alt={`${project.title} Flutter mobile UI`}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
            {project.number} · {project.category}
          </span>
          {project.featuredLabel && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:text-zinc-400">
              {project.mobileImage && <Smartphone className="h-3 w-3 text-sky-500" />}
              {project.featuredLabel}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-500 dark:text-zinc-400">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
          {project.summary}
        </p>

        {/* Key metrics */}
        <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-slate-50/70 dark:bg-zinc-900/50 p-3">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-zinc-500">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-zinc-100">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Concise Tech Stack (top 5 + overflow) */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="rounded-md border border-dashed border-slate-300 dark:border-zinc-700 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
              +{extraCount} more
            </span>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between">
          <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">
            {project.roles.length} User {project.roles.length === 1 ? 'Role' : 'Roles'}
          </span>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
          >
            Inspect Case Study
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
