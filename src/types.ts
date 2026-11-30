export interface Project {
  id: string;
  title: string;
  tagline?: string;
  description: string;
  longDescription?: string;
  thumbnailUrl: string;
  tags: string[];
  projectUrl?: string;
  isExternal: boolean;
  category: 'web' | 'design' | 'writing' | 'all';
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  description?: string;
}

export type CertificationCategory = 'all' | 'ai_tech' | 'design' | 'education' | 'competitions';

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  issueDate?: string;
  category: 'ai_tech' | 'design' | 'education' | 'competitions';
  imageUrl?: string;
  badgeIcon?: string;
  description?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
