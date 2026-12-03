import { getCollection } from 'astro:content';

export const sitePath = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export const media = (file: string) => sitePath(`media/${file}`);
export const projectPath = (id: string) => sitePath(`projects/${id}/`);
export const projects = async () => (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

export const profile = {
  name: 'Abdulrahman Hossam',
  location: 'Giza, Egypt',
  email: 'a.hossam6142@gmail.com',
  github: 'https://github.com/Eruffy',
  linkedin: 'https://www.linkedin.com/in/abdulrahman-hossam1/',
};

export const tracks = {
  software: {
    name: 'Software Engineer',
    slug: 'software-engineer',
    intro: 'I build backend and full-stack applications, from relational data models and APIs to the interfaces people use every day.',
    label: 'Backend & full-stack development',
    skills: ['Python', 'FastAPI', 'PHP', 'JavaScript', 'Flutter', 'MySQL', 'Docker'],
  },
  qa: {
    name: 'QA Engineer',
    slug: 'qa-engineer',
    intro: 'I test software through real user workflows, document issues developers can act on, and write automated tests for repeatable checks.',
    label: 'ISTQB-certified software tester',
    skills: ['Exploratory testing', 'Test case design', 'Defect reporting', 'Cross-browser testing', 'pytest', 'flutter_test'],
  },
} as const;

export type Track = keyof typeof tracks;

