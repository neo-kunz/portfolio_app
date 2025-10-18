export interface Skill {
  name: string;
  level: 'Expert' | 'Proficient' | 'Familiar';
  category: 'Frontend' | 'Backend' | 'DevOps' | 'Tools' | 'Other';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  tags: string[];
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  outcome: string;
  contribution: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}



