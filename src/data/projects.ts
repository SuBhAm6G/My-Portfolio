export interface ProjectItem {
  id: string;
  doorId: string;
  title: string;
  tagline: string;
  summary: string;
  liveBadge?: string;
  status: string;
  year: string;
  stack: string[];
  highlights: string[];
  metrics: Array<{ label: string; value: string }>;
  liveUrl?: string;
  repoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'indian-salary-dashboard',
    doorId: 'analytics',
    title: 'IndianSalaryDashboard',
    tagline: 'Interactive Indian salary analytics & compensation insight dashboard',
    summary:
      'Explores Indian tech and corporate compensation trends across roles, experience tiers, locations, and skill clusters—turning noisy salary datasets into clean comparative views.',
    status: 'Open Source',
    year: '2025 — 2026',
    stack: ['Python', 'Data Analytics', 'Visualization', 'EDA', 'Dashboarding'],
    highlights: [
      'Structured compensation breakdown by role, city, and experience band',
      'Outlier-aware aggregations comparing median vs. upper-quartile pay',
      'Built for fast filtering and clear recruiter/candidate benchmarking',
    ],
    metrics: [
      { label: 'Focus', value: 'Compensation EDA' },
      { label: 'Domain', value: 'Indian Tech Market' },
    ],
    repoUrl: 'https://github.com/SuBhAm6G/IndianSalaryDashboard',
  },
  {
    id: 'civiceye',
    doorId: 'aiml',
    title: 'CivicEye',
    tagline: 'Edge-AI urban littering surveillance prototype (AMD AI Slingshot)',
    summary:
      'Autonomous computer vision system built to detect urban littering events in real time from video feeds, pairing lightweight object detection with a live web monitoring backend.',
    liveBadge: 'AMD AI Slingshot',
    status: 'Prototype',
    year: 'FEB 2026',
    stack: ['YOLOv8', 'OpenCV', 'Flask', 'Python', 'Edge AI'],
    highlights: [
      'Real-time frame ingestion and bounding-box inference with YOLOv8 + OpenCV',
      'Flask server delivering event alerts and inspection streams with low overhead',
      'Engineered for edge deployment constraints under hackathon timelines',
    ],
    metrics: [
      { label: 'Pipeline', value: 'YOLOv8 + OpenCV' },
      { label: 'Runtime', value: 'Flask Edge Stream' },
    ],
    repoUrl: 'https://github.com/SuBhAm6G/CivicEye',
  },
  {
    id: 'dsa-tracker',
    doorId: 'dsa',
    title: 'DSA Tracker',
    tagline: 'Live algorithmic progress & streak platform serving 100+ active users',
    summary:
      'Production web application built to help students stay consistent through structured Data Structures & Algorithms practice, problem tracking, and daily momentum.',
    liveBadge: '100+ Active Users',
    status: 'Live Product',
    year: '2026',
    stack: ['Full-Stack Web', 'DSA', 'Product Analytics', 'UI/UX', 'Production'],
    highlights: [
      'Organically grew to 100+ real-life active users across coding prep cohorts',
      'Tracks topic coverage, difficulty distribution, and daily solving streaks',
      'Designed for zero-friction daily check-ins on both desktop and mobile',
    ],
    metrics: [
      { label: 'Active Users', value: '100+' },
      { label: 'Domain', value: 'dsa.geekonix.in' },
    ],
    liveUrl: 'https://dsa.geekonix.in',
    repoUrl: 'https://github.com/SuBhAm6G/DSA_Tracker',
  },
  {
    id: 'sansati-challenge-6',
    doorId: 'fullstack',
    title: 'Sansati (Challenge-6)',
    tagline: 'Expressive interactive web build showcasing rapid AI-assisted product craft',
    summary:
      'High-velocity web experience crafted with modern interactive patterns, clean visual hierarchy, and responsive layout engineering.',
    status: 'Shipped',
    year: '2025 — 2026',
    stack: ['Web', 'Interactive UI', 'Responsive CSS', 'Rapid Prototyping'],
    highlights: [
      'Demonstrates rapid concept-to-deployment execution with strong visual polish',
      'Clean responsive layout and tactile interaction design across viewports',
      'Structured repository ready for iterative feature expansion',
    ],
    metrics: [
      { label: 'Craft', value: 'Vibe Coded Web' },
      { label: 'Delivery', value: 'Full Stack' },
    ],
    repoUrl: 'https://github.com/SuBhAm6G/Challenge-6',
  },
];
