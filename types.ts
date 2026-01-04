
export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  tasks: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  category: 'General' | 'Cyber' | 'Sales';
}
