export interface ProjectLink {
  label: string;
  icon: string;
  url: string;
  type: 'gh' | 'demo';
}

export interface Project {
  id: string;
  title: string;
  category: 'fullstack' | 'backend' | 'frontend';
  image: string;
  alt: string;
  tags: string[];
  desc: string;
  links: ProjectLink[];
}

export interface SkillItem {
  img?: string;
  icon?: string;
  alt: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: SkillItem[];
}

export interface TimelineItem {
  date: string;
  title: string;
  institution: string;
  desc?: string;
  active?: boolean;
  muted?: boolean;
}

export type Theme = 'light' | 'dark';

export type FilterKey = 'all' | 'fullstack' | 'backend' | 'frontend';
