'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun, Menu, X, FileText, ArrowUpRight, Command } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { CommandPalette } from './CommandPalette';
import { PROFILE } from '@/data/portfolio';

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [lagosTime, setLagosTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setLagosTime(formatted);
      } catch {
        setLagosTime('UTC+1');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-spy for home page sections
  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = ['projects', 'capabilities', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const isResume = pathname === '/resume';

  const navLinks = [
    { id: 'projects', href: isResume ? '/#projects' : '#projects', label: 'Projects' },
    { id: 'capabilities', href: isResume ? '/#capabilities' : '#capabilities', label: 'Stack' },
    { id: 'about', href: isResume ? '/#about' : '#about', label: 'About' },
    { id: 'contact', href: isResume ? '/#contact' : '#contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-zinc-800/80 bg-surface-light/85 dark:bg-surface-dark/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-zinc-100"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-sky-600 dark:text-sky-400 group-hover:border-sky-500 transition-colors">
                {PROFILE.monogram}
              </span>
              <span className="hidden sm:inline">emmanuel.iwalewa</span>
            </Link>

            <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Lagos · {lagosTime || 'UTC+1'}</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-zinc-400">
            {navLinks.map((item) => {
              const isActive = !isResume && activeSection === item.id;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`transition-colors ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400 font-semibold'
                      : 'hover:text-slate-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/resume"
              className={`inline-flex items-center gap-1.5 transition-colors ${
                isResume
                  ? 'text-sky-600 dark:text-sky-400 font-semibold'
                  : 'hover:text-slate-950 dark:hover:text-zinc-100'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command menu"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-600 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-700 hover:text-slate-900 dark:hover:text-zinc-200 transition-colors"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light mode"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-slate-700" />
                )
              ) : (
                <Sun className="h-4 w-4 opacity-50" />
              )}
            </button>

            <Link
              href={isResume ? '/#contact' : '#contact'}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-slate-800 dark:hover:bg-white transition-colors"
            >
              Hire Me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-zinc-800 bg-surface-light dark:bg-surface-dark px-4 py-4 space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-900"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/resume"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-sky-600 dark:text-sky-400 hover:bg-slate-100 dark:hover:bg-zinc-900"
            >
              View Printable Resume
            </Link>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
