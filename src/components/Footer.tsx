import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="no-print border-t border-slate-200 dark:border-zinc-800/80 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-mono text-xs font-semibold text-slate-900 dark:text-zinc-100">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            {PROFILE.title} · {PROFILE.location} ({PROFILE.timezone})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-zinc-400">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-zinc-100 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-zinc-100 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-zinc-100 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-zinc-100 transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}
