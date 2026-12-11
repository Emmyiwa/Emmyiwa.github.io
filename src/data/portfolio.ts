export type ProjectCategory = 'All' | 'Full-Stack Web' | 'Web + Mobile' | 'AI & EdTech';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featuredLabel?: string;
  summary: string;
  problem: string;
  solution: string;
  architectureFlow: string[];
  highlights: string[];
  roles: string[];
  stack: string[];
  desktopImage: string;
  mobileImage?: string;
  mobileSecondaryImage?: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
}

export const PROFILE = {
  name: 'Emmanuel Oluwabusola Iwalewa',
  shortName: 'Emmanuel Iwalewa',
  monogram: 'EOI',
  title: 'Full-Stack Web & Flutter Developer',
  experience: '2–3 Years',
  location: 'Lagos, Nigeria',
  timezone: 'WAT · UTC+1',
  availability: 'Available for Remote Roles & Freelance Projects',
  email: 'omobabaiwa1@gmail.com',
  phone: '+234 812 767 7752',
  github: 'https://github.com/Emmyiwa',
  linkedin: 'https://www.linkedin.com/in/emmanuel-iwalewa-52b871210',
  headline:
    'I engineer reliable multi-role web platforms, REST APIs, and cross-platform Flutter apps.',
  subheadline:
    'Full-stack developer with 2–3 years of hands-on experience building PHP & MySQL backends, React/Next.js interfaces, and API-connected Flutter mobile applications for commerce, logistics, and education.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shoplink-africa',
    number: '01',
    title: 'ShopLink Africa',
    subtitle: 'Multi-Role Mall & Merchant Ecosystem (Web + Flutter)',
    category: 'Web + Mobile',
    featuredLabel: 'Flagship · Web + Mobile',
    summary:
      'A full commerce platform connecting shopping mall bosses, branch admins, merchants, sales reps, and mobile shoppers through a unified PHP/MySQL REST API, React + TypeScript dashboard, and Flutter customer app.',
    problem:
      'Multi-branch retail malls need coordinated onboarding, merchant approval hierarchies, branch inventory visibility, and a fast mobile storefront for everyday customers.',
    solution:
      'Built a role-segmented web backend in PHP & MySQL paired with a modern React/TypeScript analytics dashboard and a cross-platform Flutter customer app featuring wallet top-ups, cart/checkout, order tracking, and geolocation support.',
    architectureFlow: [
      'Flutter Mobile & React UI',
      'PHP REST API & Token Auth',
      '5-Tier RBAC Layer',
      'MySQL Commerce Schema',
    ],
    highlights: [
      'Hierarchical role-based access control across Boss, Admin, Merchant, Sales Rep, and Customer accounts.',
      'Flutter mobile client built with Material 3, Riverpod/Provider state management, Dio HTTP client, and encrypted token storage.',
      'React + TypeScript dashboard powered by React Query, Zustand, and Recharts for merchant & revenue analytics.',
      'Geolocation capture and Paystack-ready checkout & receipt workflows connecting mobile and web portals.',
    ],
    roles: ['Boss', 'Admin', 'Merchant', 'Sales Rep', 'Customer App'],
    stack: ['PHP', 'MySQL', 'REST API', 'Flutter', 'Dart', 'React', 'TypeScript', 'Tailwind CSS'],
    desktopImage: '/images/projects/shoplink-admin.png',
    mobileImage: '/images/projects/shoplink-mobile-login.png',
    mobileSecondaryImage: '/images/projects/shoplink-mobile.png',
    imageAlt: 'ShopLink Africa Admin Dashboard and Flutter Mobile App',
    metrics: [
      { label: 'User Portals', value: '5 Roles' },
      { label: 'Platforms', value: 'Web + Mobile' },
      { label: 'Auth & Security', value: 'Token + RBAC' },
    ],
  },
  {
    id: 'courier-logistics',
    number: '02',
    title: 'Courier & Logistics Platform',
    subtitle: '6-Role Parcel Dispatch & Real-Time Waybill Tracking',
    category: 'Full-Stack Web',
    featuredLabel: 'Enterprise Workflow',
    summary:
      'An end-to-end courier operations platform supporting waybill tracking, counter bookings, dispatcher assignment, driver delivery updates, branch management, and executive reporting.',
    problem:
      'Courier teams lose parcel visibility when counter staff, dispatchers, drivers, and customers operate on disconnected spreadsheets or manual logs.',
    solution:
      'Architected a modular PHP & MySQL web application with six tailored role portals, shared auth middleware, asynchronous AJAX/API tracking endpoints, and automated operational reports.',
    architectureFlow: [
      'Public Waybill Lookup',
      'Auth & Role Middleware',
      '6 Operational Portals',
      'AJAX Dispatch & Reports',
    ],
    highlights: [
      'Instant public waybill tracking bar right from the landing page for zero-friction customer lookup.',
      'Six isolated role workflows: Admin, Branch Manager, Dispatcher, Driver, Counter Clerk, and Customer.',
      'Structured backend separation across API handlers, AJAX endpoints, database backups, and activity logs.',
      'Responsive dark-themed landing UI engineered with clean status badges and operational metrics.',
    ],
    roles: ['Admin', 'Manager', 'Dispatcher', 'Driver', 'Counter', 'Customer'],
    stack: ['PHP', 'MySQL', 'JavaScript', 'AJAX', 'REST API', 'Bootstrap', 'HTML5 / CSS3'],
    desktopImage: '/images/projects/courier-web.png',
    imageAlt: 'Courier & Logistics Platform landing and tracking interface',
    metrics: [
      { label: 'Role Portals', value: '6 Portals' },
      { label: 'Core Flow', value: 'Counter -> Driver' },
      { label: 'Tracking', value: 'Live Waybill' },
    ],
  },
  {
    id: 'ai-powered-lms',
    number: '03',
    title: 'AI-Powered Polytechnic LMS',
    subtitle: 'Adaptive Learning & Assessment Portal (31+ Departments)',
    category: 'AI & EdTech',
    featuredLabel: 'EdTech System',
    summary:
      'A unified digital learning and assessment platform built for Ogbonnaya Onu Polytechnic, Aba—supporting 31+ academic departments with matriculation-verified accounts and gamified study missions.',
    problem:
      'Students across diverse technical departments needed a centralized hub to practice departmental coursework, track mastery over time, and receive structured exam preparation.',
    solution:
      'Engineered a PHP & MySQL learning portal featuring Mission Mode XP progression, AI-calibrated quizzes, active user session tracking, and an administrative dashboard for managing departments and question banks.',
    architectureFlow: [
      'Matric Verification',
      '31+ Dept Question Banks',
      'Mission XP Quiz Engine',
      'Live Session Telemetry',
    ],
    highlights: [
      'Dynamic department & question bank engine scaling across 31+ polytechnic academic departments.',
      'Gamified Mission Mode with XP levels and progress bars to improve student engagement.',
      'Live system telemetry tracking active daily learners, department coverage, and session logs.',
      'Guided deployment wizard (`deploy.html` + `setup.php`) for rapid local or server installation.',
    ],
    roles: ['Student Portal', 'Admin Dashboard'],
    stack: ['PHP', 'MySQL', 'JavaScript', 'AJAX', 'HTML5 / CSS3', 'Session Auth'],
    desktopImage: '/images/projects/lms-web.png',
    imageAlt: 'AI-Powered Polytechnic LMS landing portal',
    metrics: [
      { label: 'Departments', value: '31+' },
      { label: 'Learning Mode', value: 'Mission + Quiz' },
      { label: 'Auth', value: 'Matric Verified' },
    ],
  },
  {
    id: 'oopolybot',
    number: '04',
    title: 'OOPolyBot Campus Assistant',
    subtitle: 'NLP & AI-Assisted Student Support Chatbot',
    category: 'AI & EdTech',
    featuredLabel: 'AI Integration',
    summary:
      'A 24/7 educational chatbot system answering student inquiries on courses, school fees, and campus administration using custom PHP NLP similarity matching with optional OpenAI fallback.',
    problem:
      'Academic offices face repetitive daily student inquiries around tuition fees, departmental programs, and registration rules.',
    solution:
      'Built a secure PDO-backed chat platform with real-time AJAX messaging, stop-word normalization and FAQ similarity scoring, external OpenAI API fallback via cURL, and admin chat moderation.',
    architectureFlow: [
      'Approved Student UI',
      'AJAX JSON Chat API',
      'PHP NLP FAQ Matcher',
      'OpenAI Fallback & Logs',
    ],
    highlights: [
      'Custom PHP text-processing & keyword similarity matcher that resolves common FAQs instantly without API latency.',
      'Optional OpenAI API fallback via cURL when student queries fall outside the curated FAQ database.',
      'Student registration with admin approval gating, hashed passwords, and PDO prepared statements.',
      'Dedicated admin panel for managing FAQs, reviewing chat transcripts, and configuring API keys.',
    ],
    roles: ['Approved Student', 'Administrator'],
    stack: ['PHP (PDO)', 'MySQL', 'OpenAI API', 'AJAX / JSON', 'JavaScript', 'Bootstrap'],
    desktopImage: '/images/projects/oopolybot-web.png',
    imageAlt: 'OOPolyBot Smart Campus Assistant interface',
    metrics: [
      { label: 'Availability', value: '24/7 Instant' },
      { label: 'Matching', value: 'NLP + OpenAI' },
      { label: 'Programs', value: '31 Covered' },
    ],
  },
];

export const CAPABILITIES = [
  {
    title: 'Full-Stack Web Applications',
    description:
      'End-to-end systems with authentication, role-based access control, admin dashboards, and clean relational databases.',
    tags: ['PHP', 'MySQL', 'PDO', 'RBAC'],
  },
  {
    title: 'Modern Frontend Engineering',
    description:
      'Responsive, accessible, fast-loading web interfaces with dark/light theming, clean state management, and sharp UI precision.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'REST APIs & Integrations',
    description:
      'Structured JSON APIs powering web dashboards and mobile clients, including payment verification (Paystack) and AI endpoints.',
    tags: ['REST APIs', 'Node.js', 'Go', 'JSON / AJAX'],
  },
  {
    title: 'Cross-Platform Flutter Apps',
    description:
      'API-connected Flutter mobile applications with clean Material UI, local token storage, and smooth cart, wallet, or dashboard flows.',
    tags: ['Flutter', 'Dart', 'Dio / HTTP', 'Provider / Riverpod'],
  },
];

export const STACK_GROUPS = [
  {
    group: 'Backend & Databases',
    items: ['PHP 8+', 'MySQL / MariaDB', 'PDO & Prepared SQL', 'Node.js', 'Go (Golang)', 'RESTful APIs'],
  },
  {
    group: 'Frontend & UI',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'],
  },
  {
    group: 'Mobile (Flutter)',
    items: ['Flutter', 'Dart', 'Riverpod / Provider', 'Dio & HTTP', 'Secure Storage', 'Material 3 UI'],
  },
  {
    group: 'Tools & Delivery',
    items: ['Git & GitHub', 'Composer', 'XAMPP / Apache', 'Responsive UI/UX', 'Paystack / OpenAI APIs', 'Clean Docs'],
  },
];

export const TIMEZONE_OVERLAP = [
  { region: 'Lagos (WAT)', offset: 'UTC+1', hours: '09:00 – 18:00', overlap: 'Base Working Hours', pct: 100 },
  { region: 'London (GMT)', offset: 'UTC+0', hours: '08:00 – 17:00', overlap: '8h Daily Overlap', pct: 89 },
  { region: 'Berlin / EU (CET)', offset: 'UTC+1', hours: '09:00 – 18:00', overlap: '9h Full Overlap', pct: 100 },
  { region: 'New York (EST)', offset: 'UTC-5', hours: '08:00 – 12:00', overlap: '4–5h Morning Overlap', pct: 55 },
];

export const EDUCATION = [
  {
    period: '2024 – 2026',
    title: 'Higher National Diploma (HND), Software & Web Development',
    institution: 'Ogbonnaya Onu Polytechnic, Aba, Abia State',
  },
  {
    period: '2020 – 2022',
    title: 'National Diploma (ND), Computer Science',
    institution: 'Ogbonnaya Onu Polytechnic, Aba, Abia State',
  },
];

export const CERTIFICATIONS = [
  {
    year: '2025',
    title: 'Certificate in Level 3 Frontend Web Development',
    issuer: 'Computer Professionals Registration Council of Nigeria (CPN)',
  },
  {
    year: '2024',
    title: 'Certificate in Computer Studies',
    issuer: 'Peter Akinola Foundation, Abeokuta, Ogun State',
  },
];
