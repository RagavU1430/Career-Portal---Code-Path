import { supabase } from '../lib/supabase';
import type {
  PracticeStats,
  Problem,
  ProblemDifficulty,
  ProblemExample,
  ProblemProgress,
  ProblemServiceResult,
  ProblemStatus,
} from '../types/problem';

const problemSelect =
  'id,title,slug,description,difficulty,topics,examples,constraints,hints,solution_explanation,language_support,is_published,order_index,created_at,updated_at';

const progressSelect =
  'id,user_id,problem_id,status,started_at,solved_at,updated_at';

interface ProblemRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: ProblemDifficulty;
  topics: string[] | null;
  examples: unknown;
  constraints: string[] | null;
  hints: string[] | null;
  solution_explanation: string | null;
  language_support: string[] | null;
  is_published: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

interface ProgressRow {
  id: string;
  user_id: string;
  problem_id: string;
  status: ProblemStatus;
  started_at: string | null;
  solved_at: string | null;
  updated_at: string;
}

const isProblemDifficulty = (value: unknown): value is ProblemDifficulty =>
  value === 'easy' || value === 'medium' || value === 'hard';

const isProblemStatus = (value: unknown): value is ProblemStatus =>
  value === 'not_started' || value === 'attempted' || value === 'solved';

const toStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
};

const toExamples = (value: unknown): ProblemExample[] => {
  if (!Array.isArray(value)) return [];

  return value
    .map((item): ProblemExample | null => {
      if (!item || typeof item !== 'object') return null;
      const record = item as Record<string, unknown>;
      return {
        input: typeof record.input === 'string' ? record.input : '',
        output: typeof record.output === 'string' ? record.output : '',
        explanation:
          typeof record.explanation === 'string' ? record.explanation : '',
      };
    })
    .filter((example): example is ProblemExample => Boolean(example));
};

const mapProblem = (row: ProblemRow): Problem => ({
  id: row.id,
  title: row.title,
  slug: row.slug,
  description: row.description,
  difficulty: isProblemDifficulty(row.difficulty) ? row.difficulty : 'easy',
  topics: toStringArray(row.topics),
  examples: toExamples(row.examples),
  constraints: toStringArray(row.constraints),
  hints: toStringArray(row.hints),
  solutionExplanation: row.solution_explanation || '',
  languageSupport: toStringArray(row.language_support),
  isPublished: row.is_published,
  orderIndex: row.order_index,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const mapProgress = (row: ProgressRow): ProblemProgress => ({
  id: row.id,
  userId: row.user_id,
  problemId: row.problem_id,
  status: isProblemStatus(row.status) ? row.status : 'not_started',
  startedAt: row.started_at,
  solvedAt: row.solved_at,
  updatedAt: row.updated_at,
});

export async function getProblems(): Promise<ProblemServiceResult<Problem[]>> {
  try {
    const { data, error } = await supabase
      .from('problems')
      .select(problemSelect)
      .eq('is_published', true)
      .order('order_index', { ascending: true });

    if (error) {
      return { data: [], error: error.message };
    }

    return {
      data: (data as ProblemRow[] | null)?.map(mapProblem) || [],
      error: null,
    };
  } catch (err) {
    return {
      data: [],
      error: err instanceof Error ? err.message : 'Unable to load problems',
    };
  }
}

export async function getProblemBySlug(
  slug: string
): Promise<ProblemServiceResult<Problem>> {
  try {
    const { data, error } = await supabase
      .from('problems')
      .select(problemSelect)
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();

    if (error) {
      return { data: null, error: error.message };
    }

    return {
      data: data ? mapProblem(data as ProblemRow) : null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Unable to load problem',
    };
  }
}

export async function getProblemProgress(
  userId: string
): Promise<ProblemServiceResult<Record<string, ProblemProgress>>> {
  if (!userId) return { data: {}, error: null };

  try {
    const { data, error } = await supabase
      .from('problem_progress')
      .select(progressSelect)
      .eq('user_id', userId);

    if (error) {
      return { data: {}, error: error.message };
    }

    const progressMap: Record<string, ProblemProgress> = {};
    for (const row of (data as ProgressRow[] | null) || []) {
      progressMap[row.problem_id] = mapProgress(row);
    }

    return { data: progressMap, error: null };
  } catch (err) {
    return {
      data: {},
      error: err instanceof Error ? err.message : 'Unable to load problem progress',
    };
  }
}

export async function getSingleProblemProgress(
  userId: string,
  problemId: string
): Promise<ProblemServiceResult<ProblemProgress>> {
  if (!userId || !problemId) return { data: null, error: null };

  try {
    const { data, error } = await supabase
      .from('problem_progress')
      .select(progressSelect)
      .eq('user_id', userId)
      .eq('problem_id', problemId)
      .maybeSingle();

    if (error) {
      return { data: null, error: error.message };
    }

    return {
      data: data ? mapProgress(data as ProgressRow) : null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Unable to load problem progress',
    };
  }
}

export async function markProblemAttempted(
  userId: string,
  problemId: string
): Promise<ProblemServiceResult<ProblemProgress>> {
  if (!userId || !problemId) {
    return { data: null, error: 'User ID and problem ID are required' };
  }

  const existing = await getSingleProblemProgress(userId, problemId);
  if (existing.error) return existing;
  if (existing.data?.status === 'solved' || existing.data?.status === 'attempted') {
    return existing;
  }

  const now = new Date().toISOString();
  const payload = {
    user_id: userId,
    problem_id: problemId,
    status: 'attempted',
    started_at: now,
    updated_at: now,
  };

  try {
    const { data, error } = await supabase
      .from('problem_progress')
      .upsert(payload, { onConflict: 'user_id,problem_id' })
      .select(progressSelect)
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: mapProgress(data as ProgressRow), error: null };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Unable to mark problem attempted',
    };
  }
}

export async function markProblemSolved(
  userId: string,
  problemId: string
): Promise<ProblemServiceResult<ProblemProgress>> {
  if (!userId || !problemId) {
    return { data: null, error: 'User ID and problem ID are required' };
  }

  const now = new Date().toISOString();
  const payload = {
    user_id: userId,
    problem_id: problemId,
    status: 'solved',
    started_at: now,
    solved_at: now,
    updated_at: now,
  };

  try {
    const { data, error } = await supabase
      .from('problem_progress')
      .upsert(payload, { onConflict: 'user_id,problem_id' })
      .select(progressSelect)
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: mapProgress(data as ProgressRow), error: null };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Unable to mark problem solved',
    };
  }
}

export function calculatePracticeStats(
  problems: Problem[],
  progressMap: Record<string, ProblemProgress>
): PracticeStats {
  let solvedProblems = 0;
  let attemptedProblems = 0;

  for (const problem of problems) {
    const status = progressMap[problem.id]?.status || 'not_started';
    if (status === 'solved') solvedProblems += 1;
    if (status === 'attempted') attemptedProblems += 1;
  }

  const totalProblems = problems.length;

  return {
    totalProblems,
    solvedProblems,
    attemptedProblems,
    notStartedProblems: Math.max(totalProblems - solvedProblems - attemptedProblems, 0),
  };
}
