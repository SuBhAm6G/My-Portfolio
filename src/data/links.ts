export interface LinkItem {
  label: string;
  href: string;
  external?: boolean;
  action?: 'contact' | 'drawer';
  doorId?: string;
}

export const LINKS = {
  email: 'subhamdharoff@gmail.com',
  github: 'https://github.com/SuBhAm6G',
  githubHandle: 'SuBhAm6G',
  dsaTracker: 'https://dsa.geekonix.in',

  // Paste your URLs here whenever ready (empty string hides optional links cleanly)
  linkedin: '',
  resumeUrl: '', // e.g. '/resume.pdf' after placing resume.pdf in public/

  // Optional contact form endpoint (Web3Forms / Formspree).
  // When empty, submitting opens a pre-filled mailto: draft and offers 1-click email copy.
  formEndpoint: '',
  formProvider: 'mailto' as 'mailto' | 'formspree' | 'web3forms',
  web3formsAccessKey: '',
} as const;

export const NAV_LINKS: Array<{
  label: string;
  target: string;
  type: 'scroll' | 'door' | 'modal';
  doorId?: string;
}> = [
  { label: 'Home', target: '#home', type: 'scroll' },
  { label: 'Data Analytics', target: '#works', type: 'door', doorId: 'analytics' },
  { label: 'AI & ML', target: '#works', type: 'door', doorId: 'aiml' },
  { label: 'DSA Tooling', target: '#works', type: 'door', doorId: 'dsa' },
  { label: 'Full Stack', target: '#works', type: 'door', doorId: 'fullstack' },
  { label: 'My story', target: '#about', type: 'scroll' },
  { label: 'Contact', target: '#contact', type: 'modal' },
];
