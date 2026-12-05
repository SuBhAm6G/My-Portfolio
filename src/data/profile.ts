export interface AbilityStat {
  label: string;
  value: string;
  note?: string;
}

export const PROFILE = {
  name: 'Subham Dhar',
  firstName: 'Subham',
  handle: 'SuBhAm6G',
  siteTitle: 'Subham Dhar (SuBhAm6G) — Data-Driven Builder & Engineer',
  siteDescription:
    'Portfolio of Subham Dhar (SuBhAm6G): Data Analytics, AI & ML Systems, DSA Tracker (100+ active users), and Full-Stack builds from Kolkata, India.',

  // Hero copy
  eyebrow: 'Data-Driven Builder · Creator of dsa.geekonix.in (100+ Active Users)',
  heroLine1: "Hi, I'm Subham.",
  heroLine2Prefix: 'I am a',
  notebookRoles: [
    'Data Analyst',
    'AI & ML Builder',
    'DSA Toolmaker',
    'Full-Stack Dev',
  ],
  primaryCtaLabel: 'Hire me',
  secondaryCtaLabel: 'See my work',

  // Location & live clock
  locationLabel: 'KOLKATA, INDIA',
  timeZone: 'Asia/Kolkata',
  heroBarMid: 'DATA-DRIVEN SOLUTIONS · 100+ USERS ON DSA.GEEKONIX.IN',
  heroBarScroll: 'SCROLL TO EXPLORE',

  // Portrait drop-in slot (place portrait.webp in public/images/portrait.webp)
  portrait: {
    imagePath: '/images/portrait.webp',
    alt: 'Portrait of Subham Dhar',
    monogram: 'SD',
    caption: 'KOLKATA · IST',
  },

  // 3D Holographic Ability Card
  abilityCard: {
    triggerLabel: 'My ability card',
    edition: '2026 EDITION · KOLKATA',
    cardTitle: 'Subham Dhar',
    cardRole: 'DATA ANALYTICS · AI/ML · FULL STACK',
    levelBadge: 'CGPA 8.8',
    stats: [
      { label: 'Live Product', value: '100+', note: 'DSA Tracker Users' },
      { label: 'Academic', value: '8.8', note: 'B.Tech CSBS CGPA' },
      { label: 'Core Stack', value: 'Python · SQL', note: 'ML, CV & Web' },
      { label: 'Key Builds', value: '4 Doors', note: 'Analytics to Edge AI' },
    ] as AbilityStat[],
    skills: ['Python', 'SQL', 'YOLOv8', 'OpenCV', 'Flask', 'TypeScript', 'Pandas', 'BI Dashboards'],
    backSummary:
      'Computer Science & Business Systems engineer turning raw data, computer vision, and algorithmic tooling into fast, human-friendly products.',
    backHighlight: 'Creator of dsa.geekonix.in · AMD AI Slingshot Builder (CivicEye)',
    flipHint: 'Click card to flip · Move cursor to tilt',
  },

  // Story section header
  story: {
    eyebrow: 'My story',
    heading: "Let's go back in time.",
    initialWhen: '2026 — NOW',
    initialYear: '2026',
  },

  // Footer copy
  footer: {
    availabilityBadge: 'OPEN TO DATA & TECH ROLES',
    headingLine1: 'Need data-driven solutions?',
    headingLine2: "Let's build it together.",
    description:
      "I'm targeting Data Analytics, Data Science, and Software Engineering roles—and always excited to collaborate on impactful analytics, AI, or product builds.",
    primaryCtaLabel: 'Hire me',
    secondaryCtaLabel: 'See my work',
    // Swap to 'SUBHAM DHAR' anytime
    watermark: 'SuBhAm6G',
    copyright: '© 2026 Subham Dhar (SuBhAm6G). Built with Astro.',
    statusLines: [
      'Open to Data & Tech roles',
      'Kolkata, India (IST)',
    ],
  },

  // Optional flags
  features: {
    showCookieToast: false, // Set true if you add Google Analytics later
  },
} as const;
