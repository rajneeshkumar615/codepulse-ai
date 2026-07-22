export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  githubUrl?: string;

  githubOwner?: string;
  githubRepo?: string;

  language?: string;
  stars?: number;
  forks?: number;

  defaultBranch?: string;

  createdAt: string;
  updatedAt: string;
}

export interface Analysis {
  id: string;

  framework?: string;
  language?: string;
  packageManager?: string;

  styling?: string;
  testing?: string;
  deployment?: string;
  linting?: string;

  aiReport?: any;
}