export type ProjectStatus = 'Personal Project' | 'Concept / In Development';

export type ProjectVisualType = 'block-rush' | 'nexus' | 'flowforge';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  visualType: ProjectVisualType;
  visualLabel: string;
  // Replace placeholder URLs with actual repository and live deployment URLs
  githubUrl: string;
  liveUrl: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'block-rush',
    number: '01',
    title: 'BLOCK//RUSH',
    category: 'Interactive Web Application',
    description:
      'An interactive educational board game designed to make financial education more engaging through game mechanics and digital experiences.',
    technologies: ['React', 'TypeScript', 'Phaser', 'Zustand'],
    status: 'Personal Project',
    visualType: 'block-rush',
    visualLabel: 'SYSTEM 01 // BOARD MECHANICS',
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/block-rush',
    liveUrl: 'https://example.com/block-rush-demo',
  },
  {
    id: 'nexus',
    number: '02',
    title: 'NEXUS',
    category: 'Business Intelligence / Full-stack',
    description:
      'A data analytics platform concept focused on transforming raw datasets into structured insights through interactive dashboards.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI'],
    status: 'Concept / In Development',
    visualType: 'nexus',
    visualLabel: 'CONCEPT 02 // DATA ARCHITECTURE',
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/nexus',
    liveUrl: 'https://example.com/nexus-concept',
  },
  {
    id: 'flowforge',
    number: '03',
    title: 'FLOWFORGE',
    category: 'Workflow Automation',
    description:
      'A workflow automation platform concept designed to connect tasks, execute processes, and simplify repetitive operations.',
    technologies: ['Python', 'FastAPI', 'React', 'REST APIs'],
    status: 'Concept / In Development',
    visualType: 'flowforge',
    visualLabel: 'CONCEPT 03 // PIPELINE ENGINE',
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/flowforge',
    liveUrl: 'https://example.com/flowforge-concept',
  },
];
