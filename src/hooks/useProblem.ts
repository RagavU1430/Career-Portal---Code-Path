import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import {
  getProblemBySlug,
  getSingleProblemProgress,
  markProblemAttempted,
  markProblemSolved,
} from '../services/problemService';
import type { Problem, ProblemProgress, ProblemStatus } from '../types/problem';

interface UseProblemResult {
  problem: Problem | null;
  progress: ProblemProgress | null;
  status: ProblemStatus;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  markAttempted: () => Promise<boolean>;
  markSolved: () => Promise<boolean>;
}

export function useProblem(slug: string | undefined): UseProblemResult {
  const { user } = useAuth();
  const [problem, setProblem] = useState<Problem | null>(null);
  const [progress, setProgress] = useState<ProblemProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user || !slug) {
      setProblem(null);
      setProgress(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    const problemResult = await getProblemBySlug(slug);
    if (problemResult.error) {
      setError(problemResult.error);
      setProblem(null);
      setProgress(null);
      setIsLoading(false);
      return;
    }

    const loadedProblem = problemResult.data;
    setProblem(loadedProblem);

    if (!loadedProblem) {
      setProgress(null);
      setIsLoading(false);
      return;
    }

    const progressResult = await getSingleProblemProgress(user.id, loadedProblem.id);
    if (progressResult.error) {
      setError(progressResult.error);
    }

    setProgress(progressResult.data || null);
    setIsLoading(false);
  }, [slug, user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const markAttempted = useCallback(async (): Promise<boolean> => {
    if (!user || !problem) return false;
    setIsSaving(true);
    setError(null);
    const result = await markProblemAttempted(user.id, problem.id);
    setIsSaving(false);

    if (result.error) {
      setError(result.error);
      return false;
    }

    setProgress(result.data);
    return Boolean(result.data);
  }, [problem, user]);

  const markSolved = useCallback(async (): Promise<boolean> => {
    if (!user || !problem) return false;
    setIsSaving(true);
    setError(null);
    const result = await markProblemSolved(user.id, problem.id);
    setIsSaving(false);

    if (result.error) {
      setError(result.error);
      return false;
    }

    setProgress(result.data);
    return Boolean(result.data);
  }, [problem, user]);

  return {
    problem,
    progress,
    status: progress?.status || 'not_started',
    isLoading,
    isSaving,
    error,
    refresh,
    markAttempted,
    markSolved,
  };
}
