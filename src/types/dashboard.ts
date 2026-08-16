import type { LucideIcon } from 'lucide-react';

export interface DashboardStats {
  streak: number;
  lessonsCompleted: number;
  problemsSolved: number;
  xp: number;
}

export interface LearningTrack {
  id: string;
  title: string;
  category: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  iconName: string;
  color: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  description: string;
  xpReward: number;
}

export interface NextStepRecommendation {
  id: string;
  title: string;
  description: string;
  trackName: string;
  actionLabel: string;
}

export interface QuickAccessItem {
  id: string;
  title: string;
  description: string;
  targetStep: string;
  stepDescription: string;
  icon: LucideIcon;
  badge: string;
  accentClass: string;
}
