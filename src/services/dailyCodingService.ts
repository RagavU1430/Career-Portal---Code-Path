// ==============================================================================
// CODEPATH Step 8: Daily Coding Service
// Operations for deterministic challenge selection, topic detection, and completion
// ==============================================================================

import { supabase } from '../lib/supabase';
import {
  curatedDailyCodingProblems,
  normalizeLearningTopic,
  getTopicDisplayLabel,
  getMotivatingMessage,
} from '../data/dailyCodingData';
import type {
  DailyCodingProblem,
  DailyCodingProgress,
  DailyChallengeState,
} from '../types/dailyCoding';
import type { LessonProgress, ContinueLearningInfo } from '../types/progress';

const DEV_USER_ID = '00000000-0000-0000-0000-000000000001';
const DEV_STORAGE_KEY_PREFIX = 'codepath_dev_daily_coding_';

/**
 * Returns today's local date string in YYYY-MM-DD format
 */
export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Simple deterministic string hash
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/**
 * Detects the user's current learning topic using priority:
 * 1. Current in-progress lesson
 * 2. Latest lesson being studied (continueLearning)
 * 3. Default foundational programming topic
 */
export function detectLearningTopic(
  continueLearning: ContinueLearningInfo | null,
  progressMap: Record<string, LessonProgress>
): { rawTopic: string; normalizedTopic: string; label: string } {
  // 1. Check in-progress lessons
  const inProgress = Object.values(progressMap).find((p) => p.status === 'in_progress');
  if (inProgress?.moduleId) {
    const norm = normalizeLearningTopic(inProgress.moduleId);
    return {
      rawTopic: inProgress.moduleId,
      normalizedTopic: norm,
      label: getTopicDisplayLabel(norm),
    };
  }

  // 2. Check continue learning info
  if (continueLearning?.moduleTitle || continueLearning?.lessonTitle) {
    const raw = continueLearning.moduleTitle || continueLearning.lessonTitle;
    const norm = normalizeLearningTopic(raw);
    return {
      rawTopic: raw,
      normalizedTopic: norm,
      label: getTopicDisplayLabel(norm),
    };
  }

  // 3. Fallback to beginner foundations
  return {
    rawTopic: 'Programming Foundations',
    normalizedTopic: 'basic-programming',
    label: 'Programming Foundations',
  };
}

/**
 * Fetches all active daily coding problems from Supabase (or fallback seed catalog)
 */
export async function getDailyCodingProblems(): Promise<DailyCodingProblem[]> {
  try {
    const { data, error } = await supabase
      .from('daily_coding_problems')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });

    if (error || !data || data.length === 0) {
      return curatedDailyCodingProblems;
    }

    return data.map((row) => ({
      id: row.id,
      problemSlug: row.problem_slug,
      title: row.title,
      leetcodeUrl: row.leetcode_url,
      difficulty: row.difficulty,
      topics: row.topics || [],
      shortDescription: row.short_description,
      primaryTopic: row.primary_topic,
      orderIndex: row.order_index,
      isActive: row.is_active,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  } catch {
    return curatedDailyCodingProblems;
  }
}

/**
 * Selects a deterministic challenge for the user, topic, and date
 */
export function selectDailyChallenge(
  problems: DailyCodingProblem[],
  normalizedTopic: string,
  completedProblemIds: Set<string>,
  dateStr: string,
  userId: string
): DailyCodingProblem {
  const pool = problems.length > 0 ? problems : curatedDailyCodingProblems;

  // 1. Find candidates matching current topic
  let candidates = pool.filter((p) => p.primaryTopic === normalizedTopic && p.isActive !== false);

  // 2. Fallback to basic programming or arrays if no direct match
  if (candidates.length === 0) {
    candidates = pool.filter((p) => p.primaryTopic === 'basic-programming' || p.primaryTopic === 'arrays');
  }
  if (candidates.length === 0) {
    candidates = pool;
  }

  // 3. Prefer uncompleted problems
  const uncompleted = candidates.filter((p) => !completedProblemIds.has(p.id));
  const selectionPool = uncompleted.length > 0 ? uncompleted : candidates;

  // 4. Deterministic hash selection for the day
  const seed = `${dateStr}-${normalizedTopic}-${userId}`;
  const index = hashString(seed) % selectionPool.length;

  return selectionPool[index];
}

/**
 * Get user daily progress for a given date
 */
export async function getUserDailyProgress(
  userId: string,
  dateStr: string
): Promise<DailyCodingProgress | null> {
  if (!userId) return null;

  // Developer mode bypass
  if (userId === DEV_USER_ID) {
    try {
      const raw = localStorage.getItem(`${DEV_STORAGE_KEY_PREFIX}${dateStr}`);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  try {
    const { data, error } = await supabase
      .from('daily_coding_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('challenge_date', dateStr)
      .maybeSingle();

    if (error || !data) return null;

    return {
      id: data.id,
      userId: data.user_id,
      problemId: data.problem_id,
      challengeDate: data.challenge_date,
      status: data.status,
      completionSource: data.completion_source,
      completedAt: data.completed_at,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  } catch (err) {
    console.warn('[dailyCodingService] Error fetching user daily progress:', err);
    return null;
  }
}

/**
 * Mark today's challenge as complete (Self-reported)
 */
export async function markDailyChallengeCompleted(
  userId: string,
  problemId: string,
  dateStr: string
): Promise<{ data: DailyCodingProgress | null; error: string | null }> {
  if (!userId) {
    return { data: null, error: 'User must be authenticated to record progress.' };
  }

  const now = new Date().toISOString();
  const progressRecord: DailyCodingProgress = {
    userId,
    problemId,
    challengeDate: dateStr,
    status: 'completed',
    completionSource: 'self_reported',
    completedAt: now,
  };

  // Developer mode bypass
  if (userId === DEV_USER_ID) {
    try {
      localStorage.setItem(
        `${DEV_STORAGE_KEY_PREFIX}${dateStr}`,
        JSON.stringify(progressRecord)
      );
      return { data: progressRecord, error: null };
    } catch (err) {
      return { data: progressRecord, error: null };
    }
  }

  try {
    const row = {
      user_id: userId,
      problem_id: problemId,
      challenge_date: dateStr,
      status: 'completed',
      completion_source: 'self_reported',
      completed_at: now,
    };

    // Upsert on (user_id, challenge_date)
    const { data, error } = await supabase
      .from('daily_coding_progress')
      .upsert(row, { onConflict: 'user_id,challenge_date' })
      .select('*')
      .single();

    if (!error && data) {
      return {
        data: {
          id: data.id,
          userId: data.user_id,
          problemId: data.problem_id,
          challengeDate: data.challenge_date,
          status: data.status,
          completionSource: data.completion_source,
          completedAt: data.completed_at,
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        },
        error: null,
      };
    }

    // Fallback update/insert if needed
    const { data: existing } = await supabase
      .from('daily_coding_progress')
      .select('id')
      .eq('user_id', userId)
      .eq('challenge_date', dateStr)
      .maybeSingle();

    if (existing?.id) {
      const { data: updated, error: updateErr } = await supabase
        .from('daily_coding_progress')
        .update(row)
        .eq('id', existing.id)
        .select('*')
        .single();

      if (updateErr) {
        return { data: null, error: updateErr.message };
      }
      return {
        data: {
          id: updated.id,
          userId: updated.user_id,
          problemId: updated.problem_id,
          challengeDate: updated.challenge_date,
          status: updated.status,
          completionSource: updated.completion_source,
          completedAt: updated.completed_at,
        },
        error: null,
      };
    } else {
      const { data: inserted, error: insertErr } = await supabase
        .from('daily_coding_progress')
        .insert(row)
        .select('*')
        .single();

      if (insertErr) {
        return { data: null, error: insertErr.message };
      }
      return {
        data: {
          id: inserted.id,
          userId: inserted.user_id,
          problemId: inserted.problem_id,
          challengeDate: inserted.challenge_date,
          status: inserted.status,
          completionSource: inserted.completion_source,
          completedAt: inserted.completed_at,
        },
        error: null,
      };
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to save daily challenge progress.';
    return { data: null, error: msg };
  }
}
