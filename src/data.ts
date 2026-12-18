/**
 * Single source of truth for George Hanna's portfolio.
 * Edit this file to update copy, projects, links, experience, skills, or certifications.
 * Every fact below is grounded strictly in the attached resume and prompt.
 * Fields marked with [ADD: ...] need real URLs or details filled in before publishing.
 */

export type ProjectCategory = 'Full Stack' | 'Frontend' | 'AI & Automation';

export interface ProfileData {
  name: string;
  headline: string;
  intro: string;
  about: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubHandle: string;
  secondaryGithubUrl: string;
  secondaryGithubHandle: string;
  cvPath: string;
  cvDownloadName: string;
}

export interface ProfileHighlight {
  value: string;
  label: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  dates: string;
  location: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  logo?: string;
  dates: string;
  location?: string;
  note?: string;
  /** Optional internship certificate image, opened in a new tab. */
  certificate?: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  badge?: string;
  category: ProjectCategory;
  /** Optional path or URL to a project screenshot. When omitted, a styled text header is shown. */
  image?: string;
  role: string;
  problemSolution: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface AdditionalProjectItem {
  title: string;
  stack: string;
  summary: string;
}

export interface SkillGroup {
  group: 'Frontend' | 'Backend' | 'AI & Automation' | 'Tools';
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  /** Optional certificate images in /public/certificates. Missing files are hidden automatically. */
  images?: string[];
}

export const PROFILE: ProfileData = {
  name: 'George Hanna',
  headline: 'Full Stack Developer · React & AI Automation',
  intro:
    '4th-year Computer Engineering student at the German University in Cairo (graduating 06/2027) building responsive React frontends, REST-backed full-stack web apps, and LLM automation workflows. Based in Cairo and open to junior software engineering roles, full-stack work, and freelance projects remotely.',
  about:
    'I am a 4th-year Computer Engineering student at the German University in Cairo, graduating in June 2027. I turn UI designs into responsive React and TypeScript applications wired to REST APIs, databases, and automation workflows. I have shipped a live e-commerce store for a real client, built features in teams of four and ten, and hold the Meta Front-End Developer Professional Certificate. I am targeting Full Stack, Junior Software Engineer, and freelance work.',
  location: 'Cairo, Egypt',
  availability: 'Open to remote roles & freelance',
  email: 'george.samehsm@gmail.com',
  phone: '+20 120 575 8860',
  linkedinUrl: 'https://linkedin.com/in/george-sameh-7b1522184',
  linkedinLabel: 'linkedin.com/in/george-sameh-7b1522184',
  githubUrl: 'https://github.com/TheQuietBeatle',
  githubHandle: 'TheQuietBeatle',
  secondaryGithubUrl: 'https://github.com/THEbeatles1970',
  secondaryGithubHandle: 'THEbeatles1970',
  cvPath: '/resume.pdf',
  cvDownloadName: 'George_Hanna_CV.pdf',
};

export const PROFILE_HIGHLIGHTS: ProfileHighlight[] = [
  { value: '06/2027', label: 'Expected B.Sc. graduation, GUC' },
  { value: '4', label: 'Engineering & IT internships' },
  { value: '1', label: 'Live client e-commerce store shipped' },
  { value: '4', label: 'Certifications completed' },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Sc. Computer Science and Engineering',
  school: 'German University in Cairo (GUC)',
  dates: '09/2023 – expected 06/2027',
  location: 'Cairo, Egypt',
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'ogtech',
    certificate: '/certificates/internships/ogtech.png',
    role: 'Full Stack Engineer Intern',
    company: 'OGTech for ID Systems & IT',
    logo: 'https://www.google.com/s2/favicons?domain=ogtech.com&sz=128',
    dates: '08/2026 – 10/2026',
    location: 'Cairo',
    bullets: [
      'Built NurseryLink with one teammate: a nursery management web app with parent, teacher and admin portals, delivering 12 routes and 38 React components (React 19, TypeScript, Express, PostgreSQL).',
      'Cut the teacher dashboard from one API request per child to a single query, on a 45-endpoint REST API over an 18-table PostgreSQL schema.',
      'Added JWT authentication and privilege checks across 14 of 15 route modules, and automated fever alerts sent to parents by email and in-app notification.',
    ],
  },
  {
    id: 'flyrank',
    role: 'AI Engineering Intern, Front-End Track',
    company: 'FlyRank AI',
    logo: 'https://www.google.com/s2/favicons?domain=flyrank.ai&sz=128',
    dates: '08/2026',
    bullets: [
      'Engineered an offline-first sync module for a nursery-management PWA, with an IndexedDB outbox, exponential-backoff retries and captive-portal detection.',
      // [ADD: second impact bullet or measurable outcome from FlyRank AI internship]
    ],
  },
  {
    id: 'orange',
    certificate: '/certificates/internships/orange.png',
    role: 'Core Network & Security Operations Intern',
    company: 'Orange Egypt',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Orange_logo.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
    dates: '08/2026 – 09/2026',
    location: 'Smart Village',
    note: 'Other internship',
    bullets: [
      'Evaluated firewall architectures and OSI/TCP-IP data flow within core network and security operations.',
    ],
  },
  {
    id: 'orascom',
    role: 'IT Technician Intern',
    company: 'Orascom Construction',
    logo: 'https://manhom.majarracdn.cloud/mgmt/images/4448/1730116116/%D8%A3%D9%88%D8%B1%D8%A7%D8%B3%D9%83%D9%88%D9%85-%D9%84%D9%84%D8%A5%D9%86%D8%B4%D8%A7%D8%A1%D8%A7%D8%AA.webp',
    dates: '07/2025 – 08/2025',
    location: 'Cairo',
    note: 'Other internship',
    bullets: [
      'Managed Azure VMs, Microsoft Intune and Active Directory.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'youanna',
    title: 'Pieces of Art by Youanna',
    badge: 'Freelance · Live',
    category: 'Full Stack',
    image: '/screenshots/youanna.png',
    role: 'Freelance Developer',
    problemSolution:
      'An Egyptian jewelry and perfume brand needed an online shop → Built and deployed a live storefront with custom personalization, location pricing and order management.',
    highlights: [
      '19 routes, 37 React components, 8 custom hooks and a 37-endpoint REST API with catalog filters, gold/silver variants, photo upload, promo engine (codes, buy 2 get 1, timed sales) and EGP/USD pricing by location.',
      'Admin panel for products, orders and promos with JWT auth, rate limiting and WhatsApp/email order alerts.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS v4', 'zustand', 'FastAPI', 'MongoDB', 'Google Stitch'],
    liveUrl: 'https://pieces-of-art.vercel.app',
    // [ADD: githubUrl]
  },
  {
    id: 'nurserylink',
    title: 'NurseryLink',
    badge: 'Team of 2 · OGTech',
    category: 'Full Stack',
    image: '/screenshots/nurserylink.png',
    role: 'Full Stack Developer',
    problemSolution:
      'Nurseries needed unified parent, teacher and admin portals with rapid health alerting → Built a multi-portal app with automated email and in-app fever notifications.',
    highlights: [
      '12 routes and 38 React components backed by a 45-endpoint REST API on an 18-table PostgreSQL schema.',
      'Any reading of 38.0 °C or above emails every linked parent through Resend and sends an in-app notification in one transaction.',
    ],
    stack: ['React 19', 'TypeScript', 'Express 5', 'PostgreSQL', 'Resend', 'JWT'],
    githubUrl: 'https://github.com/TheQuietBeatle/NurseryLink',
    // [ADD: liveUrl]
  },
  {
    id: 'inbox-reply-monitor',
    title: 'Inbox Reply Monitor',
    badge: 'Workflow Automation',
    category: 'AI & Automation',
    image: '/screenshots/inbox-reply-monitor.png',
    role: 'Developer',
    problemSolution:
      'Recruiter replies were getting buried under job alerts and newsletters → Built an AI pipeline that watches my inbox and pings me on Telegram the moment an internship reply arrives.',
    highlights: [
      'Gmail API (OAuth2) checks the inbox every 5 minutes; Llama 3.3 via Groq classifies each email as interview invite, reply received, rejection or irrelevant.',
      'Sends a color-coded Telegram summary, runs in a Docker container, and costs $0/month on free tools.',
    ],
    stack: ['n8n', 'Gmail API', 'Groq Llama 3.3', 'Telegram Bot API', 'Docker'],
    // [ADD: githubUrl]
  },
  {
    id: 'guc-talent-marketplace',
    title: 'GUC Talent Marketplace (Power-Puff)',
    badge: 'Team of 4',
    category: 'Frontend',
    image: '/screenshots/guc-talent-marketplace.png',
    role: 'Frontend Developer',
    problemSolution:
      'Students, employers and instructors needed a single structured recruiting workflow → Built a role-gated SPA with a 6-stage invitation lifecycle and drag-and-drop Kanban board.',
    highlights: [
      '28+ routes powered by a layered Context API architecture.',
      'Dedicated role-gated views connecting students, employers and instructors.',
    ],
    stack: ['React 19', 'Vite', 'Material UI', 'Context API'],
    // [ADD: githubUrl]
    // [ADD: liveUrl]
  },
  {
    id: 'push-pray',
    title: 'Push-Pray: GUC Schedule Manager',
    badge: 'Team of ~10',
    category: 'Full Stack',
    image: '/screenshots/push-pray.png',
    role: 'Frontend Developer (55 commits)',
    problemSolution:
      'Academic scheduling and extra-hours requests involved multi-role tracking → Designed and shipped React pages for students, advisors and coordinators from Google Stitch screens.',
    highlights: [
      'Includes transcript view, request-handling pages with server-side search and filters, and status colour-coded cards.',
      'Extra-hours request and payment flow (per-term hour caps, status history, advisor withdrawal) plus jsPDF schedule print/download.',
    ],
    stack: ['React 19', 'Vite', 'React Router 7', 'Tailwind CSS 4', 'axios', 'Express 5', 'MongoDB', 'jsPDF'],
    // [ADD: githubUrl]
    // [ADD: liveUrl]
  },
  {
    id: 'smart-home-dashboard',
    title: 'Smart Home Dashboard',
    badge: 'Touch-first UI',
    category: 'Frontend',
    image: '/screenshots/smart-home-dashboard.png',
    role: 'Developer',
    problemSolution:
      'Wall-mounted home controls need clear, touch-friendly layouts → Built a 7-inch 1280×800 tablet dashboard with rearrangeable widgets and optional live sync.',
    highlights: [
      '10 rearrangeable widgets arranged on a swipeable 12-column grid.',
      'Includes mock-data mode and optional two-way Home Assistant sync.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Home Assistant'],
    // [ADD: githubUrl]
    // [ADD: liveUrl]
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProjectItem[] = [
  {
    title: 'CinePulse (Movie Explorer)',
    stack: 'React 19 · TypeScript · Tailwind CSS · Firebase · OMDB REST API',
    summary: 'Debounced search, filters and pagination, Firebase-synced watchlist, protected route and offline mock-data fallback.',
  },
  {
    title: 'Accessible Components Playground',
    stack: 'React · TypeScript · Radix UI',
    summary: 'ARIA modal, tabs and disclosure patterns.',
  },
  {
    title: 'Cassette Retro Music Player',
    stack: 'HTML5 · CSS3 · JavaScript',
    summary: 'Browser-based retro music player.',
  },
  {
    title: 'DoomsGame 2D Tower Defense',
    stack: 'C++ · OpenGL',
    summary: 'Collisions, projectiles and combat loop.',
  },
  {
    title: 'Sanctum 3D Walkthrough',
    stack: 'C++17 · OpenGL 3.3',
    summary: 'Engine, model loader, shaders and player movement.',
  },
  {
    title: 'Tomasulo Simulator',
    stack: 'C++ · Dear ImGui',
    summary: 'Hardware scheduling simulator built in a team of 6.',
  },
  {
    title: 'Embedded Robot Arm',
    stack: 'Raspberry Pi Pico W',
    summary: 'Motor, servo and gripper drivers.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: 'Frontend',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript',
      'React.js (React 19, Vite, React Router)',
      'Tailwind CSS',
      'Bootstrap',
      'Material UI',
      'Radix UI',
      'Responsive design',
      'Accessibility (WAI-ARIA)',
      'Context API',
      'zustand',
      'JSON',
      'axios',
      'IndexedDB',
      'jsPDF',
    ],
  },
  {
    group: 'Backend',
    items: [
      'Node.js',
      'Express (Express 5)',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'MongoDB',
      'SQL Server',
      'JWT authentication',
      'Firebase',
      'Resend',
    ],
  },
  {
    group: 'AI & Automation',
    items: [
      'n8n',
      'Groq Llama 3.3',
      'Gmail API',
      'Claude Code (AI-assisted development)',
      'Google Stitch (design to code)',
    ],
  },
  {
    group: 'Tools',
    items: [
      'Git',
      'GitHub',
      'Vercel',
      'VS Code',
      'Docker (basic)',
      'Jest',
      'Azure VMs',
      'Microsoft Intune',
      'Active Directory',
    ],
  },
];

export const OTHER_LANGUAGES: string[] = ['C++', 'Java', 'Python', 'C#'];

export const SPOKEN_LANGUAGES: string[] = [
  'Arabic (native)',
  'English (fluent)',
  'German (intermediate)',
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta',
    images: [
      '/certificates/meta-intro-front-end.png',
      '/certificates/meta-programming-javascript.png',
      '/certificates/meta-react-basics.png',
    ],
  },
  {
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    images: ['/certificates/azure-az900.png'],
  },
  {
    title: 'Scrimba TypeScript, Tailwind CSS and Express.js',
    issuer: 'Scrimba',
    images: [
      '/certificates/scrimba-typescript.png',
      '/certificates/scrimba-tailwind.png',
      '/certificates/scrimba-express.png',
    ],
  },
  {
    title: 'Anthropic AI Fluency, Claude 101, Claude Code 101',
    issuer: 'Anthropic',
    images: [
      '/certificates/anthropic-ai-fluency.png',
      '/certificates/anthropic-claude-101.png',
      '/certificates/anthropic-claude-code-101.png',
    ],
  },
];
