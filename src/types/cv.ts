export type ProjectCategory = "Fullstack" | "Frontend" | "Backend" | "Cloud";

export interface Profile {
  fullName: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  availability: string;
  githubUrl?: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  cvPdfUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: string;
  technologies: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface CVData {
  profile: Profile;
  experiences: Experience[];
  projects: Project[];
  skillGroups: SkillGroup[];
  education: Education[];
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}
