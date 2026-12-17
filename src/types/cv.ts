export type TemplateId = 'editorial' | 'modern' | 'minimal';
export type FontStyle = 'sans' | 'serif';
export type PageSize = 'A4' | 'LETTER';
export type Density = 'compact' | 'comfortable';

export type SectionKey =
  | 'summary'
  | 'experience'
  | 'projects'
  | 'education'
  | 'skills'
  | 'certifications';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  url: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface CvSettings {
  template: TemplateId;
  accentColor: string;
  fontStyle: FontStyle;
  pageSize: PageSize;
  density: Density;
  sectionOrder: SectionKey[];
  hiddenSections: SectionKey[];
}

export interface CvData {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  settings: CvSettings;
}
