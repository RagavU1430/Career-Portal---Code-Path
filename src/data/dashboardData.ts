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
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming (OOP)',
    category: 'Software Design',
    progress: 0,
    totalLessons: 18,
    completedLessons: 0,
    iconName: 'Layers',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms (DSA)',
    category: 'Computer Science',
    progress: 0,
    totalLessons: 36,
    completedLessons: 0,
    iconName: 'Binary',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'sql',
    title: 'SQL & Database Design',
    category: 'Data Management',
    progress: 0,
    totalLessons: 16,
    completedLessons: 0,
    iconName: 'Database',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'datascience',
    title: 'Data Science & Analytics',
    category: 'Applied Math',
    progress: 0,
    totalLessons: 22,
    completedLessons: 0,
    iconName: 'BarChart3',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    category: 'Intelligent Systems',
    progress: 0,
    totalLessons: 28,
    completedLessons: 0,
    iconName: 'Sparkles',
    color: 'from-violet-500 to-cyan-500',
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
