export interface TimelineMilestone {
  id: string;
  year: string;
  dateRange: string;
  title: string;
  org: string;
  bullets: string[];
  ambientColor: string;
  isNow?: boolean;
}

export const TIMELINE: TimelineMilestone[] = [
  {
    id: 'now-dsa-data',
    year: '2026',
    dateRange: '2026 — NOW',
    title: 'Creator & Data Builder',
    org: 'dsa.geekonix.in & Data Roles Prep',
    bullets: [
      'Built and shipped DSA Tracker (dsa.geekonix.in), organically growing to 100+ real-life active users.',
      'Designing end-to-end data analytics pipelines, dashboards, and AI/ML solutions targeting Data Analytics & Data Science roles.',
    ],
    ambientColor: 'rgba(122, 134, 112, 0.22)',
    isNow: true,
  },
  {
    id: 'feb-2026-civiceye',
    year: '2026',
    dateRange: 'FEB 2026',
    title: 'Edge-AI Hackathon Builder — CivicEye',
    org: 'AMD AI Slingshot',
    bullets: [
      'Engineered CivicEye, an autonomous edge-AI littering detection prototype powered by YOLOv8, OpenCV, and Flask.',
      'Authored multi-language competitive debugging challenges for university coding events.',
    ],
    ambientColor: 'rgba(74, 53, 64, 0.20)',
  },
  {
    id: '2025-2026-builds',
    year: '2025',
    dateRange: '2025 — 2026',
    title: 'Analytics, Cloud & Full-Stack Projects',
    org: 'GitHub (SuBhAm6G) · AWS Academy · Google Cloud',
    bullets: [
      'Shipped IndianSalaryDashboard, Sansati (Challenge-6), and multiple data & web experiments on GitHub (SuBhAm6G).',
      'Completed cloud and machine learning foundations across AWS Academy and Google Cloud Skills Boost.',
    ],
    ambientColor: 'rgba(164, 85, 44, 0.18)',
  },
  {
    id: '2024-csbs',
    year: '2024',
    dateRange: '2024 — PRESENT',
    title: 'B.Tech in CSBS',
    org: 'Techno Main Salt Lake (MAKAUT) · 8.8 CGPA',
    bullets: [
      'Pursuing Computer Science & Business Systems (8.8 CGPA), blending core engineering, DBMS, and algorithms with business-oriented analytics.',
    ],
    ambientColor: 'rgba(34, 48, 74, 0.18)',
  },
];
