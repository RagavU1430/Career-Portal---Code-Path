// ==============================================================================
// CODEPATH Step 8: Daily Coding Challenge Type Definitions
// ==============================================================================

export type DailyCodingDifficulty = 'easy' | 'medium' | 'hard';

export type DailyCodingStatus = 'not_started' | 'in_progress' | 'completed';

export type CompletionSource = 'self_reported' | 'leetcode_verified' | 'internal_verified';

export interface DailyCodingProblem {
  id: string;
  problemSlug: string;
  title: string;
  leetcodeUrl: string;
  difficulty: DailyCodingDifficulty;
  topics: string[];
  shortDescription: string;
  primaryTopic: string;
  orderIndex: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface DailyCodingProgress {
  id?: string;
  userId: string;
  problemId: string;
  challengeDate: string; // YYYY-MM-DD
  status: DailyCodingStatus;
  completionSource: CompletionSource;
  completedAt: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface DailyChallengeState {
  problem: DailyCodingProblem;
  currentTopicLabel: string;
  normalizedTopic: string;
  progress: DailyCodingProgress | null;
  isCompleted: boolean;
}
