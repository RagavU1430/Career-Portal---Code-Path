import type { DashboardStats, LearningTrack, DailyChallenge, NextStepRecommendation } from '../types/dashboard';

/**
 * Initial honest statistics for new users.
 * Connected to live database in Step 7.
 */
export const initialDashboardStats: DashboardStats = {
  streak: 0,
  lessonsCompleted: 0,
  problemsSolved: 0,
  xp: 0,
};

/**
 * Initial learning tracks overview.
 * Real curriculum progress will be tracked in Step 5 & Step 7.
 */
export const initialLearningTracks: LearningTrack[] = [
  {
    id: 'programming',
    title: 'Programming Basics',
    category: 'Core Fundamentals',
    progress: 0,
    totalLessons: 24,
    completedLessons: 0,
    iconName: 'Terminal',
    color: 'bg-primary',
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming (OOP)',
    category: 'Software Design',
    progress: 0,
    totalLessons: 15,
    completedLessons: 0,
    iconName: 'Layers',
    color: 'bg-primary',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms (DSA)',
    category: 'Computer Science',
    progress: 0,
    totalLessons: 17,
    completedLessons: 0,
    iconName: 'Binary',
    color: 'bg-primary',
  },
  {
    id: 'sql',
    title: 'SQL & Database Design',
    category: 'Data Management',
    progress: 0,
    totalLessons: 10,
    completedLessons: 0,
    iconName: 'Database',
    color: 'bg-primary',
  },
  {
    id: 'datascience',
    title: 'Data Science & Analytics',
    category: 'Applied Math',
    progress: 0,
    totalLessons: 5,
    completedLessons: 0,
    iconName: 'BarChart3',
    color: 'bg-primary',
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    category: 'Intelligent Systems',
    progress: 0,
    totalLessons: 7,
    completedLessons: 0,
    iconName: 'Sparkles',
    color: 'bg-secondary',
  },
  {
    id: 'cs',
    title: 'Computer Science Fundamentals',
    category: 'Systems Foundations',
    progress: 0,
    totalLessons: 6,
    completedLessons: 0,
    iconName: 'Cpu',
    color: 'bg-primary',
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    category: 'DevOps',
    progress: 0,
    totalLessons: 3,
    completedLessons: 0,
    iconName: 'Cloud',
    color: 'bg-primary',
  },
  {
    id: 'projects',
    title: 'Portfolio Projects',
    category: 'Applied Learning',
    progress: 0,
    totalLessons: 4,
    completedLessons: 0,
    iconName: 'FolderKanban',
    color: 'bg-secondary',
  },
  {
    id: 'jobready',
    title: 'Job Ready',
    category: 'Career Preparation',
    progress: 0,
    totalLessons: 4,
    completedLessons: 0,
    iconName: 'BriefcaseBusiness',
    color: 'bg-secondary',
  },
];

/**
 * Daily coding challenge preview
 */
export const todaysChallenge: DailyChallenge = {
  id: 'two-sum',
  title: 'Two Sum',
  difficulty: 'Easy',
  tags: ['Array', 'Hash Map'],
  description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
  xpReward: 50,
};

/**
 * Recommended next step for new developers
 */
export const nextStepRecommendation: NextStepRecommendation = {
  id: 'next-prog-basics',
  title: 'Start with Programming Basics',
  description: 'Build a solid computational foundation in variables, control flow, functions, and memory before tackling OOP and DSA.',
  trackName: 'Programming Basics',
  actionLabel: 'Start Learning',
};
