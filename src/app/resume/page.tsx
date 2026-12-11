'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

const COMPETENCIES = [
  {
    label: 'Backend & API Engineering',
    value:
      'PHP 8+ (PDO, Object-Oriented Architecture, Session Auth, Role-Based Access Control), RESTful JSON APIs, MySQL / MariaDB Schema Design, Prepared Statements, Composer, AJAX, Node.js, Go (Golang).',
  },
  {
    label: 'Frontend & UI Engineering',
    value:
      'React.js, Next.js (App Router), TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Bootstrap, Responsive Web Design, UI/UX Implementation, Component Systems.',
  },
  {
    label: 'Mobile App Development (Flutter)',
    value:
      'Flutter & Dart (Material 3 UI, Provider & Riverpod State Management, Dio / HTTP Client, Flutter Secure Storage, SharedPreferences, API-Connected Auth, Cart, Wallet & Checkout Flows).',
  },
  {
    label: 'Security, Integrations & Tooling',
    value:
      'Password Hashing (password_hash), XSS & SQL Injection Mitigation, Paystack Payment Integration, OpenAI API (cURL), Geolocation Capture, PhpSpreadsheet, Git & GitHub, XAMPP / Apache.',
  },
  {
    label: 'Architecture & Remote Governance',
    value:
      'Multi-Role Portal Design, Guided Setup & Deployment Wizards (deploy.html / setup.php), Database Migration Scripts, Cross-Timezone Remote Collaboration (UK / EU / US Overlap), Technical Documentation.',
  },
];

const PRIMARY_EXPERIENCE = {
  org: 'INDEPENDENT & FREELANCE SOFTWARE DEVELOPMENT',
  location: 'Remote (Lagos, Nigeria)',
  role: 'Full-Stack Web & Flutter Mobile Developer',
  period: '2023 – Present',
  bullets: [
    'Architected and delivered ShopLink Africa, a 5-role commerce ecosystem (Boss, Admin, Merchant, Sales Rep, Customer) connecting a PHP/MySQL REST backend, a React + TypeScript analytics dashboard (React Query, Zustand, Recharts), and a Flutter customer app (Dio, Riverpod/Provider, Secure Storage, Paystack-ready checkout).',
    'Engineered a 6-portal Courier & Logistics Management Platform (Admin, Manager, Dispatcher, Driver, Counter, Customer) featuring instant public waybill tracking, AJAX dispatch endpoints, role middleware, automated backups, and operational reports.',
    'Developed an AI-Powered Learning Management System (LMS) for Ogbonnaya Onu Polytechnic, Aba scaling across 31+ academic departments with matriculation verification, gamified Mission Mode XP progression, and live session telemetry.',
    'Built OOPolyBot, a 24/7 institutional campus chatbot powered by PHP PDO, custom keyword/NLP FAQ similarity matching (stop-word filtering and similarity scoring), optional OpenAI API fallback via cURL, student approval gating, and admin transcript logs.',
    'Standardized local and server onboarding across web platforms by engineering guided installation wizards (deploy.html / setup.php), SQL schema migrations, and activity audit trails.',
  ],
};

const ADDITIONAL_EXPERIENCE = [
  {
    org: 'MY GOD DAY PHARMACY',
    location: 'Abeokuta, Ogun State, Nigeria',
    role: 'Computer Operator & Administrative Support',
    period: '2020',
    bullets: [
      'Managed electronic record keeping, inventory documentation, and daily workstation operations across pharmacy workflows.',
      'Prepared structured business documents and supported rapid digital information retrieval and administrative accuracy.',
    ],
  },
  {
    org: 'WEBLINK INTERNATIONAL',
    location: 'Minna, Niger State, Nigeria',
    role: 'Computer Operator',
    period: '2017 – 2018',
    bullets: [
      'Operated daily workstation systems, processed client documents using Microsoft Office, and assisted users with routine technical tasks.',
      'Maintained accurate data entry logs and organized administrative records reliably under daily operational deadlines.',
    ],
  },
];

const ARCHITECTURE_SYSTEMS = [
  {
    name: 'ShopLink Africa — Mall & Merchant Ecosystem',
    stack: 'PHP · MySQL · REST API · React · TypeScript · Flutter · Dart',
    detail:
      'Designed hierarchical merchant approvals, geolocation capture, multi-branch sales rep tracking, and mobile wallet/cart/order APIs bridging web portals and Flutter.',
  },
  {
    name: 'Courier & Logistics Operations Platform',
    stack: 'PHP · MySQL · JavaScript · AJAX · REST API · Bootstrap',
    detail:
      'Unified parcel lifecycle from counter booking and dispatcher assignment to driver delivery confirmation and live customer waybill lookup.',
  },
  {
    name: 'Additional Production & Academic Web Builds',
    stack: 'PHP (PDO) · Composer · Paystack · MySQL',
    detail:
      'Built supplementary systems including SalesHubPro (PhpSpreadsheet reporting), EduExam (multi-role testing), GriffMart (Paystack verification & receipt printing), and ABSUTH (pharmaceutical inventory management).',
  },
];

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-zinc-950 py-8 px-4 sm:px-6 print:min-h-0 print:bg-white print:p-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print mx-auto mb-6 flex max-w-[850px] flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/Emmanuel_Iwalewa_Resume.pdf"
            download="Emmanuel_Iwalewa_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-zinc-100 hover:border-slate-400 dark:hover:border-zinc-600 transition-colors"
          >
            <Download className="h-3.5 w-3.5 text-blue-700 dark:text-sky-400" />
            Download 2-Page PDF
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[850px] space-y-6 print:max-w-full print:space-y-0">
        {/* ==================== PAGE 1 ==================== */}
        <article className="resume-page resume-page-break flex flex-col justify-between rounded-xl border border-slate-200 bg-white px-8 py-8 text-slate-900 shadow-lg sm:px-11 sm:py-9">
          <div>
            {/* Header */}
            <header className="border-b-[2.5px] border-[#1E3A8A] pb-3.5">
              <h1 className="text-[24px] font-extrabold uppercase tracking-tight text-[#0F172A] sm:text-[26px]">
                {PROFILE.name}
              </h1>
              <p className="mt-1 text-[12px] font-medium text-slate-700">
                Lagos, Nigeria (WAT · UTC+1) &nbsp;|&nbsp; Available for Global Working Hours (UK /
                EU / US Overlap)
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-slate-700">
                <span className="whitespace-nowrap">{PROFILE.phone}</span>
                <span className="text-slate-400">|</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="whitespace-nowrap text-[#1E3A8A] hover:underline"
                >
                  {PROFILE.email}
                </a>
                <span className="text-slate-400">|</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap text-[#1E3A8A] hover:underline"
                >
                  github.com/Emmyiwa
                </a>
                <span className="text-slate-400">|</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap text-[#1E3A8A] hover:underline"
                >
                  linkedin.com/in/emmanuel-iwalewa-52b871210
                </a>
              </p>
            </header>

            {/* Professional Summary */}
            <section className="resume-section mt-5">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A]">
                Professional Summary
              </h2>
              <p className="mt-1.5 text-[12px] leading-[1.55] text-slate-800">
                Full-Stack Web &amp; Flutter Mobile Developer with 2–3 years of practical experience
                designing, engineering, and deploying multi-role web platforms, RESTful APIs, and
                cross-platform mobile applications. Core technical strength in PHP (PDO), MySQL,
                React.js, Next.js, TypeScript, and Tailwind CSS, complemented by Flutter/Dart
                development for API-connected mobile clients. Combines formal Software &amp; Web
                Development training with hands-on relational database modeling, role-based access
                architecture, and disciplined remote communication to deliver dependable software
                for international engineering teams and freelance clients.
              </p>
            </section>

            {/* Core Competencies & Technical Skills */}
            <section className="resume-section mt-5">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A]">
                Core Competencies &amp; Technical Skills
              </h2>
              <ul className="mt-2 space-y-1.5 pl-4 text-[11.8px] leading-[1.48] text-slate-800 list-disc marker:text-[#1E3A8A]">
                {COMPETENCIES.map((item) => (
                  <li key={item.label}>
                    <span className="font-bold text-slate-950">{item.label}: </span>
                    <span>{item.value}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Professional Experience (Part 1) */}
            <section className="mt-5">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A]">
                Professional Experience
              </h2>

              <div className="mt-2">
                <p className="text-[12.5px] font-bold text-slate-950">
                  {PRIMARY_EXPERIENCE.org} <span className="font-normal text-slate-500">|</span>{' '}
                  <span className="font-semibold text-slate-700">
                    {PRIMARY_EXPERIENCE.location}
                  </span>
                </p>
                <p className="text-[12px] italic font-semibold text-slate-700">
                  {PRIMARY_EXPERIENCE.role}{' '}
                  <span className="not-italic font-normal text-slate-400">|</span>{' '}
                  <span className="not-italic font-medium text-slate-600">
                    {PRIMARY_EXPERIENCE.period}
                  </span>
                </p>
                <ul className="mt-1.5 space-y-1.5 pl-4 text-[11.8px] leading-[1.48] text-slate-800 list-disc marker:text-slate-600">
                  {PRIMARY_EXPERIENCE.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Page 1 Footer */}
          <footer className="mt-7 border-t border-slate-200 pt-2.5 flex items-center justify-between text-[10.5px] text-slate-500">
            <span>{PROFILE.name} | Resume</span>
            <span>Page 1 of 2</span>
          </footer>
        </article>

        {/* ==================== PAGE 2 ==================== */}
        <article className="resume-page flex flex-col justify-between rounded-xl border border-slate-200 bg-white px-8 py-8 text-slate-900 shadow-lg sm:px-11 sm:py-9">
          <div>
            {/* Additional Experience */}
            <section>
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A]">
                Prior Operations &amp; Technical Support Experience
              </h2>
              <div className="mt-2.5 space-y-4">
                {ADDITIONAL_EXPERIENCE.map((job) => (
                  <div key={`${job.org}-${job.period}`} className="resume-section">
                    <p className="text-[12.5px] font-bold text-slate-950">
                      {job.org} <span className="font-normal text-slate-500">|</span>{' '}
                      <span className="font-semibold text-slate-700">{job.location}</span>
                    </p>
                    <p className="text-[12px] italic font-semibold text-slate-700">
                      {job.role} <span className="not-italic font-normal text-slate-400">|</span>{' '}
                      <span className="not-italic font-medium text-slate-600">{job.period}</span>
                    </p>
                    <ul className="mt-1.5 space-y-1 pl-4 text-[11.8px] leading-[1.48] text-slate-800 list-disc marker:text-slate-600">
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Systems & Architecture */}
            <section className="resume-section mt-6">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A]">
                Selected Systems &amp; Architectural Deliverables
              </h2>
              <div className="mt-2.5 space-y-3">
                {ARCHITECTURE_SYSTEMS.map((sys) => (
                  <div key={sys.name} className="text-[11.8px] leading-[1.5] text-slate-800">
                    <p className="font-bold text-slate-950">
                      {sys.name}{' '}
                      <span className="font-mono text-[10.5px] font-semibold text-[#1E3A8A]">
                        [{sys.stack}]
                      </span>
                    </p>
                    <p className="mt-0.5 text-slate-700">{sys.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Certifications */}
            <section className="resume-section mt-6">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A]">
                Education &amp; Certifications
              </h2>
              <ul className="mt-2 space-y-2 pl-4 text-[11.8px] leading-[1.48] text-slate-800 list-disc marker:text-[#1E3A8A]">
                <li>
                  <span className="font-bold text-slate-950">
                    Higher National Diploma (HND), Software &amp; Web Development
                  </span>{' '}
                  | Ogbonnaya Onu Polytechnic, Aba, Abia State | 2024 – 2026
                </li>
                <li>
                  <span className="font-bold text-slate-950">
                    Certificate in Level 3 Frontend Web Development
                  </span>{' '}
                  | Computer Professionals Registration Council of Nigeria (CPN) | 2025
                </li>
                <li>
                  <span className="font-bold text-slate-950">Certificate in Computer Studies</span>{' '}
                  | Peter Akinola Foundation, Abeokuta, Ogun State | 2024
                </li>
                <li>
                  <span className="font-bold text-slate-950">
                    National Diploma (ND), Computer Science
                  </span>{' '}
                  | Ogbonnaya Onu Polytechnic, Aba, Abia State | 2020 – 2022
                </li>
              </ul>
            </section>

            {/* Languages & Remote Working Profile */}
            <section className="resume-section mt-6">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A]">
                Languages &amp; Professional Strengths
              </h2>
              <ul className="mt-2 space-y-1.5 pl-4 text-[11.8px] leading-[1.48] text-slate-800 list-disc marker:text-[#1E3A8A]">
                <li>
                  <span className="font-bold text-slate-950">Communication &amp; Languages: </span>
                  English (Fluent / Professional Written &amp; Verbal Documentation).
                </li>
                <li>
                  <span className="font-bold text-slate-950">Engineering Mindset: </span>
                  Independent execution with minimal supervision, structured problem-solving,
                  collaborative Git workflows, and consistent overlap with UK, EU, and US East
                  Coast working hours.
                </li>
                <li>
                  <span className="font-bold text-slate-950">Portfolio &amp; References: </span>
                  Interactive case studies available at github.com/Emmyiwa; professional and
                  academic referees available upon request.
                </li>
              </ul>
            </section>
          </div>

          {/* Page 2 Footer */}
          <footer className="mt-7 border-t border-slate-200 pt-2.5 flex items-center justify-between text-[10.5px] text-slate-500">
            <span>{PROFILE.name} | Resume</span>
            <span>Page 2 of 2</span>
          </footer>
        </article>
      </div>
    </div>
  );
}
