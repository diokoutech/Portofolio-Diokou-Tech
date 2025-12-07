export interface Skill {
  id: string;
  name: string;
  icon?: string;
  category: 'using-now' | 'learning' | 'other';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  codeUrl?: string;
  type: 'coded' | 'designed' | 'both';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export type FilterType = 'all' | 'coded' | 'designed';

