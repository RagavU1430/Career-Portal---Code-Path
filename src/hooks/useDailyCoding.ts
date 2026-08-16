// ==============================================================================
// CODEPATH Step 8: useDailyCoding Hook
// Manages reactive Daily Coding Challenge state and completion actions
// ==============================================================================

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from './useAuth';
import { useProgress } from './useProgress';
import {
  getTodayDateString,
  detectLearningTopic,
  getDailyCodingProblems,
  selectDailyChallenge,
  getUserDailyProgress,
  markDailyChallengeCompleted,
} from '../services/dailyCodingService';
import { getMotivatingMessage } from '../data/dailyCodingData';
import type { DailyCodingProblem, DailyCodingProgress } from '../types/dailyCoding';

export interface UseDailyCodingReturn {
  challenge: DailyCodingProblem | null;
  currentTopicLabel: string;
  normalizedTopic: string;
  isCompleted: boolean;
  completedAt: string | null;
  motivatingMessage: string;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  markComplete: () => Promise<{ success: boolean; error?: string }>;
  refresh: () => Promise<void>;
}

export const useDailyCoding = (): UseDailyCodingReturn => {
  const { user } = useAuth();
  const { continueLearning, progressMap, isLoading: progressLoading } = useProgress();

  const [challenge, setChallenge] = useState<DailyCodingProblem | null>(null);
  const [progress, setProgress] = useState<DailyCodingProgress | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const todayStr = useMemo(() => getTodayDateString(), []);

  // Detect current learning topic
  const topicInfo = useMemo(() => {
    return detectLearningTopic(continueLearning, progressMap);
  }, [continueLearning, progressMap]);

  const loadChallenge = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [problems, userProgress] = await Promise.all([
        getDailyCodingProblems(),
        user ? getUserDailyProgress(user.id, todayStr) : Promise.resolve(null),
      ]);

      const completedSet = new Set<string>();
      if (userProgress && userProgress.status === 'completed') {
        completedSet.add(userProgress.problemId);
      }

      const selected = selectDailyChallenge(
        problems,
        topicInfo.normalizedTopic,
        completedSet,
        todayStr,
        user?.id || 'guest-user'
      );

      setChallenge(selected);
      setProgress(userProgress);
    } catch (err) {
      console.error('[useDailyCoding] Error loading daily challenge:', err);
      setError('Unable to load today’s challenge.');
    } finally {
      setIsLoading(false);
    }
  }, [user, todayStr, topicInfo.normalizedTopic]);

  useEffect(() => {
    if (!progressLoading) {
      loadChallenge();
    }
  }, [progressLoading, loadChallenge]);

  const markComplete = useCallback(async (): Promise<{ success: boolean; error?: string }> => {
    if (!user || !challenge) {
      return { success: false, error: 'Sign in to complete today’s challenge.' };
    }

    setIsSaving(true);
    setError(null);

    const result = await markDailyChallengeCompleted(user.id, challenge.id, todayStr);

    setIsSaving(false);

    if (result.error) {
      setError(result.error);
      return { success: false, error: result.error };
    }

    if (result.data) {
      setProgress(result.data);
      return { success: true };
    }

    return { success: false, error: 'Failed to record completion.' };
  }, [user, challenge, todayStr]);

  const isCompleted = progress?.status === 'completed';
  const completedAt = progress?.completedAt || null;

  const motivatingMessage = useMemo(() => {
    if (!challenge) return 'Nice work. One problem solved.';
    return getMotivatingMessage(todayStr, challenge.id);
  }, [todayStr, challenge]);

  return {
    challenge,
    currentTopicLabel: topicInfo.label,
    normalizedTopic: topicInfo.normalizedTopic,
    isCompleted,
    completedAt,
    motivatingMessage,
    isLoading: isLoading || progressLoading,
    isSaving,
    error,
    markComplete,
    refresh: loadChallenge,
  };
};
