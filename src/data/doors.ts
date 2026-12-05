export interface DoorItem {
  id: string;
  index: number;
  label: string;
  plateText: string;
  subtitle: string;
  cursorText: string;
  color: string;
  colorDark: string;
  checklist: string[];
  ctaLabel: string;
  isSecret?: boolean;
}

export const DOORS_SECTION = {
  srTitle: 'My work, one door per discipline',
  wallHeadline: 'Magic happens behind the doors',
  mobileTapHint: 'Tap door to inspect builds',
} as const;

export const DOORS: DoorItem[] = [
  {
    id: 'analytics',
    index: 0,
    label: 'Data Analytics',
    plateText: 'DATA ANALYTICS',
    subtitle: 'PIPELINES, BI & COMPENSATION INSIGHTS',
    cursorText: 'Explore Data ↗',
    color: '#22304a',
    colorDark: '#1c2840',
    checklist: [
      'Exploratory data analysis & cleaning',
      'Interactive KPI & salary dashboards',
      'SQL modeling & trend segmentation',
      'Statistical benchmarking & visual clarity',
      'Decision-ready executive reporting',
    ],
    ctaLabel: 'Open Data Analytics builds',
  },
  {
    id: 'aiml',
    index: 1,
    label: 'AI & ML Systems',
    plateText: 'AI & ML SYSTEMS',
    subtitle: 'COMPUTER VISION, EDGE AI & INFERENCE',
    cursorText: 'Open AI & ML ↗',
    color: '#4a3540',
    colorDark: '#3f2d37',
    checklist: [
      'Real-time YOLOv8 object detection',
      'OpenCV frame & spatial pipelines',
      'Flask lightweight inference serving',
      'Edge-AI surveillance prototyping',
      'Cloud ML foundations (AWS & GCP)',
    ],
    ctaLabel: 'Open AI & ML builds',
  },
  {
    id: 'dsa',
    index: 2,
    label: 'DSA Tooling',
    plateText: 'DSA TOOLING',
    subtitle: 'LIVE PRODUCT · 100+ ACTIVE USERS',
    cursorText: 'Inspect DSA App ↗',
    color: '#7a8670',
    colorDark: '#66705d',
    checklist: [
      'Live at dsa.geekonix.in (100+ users)',
      'Structured topic & sheet progression',
      'Daily streak & consistency tracking',
      'Fast, low-friction student UX',
      'Built for real campus & prep workflows',
    ],
    ctaLabel: 'Open DSA Tooling builds',
  },
  {
    id: 'fullstack',
    index: 3,
    label: 'Vibe Coded Web & Full Stack',
    plateText: 'FULL STACK WEB',
    subtitle: 'RAPID PRODUCT CRAFT & INTERACTIVE UI',
    cursorText: 'View Web Builds ↗',
    color: '#a4552c',
    colorDark: '#8c4826',
    checklist: [
      'Expressive editorial & interactive UI',
      'Rapid AI-assisted product iteration',
      'Full-stack web architecture & APIs',
      'Mobile-first 60fps CSS & motion',
      'Clean, maintainable TypeScript systems',
    ],
    ctaLabel: 'Open Web & Full Stack builds',
  },
];
