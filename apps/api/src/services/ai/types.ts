export interface AIRepositoryReview {
  summary: string;
  architecture: string;
  strengths: string[];
  weaknesses: string[];
  security: string[];
  performance: string[];
  improvements: string[];
  score: number;
}