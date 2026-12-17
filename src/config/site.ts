export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  summary: string;
  items: string[];
}

export const siteConfig = {
  brand: 'XPZ',
  companyName: 'XPZ COMPANY',
  role: 'INDEPENDENT SOFTWARE STUDIO',
  location: 'Based in Brazil · Working worldwide',
  availability: {
    status: 'Available for opportunities',
    available: true,
  },
  // Replace with your real contact details before deploying
  contact: {
    email: 'contact@xpzcompany.example',
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME',
    linkedinUrl: 'https://linkedin.com/in/YOUR_LINKEDIN_USERNAME',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
  hero: {
    headlineTop: 'CODE.',
    headlineMiddle: 'DESIGN.',
    headlineAccent: 'SOLVE.',
    subheadline:
      "I'm XPZ — an independent software developer building modern web applications, practical software solutions, and intelligent automations.",
    marqueeItems: [
      'WEB ENGINEERING',
      'PYTHON SYSTEMS',
      'WORKFLOW AUTOMATION',
      'FULL-STACK ARCHITECTURE',
      'XPZ COMPANY',
    ],
  },
  about: {
    paragraphs: [
      "I'm a developer from Brazil interested in building useful software, exploring technology, and solving problems through code.",
      'My work combines practical engineering, curiosity, and a constant drive to improve.',
      'I enjoy understanding how systems work, building things from scratch, and turning ideas into functional products.',
    ],
    facts: [
      { label: 'STUDIO / ALIAS', value: 'XPZ Company (XPZ)' },
      { label: 'BASE', value: 'Brazil — Remote Worldwide' },
      { label: 'DISCIPLINE', value: 'Web, Python & Automation' },
      { label: 'STATUS', value: 'Open for select projects' },
    ],
  },
  skills: [
    {
      index: '01',
      category: 'FRONTEND',
      summary: 'Interactive interfaces, strict typing, and responsive motion.',
      items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      index: '02',
      category: 'BACKEND',
      summary: 'Structured services, API design, and automation engines.',
      items: ['Python', 'FastAPI', 'REST APIs'],
    },
    {
      index: '03',
      category: 'DATABASE',
      summary: 'Relational data modeling and persistent storage.',
      items: ['SQLite', 'PostgreSQL'],
    },
    {
      index: '04',
      category: 'TOOLS',
      summary: 'Version control, Linux environments, and build tooling.',
      items: ['Git', 'GitHub', 'Linux', 'Vite'],
    },
  ] satisfies SkillGroup[],
  contactSection: {
    headline: 'Have something worth building?',
    subtext: "I'm open to interesting projects, collaborations, and opportunities.",
  },
} as const;
