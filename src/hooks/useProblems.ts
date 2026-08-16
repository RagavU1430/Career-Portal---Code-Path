import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from './useAuth';
import {
  calculatePracticeStats,
  getProblemProgress,
  getProblems,
  markProblemAttempted,
  markProblemSolved,
} from '../services/problemService';
import { difficultyRank, statusRank } from '../data/problemMeta';
import type {
  PracticeStats,
  Problem,
  ProblemFilters,
  ProblemProgress,
  ProblemWithProgress,
} from '../types/problem';

interface UseProblemsResult {
  problems: ProblemWithProgress[];
  allProblems: ProblemWithProgress[];
  progressMap: Record<string, ProblemProgress>;
  stats: PracticeStats;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  markAttempted: (problemId: string) => Promise<boolean>;
  markSolved: (problemId: string) => Promise<boolean>;
}

const mergeProblemsWithProgress = (
  problems: Problem[],
  progressMap: Record<string, ProblemProgress>
): ProblemWithProgress[] =>
  problems.map((problem) => ({
    ...problem,
    progress: progressMap[problem.id],
    status: progressMap[problem.id]?.status || 'not_started',
  }));

const matchesQuery = (problem: ProblemWithProgress, query: string): boolean => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  return [
    problem.id,
    problem.slug,
    problem.title,
    problem.description,
    ...problem.topics,
  ].some((value) => value.toLowerCase().includes(normalized));
};

export function useProblems(filters: ProblemFilters): UseProblemsResult {
  const { user } = useAuth();
  const [baseProblems, setBaseProblems] = useState<Problem[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, ProblemProgress>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user) {
      setBaseProblems([]);
      setProgressMap({});
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    const [problemsResult, progressResult] = await Promise.all([
      getProblems(),
      getProblemProgress(user.id),
    ]);

    if (problemsResult.error || progressResult.error) {
      setError(problemsResult.error || progressResult.error);
    }

    setBaseProblems(problemsResult.data || []);
    setProgressMap(progressResult.data || {});
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const allProblems = useMemo(
    () => mergeProblemsWithProgress(baseProblems, progressMap),
    [baseProblems, progressMap]
  );

  const problems = useMemo(() => {
    const filtered = allProblems.filter((problem) => {
      const topicMatch = filters.topic === 'all' || problem.topics.includes(filters.topic);
      const difficultyMatch =
        filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
      const statusMatch = filters.status === 'all' || problem.status === filters.status;
      const languageMatch =
        filters.language === 'all' || problem.languageSupport.includes(filters.language);

      return (
        matchesQuery(problem, filters.query) &&
        topicMatch &&
        difficultyMatch &&
        statusMatch &&
        languageMatch
      );
    });

    return [...filtered].sort((a, b) => {
      switch (filters.sort) {
        case 'difficulty_asc':
          return difficultyRank[a.difficulty] - difficultyRank[b.difficulty];
        case 'difficulty_desc':
          return difficultyRank[b.difficulty] - difficultyRank[a.difficulty];
        case 'newest':
          return Date.parse(b.createdAt) - Date.parse(a.createdAt);
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        case 'status':
          return statusRank[a.status] - statusRank[b.status];
        case 'recommended':
        default:
          return a.orderIndex - b.orderIndex;
      }
    });
  }, [allProblems, filters]);

  const stats = useMemo(
    () => calculatePracticeStats(baseProblems, progressMap),
    [baseProblems, progressMap]
  );

  const markAttempted = useCallback(
    async (problemId: string): Promise<boolean> => {
      if (!user) return false;
      setIsSaving(true);
      setError(null);
      const result = await markProblemAttempted(user.id, problemId);
      setIsSaving(false);

      if (result.error) {
        setError(result.error);
        return false;
      }

      if (result.data) {
        setProgressMap((prev) => ({ ...prev, [problemId]: result.data! }));
        return true;
      }

      return false;
    },
    [user]
  );

  const markSolved = useCallback(
    async (problemId: string): Promise<boolean> => {
      if (!user) return false;
      setIsSaving(true);
      setError(null);
      const result = await markProblemSolved(user.id, problemId);
      setIsSaving(false);

      if (result.error) {
        setError(result.error);
        return false;
      }

      if (result.data) {
        setProgressMap((prev) => ({ ...prev, [problemId]: result.data! }));
        return true;
      }

      return false;
    },
    [user]
  );

  return {
    problems,
    allProblems,
    progressMap,
    stats,
    isLoading,
    isSaving,
    error,
    refresh,
    markAttempted,
    markSolved,
  };
}
