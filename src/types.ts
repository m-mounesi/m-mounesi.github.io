export interface LinkItem {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  points: string[];
  stack: string[];
  href: string;
}

export interface SkillGroup {
  area: string;
  items: string[];
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  about: string[];
  links: LinkItem[];
  projects: Project[];
  skills: SkillGroup[];
  collaboration: string;
  footerNote: string;
}
