'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Copy,
  Check,
  FileText,
  Github,
  Linkedin,
  Moon,
  Sun,
  Layers,
  Code2,
  User,
  Mail,
  X,
  Download,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
    }
  }, [open]);

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'projects',
        label: 'Jump to Case Studies',
        group: 'Navigation',
        hint: '#projects',
        icon: Layers,
        run: () => {
          router.push('/#projects');
          onClose();
        },
      },
      {
        id: 'capabilities',
        label: 'Jump to Capabilities & Tech Stack',
        group: 'Navigation',
        hint: '#capabilities',
        icon: Code2,
        run: () => {
          router.push('/#capabilities');
          onClose();
        },
      },
      {
        id: 'about',
        label: 'Jump to About & Timezone Overlap',
        group: 'Navigation',
        hint: '#about',
        icon: User,
        run: () => {
          router.push('/#about');
          onClose();
        },
      },
      {
        id: 'contact',
        label: 'Jump to Contact Form',
        group: 'Navigation',
        hint: '#contact',
        icon: Mail,
        run: () => {
          router.push('/#contact');
          onClose();
        },
      },
      {
        id: 'resume',
        label: 'Open Printable Software Resume',
        group: 'Actions',
        hint: '/resume',
        icon: FileText,
        run: () => {
          router.push('/resume');
          onClose();
        },
      },
      {
        id: 'download-cv',
        label: 'Download Resume PDF',
        group: 'Actions',
        hint: '.pdf',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = '/Emmanuel_Iwalewa_Resume.pdf';
          link.download = 'Emmanuel_Iwalewa_Resume.pdf';
          link.click();
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: copied ? 'Email Copied to Clipboard!' : `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        hint: 'Clipboard',
        icon: copied ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 900);
          } catch {
            window.location.href = `mailto:${PROFILE.email}`;
            onClose();
          }
        },
      },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        group: 'Preferences',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'github',
        label: 'Open GitHub Profile (Emmyiwa)',
        group: 'External',
        hint: 'github.com',
        icon: Github,
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        group: 'External',
        hint: 'linkedin.com',
        icon: Linkedin,
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [copied, onClose, router, theme, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-zinc-800 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, section, or action..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center font-mono text-xs text-slate-500 dark:text-zinc-400">
              No matching commands.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 px-4 py-2 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
          <span>Quick Navigation &amp; Actions</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
