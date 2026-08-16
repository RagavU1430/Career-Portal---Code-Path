export type ProblemDifficulty = 'easy' | 'medium' | 'hard';

export type ProblemStatus = 'not_started' | 'attempted' | 'solved';

export type ProblemSort =
  | 'recommended'
  | 'difficulty_asc'
  | 'difficulty_desc'
  | 'newest'
  | 'alphabetical'
  | 'status';

export interface ProblemExample {
  input: string;
  output: string;
  explanation: string;
}

export interface Problem {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: ProblemDifficulty;
  topics: string[];
  examples: ProblemExample[];
  constraints: string[];
  hints: string[];
  solutionExplanation: string;
  languageSupport: string[];
  isPublished: boolean;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProblemProgress {
  id?: string;
  userId: string;
  problemId: string;
  status: ProblemStatus;
  startedAt: string | null;
  solvedAt: string | null;
  updatedAt: string;
}

export interface ProblemWithProgress extends Problem {
  status: ProblemStatus;
  progress?: ProblemProgress;
}

export interface PracticeStats {
  totalProblems: number;
  solvedProblems: number;
  attemptedProblems: number;
  notStartedProblems: number;
}

export interface ProblemFilters {
  query: string;
  topic: string;
  difficulty: 'all' | ProblemDifficulty;
  status: 'all' | ProblemStatus;
  language: string;
  sort: ProblemSort;
}

export interface ProblemServiceResult<T> {
  data: T | null;
  error: string | null;
}
