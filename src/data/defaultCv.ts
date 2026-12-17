import { CvData, SectionKey } from '../types/cv';

export const ACCENT_PRESETS = [
  { name: 'Slate Ink', hex: '#0f172a' },
  { name: 'Cobalt', hex: '#1d4ed8' },
  { name: 'Emerald', hex: '#047857' },
  { name: 'Burgundy', hex: '#9f1239' },
  { name: 'Amber', hex: '#b45309' },
  { name: 'Teal', hex: '#0f766e' },
];

export const SECTION_LABELS: Record<SectionKey, string> = {
  summary: 'Professional Summary',
  experience: 'Work Experience',
  projects: 'Selected Projects',
  education: 'Education',
  skills: 'Skills & Technologies',
  certifications: 'Certifications & Awards',
};

export const DEFAULT_CV: CvData = {
  personal: {
    fullName: 'Elena Vance',
    jobTitle: 'Senior Product Engineer',
    email: 'elena.vance@example.com',
    phone: '+1 (415) 555-0192',
    location: 'San Francisco, CA',
    website: 'elenavance.dev',
    linkedin: 'linkedin.com/in/elenavance',
    github: 'github.com/elenavance',
    summary:
      'Product-minded Senior Software Engineer with 7+ years of experience building high-performance web applications, design systems, and collaborative SaaS tools. Focused on crisp UX, resilient frontend architecture, and measurable business outcomes.',
  },
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Frontend Engineer',
      company: 'Linearis Cloud',
      location: 'San Francisco, CA',
      startDate: 'Mar 2023',
      endDate: 'Present',
      current: true,
      highlights: [
        'Architected a real-time collaborative canvas in React and TypeScript, reducing median interaction latency by 42% across 180k monthly active users.',
        'Led the v3 Design System migration across 14 product surfaces, cutting CSS bundle size by 38% and achieving WCAG 2.1 AA compliance.',
        'Mentored 5 mid-level engineers through bi-weekly architecture reviews and instituted automated visual regression testing.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Software Engineer II',
      company: 'Northstar Analytics',
      location: 'Seattle, WA',
      startDate: 'Jul 2020',
      endDate: 'Feb 2023',
      current: false,
      highlights: [
        'Built an interactive SQL & metric explorer with virtualized data tables capable of rendering 500k+ rows smoothly at 60fps.',
        'Partnered with Product and Data teams to ship self-serve dashboard templates, driving a 26% lift in enterprise trial-to-paid conversion.',
        'Refactored legacy state management to modular query caching, eliminating redundant API calls by 55%.',
      ],
    },
    {
      id: 'exp-3',
      role: 'Frontend Developer',
      company: 'Studio Harbor',
      location: 'Portland, OR',
      startDate: 'Jun 2018',
      endDate: 'Jun 2020',
      current: false,
      highlights: [
        'Delivered responsive marketing and e-commerce web apps for 12+ client launches using React, Next.js, and Tailwind CSS.',
        'Improved Lighthouse performance scores from 64 to 98+ through code splitting, image optimization, and edge caching.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'PulseDiff — Visual API Changelog',
      role: 'Creator & Maintainer',
      url: 'github.com/elenavance/pulsediff',
      highlights: [
        'Open-source CLI and web diff viewer for OpenAPI schemas with 2.4k+ GitHub stars and automated GitHub Action integration.',
      ],
    },
    {
      id: 'proj-2',
      name: 'TypeScale Studio',
      role: 'Co-creator',
      url: 'typescale.studio',
      highlights: [
        'Interactive typographic scale generator exporting CSS variables and Tailwind configs, used by 15k+ designers monthly.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Computer Science',
      school: 'University of Washington',
      location: 'Seattle, WA',
      startDate: '2014',
      endDate: '2018',
      details: 'Magna Cum Laude • Minor in Human-Computer Interaction',
    },
  ],
  skills: [
    {
      id: 'sk-1',
      category: 'Languages & Core',
      items: ['TypeScript', 'JavaScript (ES2024)', 'HTML5 / CSS3', 'SQL', 'Python'],
    },
    {
      id: 'sk-2',
      category: 'Frameworks & UI',
      items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Radix UI', 'Framer Motion'],
    },
    {
      id: 'sk-3',
      category: 'Tooling & Testing',
      items: ['Playwright', 'Vitest', 'GraphQL', 'Docker', 'CI/CD', 'Figma'],
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Developer — Associate',
      issuer: 'Amazon Web Services',
      year: '2024',
    },
  ],
  settings: {
    template: 'editorial',
    accentColor: '#1d4ed8',
    fontStyle: 'sans',
    pageSize: 'A4',
    density: 'comfortable',
    sectionOrder: [
      'summary',
      'experience',
      'projects',
      'skills',
      'education',
      'certifications',
    ],
    hiddenSections: [],
  },
};

export const BLANK_CV: CvData = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
  },
  experience: [],
  projects: [],
  education: [],
  skills: [],
  certifications: [],
  settings: { ...DEFAULT_CV.settings },
};
