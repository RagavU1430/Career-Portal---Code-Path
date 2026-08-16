import type { ProblemDifficulty, ProblemSort, ProblemStatus } from '../types/problem';

export const problemTopics = [
  'Arrays',
  'Strings',
  'Hashing',
  'Searching',
  'Sorting',
  'Linked Lists',
  'Stacks',
  'Queues',
  'Trees',
  'Graphs',
  'Recursion',
  'Dynamic Programming',
  'Math',
  'Basic Programming',
];

export const supportedPracticeLanguages = ['Python', 'JavaScript', 'Java', 'C', 'C++'];

export const difficultyRank: Record<ProblemDifficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
};

export const statusRank: Record<ProblemStatus, number> = {
  solved: 1,
  attempted: 2,
  not_started: 3,
};

export const sortLabels: Record<ProblemSort, string> = {
  recommended: 'Recommended',
  difficulty_asc: 'Difficulty: Easy to Hard',
  difficulty_desc: 'Difficulty: Hard to Easy',
  newest: 'Newest',
  alphabetical: 'Alphabetical',
  status: 'Completion status',
};

export const defaultProblemFilters = {
  query: '',
  topic: 'all',
  difficulty: 'all',
  status: 'all',
  language: 'all',
  sort: 'recommended' as ProblemSort,
};
