import { supabase } from '../lib/supabase';
import type { Course, Module } from '../types/course';
import type {
  LessonProgress,
  ModuleProgress,
  CourseProgress,
  ContinueLearningInfo,
  UserProgressSummary,
} from '../types/progress';

const DEV_USER_ID = '00000000-0000-0000-0000-000000000001';
const DEV_PROGRESS_STORAGE_KEY = 'codepath_dev_lesson_progress';

function getDevProgressMap(): Record<string, LessonProgress> {
  try {
    const raw = localStorage.getItem(DEV_PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveDevProgressMap(map: Record<string, LessonProgress>) {
  try {
    localStorage.setItem(DEV_PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch (err) {
    console.warn('[ProgressService] Error saving dev progress:', err);
  }
}

const progressSelect =
  'id,user_id,lesson_id,course_id,module_id,status,started_at,completed_at,updated_at';

export interface ProgressServiceResult<T> {
  data: T | null;
  error: string | null;
}

/**
 * Fetch all progress records for the user.
 * If running as local dev user, reads from localStorage without contacting Supabase.
 */
export async function fetchUserProgress(
  userId: string
): Promise<ProgressServiceResult<Record<string, LessonProgress>>> {
  if (!userId) {
    return { data: {}, error: null };
  }

  // Local Developer Bypass: Read from localStorage
  if (userId === DEV_USER_ID) {
    return { data: getDevProgressMap(), error: null };
  }

  try {
    const { data, error } = await supabase
      .from('lesson_progress')
      .select(progressSelect)
      .eq('user_id', userId);

    if (error) {
      console.warn('[ProgressService] Error fetching progress:', error.message);
      return { data: {}, error: error.message };
    }

    const progressMap: Record<string, LessonProgress> = {};
    if (data && Array.isArray(data)) {
      for (const row of data) {
        progressMap[row.lesson_id] = {
          id: row.id,
          userId: row.user_id,
          lessonId: row.lesson_id,
          courseId: row.course_id,
          moduleId: row.module_id,
          status: row.status,
          startedAt: row.started_at,
          completedAt: row.completed_at,
          updatedAt: row.updated_at,
        };
      }
    }

    return { data: progressMap, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch progress';
    console.error('[ProgressService] Unexpected error:', message);
    return { data: {}, error: message };
  }
}

/**
 * Record a lesson start (in_progress) when an available lesson is opened for the first time.
 * If running as local dev user, saves to localStorage without contacting Supabase.
 */
export async function recordLessonStart(
  userId: string,
  courseId: string,
  moduleId: string,
  lessonId: string,
  existingStatus?: string
): Promise<ProgressServiceResult<LessonProgress>> {
  if (!userId || !lessonId) {
    return { data: null, error: 'User ID and Lesson ID are required' };
  }

  // Local Developer Bypass
  if (userId === DEV_USER_ID) {
    const map = getDevProgressMap();
    const existing = map[lessonId];

    if (existing) {
      if (existing.status === 'completed' || existingStatus === 'completed') {
        return { data: existing, error: null };
      }
      if (existing.status === 'in_progress') {
        return { data: existing, error: null };
      }
    }

    const now = new Date().toISOString();
    const record: LessonProgress = {
      id: `dev-progress-${lessonId}`,
      userId: DEV_USER_ID,
      courseId,
      moduleId,
      lessonId,
      status: 'in_progress',
      startedAt: now,
      completedAt: null,
      updatedAt: now,
    };

    map[lessonId] = record;
    saveDevProgressMap(map);
    return { data: record, error: null };
  }

  try {
    const { data: existingRecord, error: existingError } = await supabase
      .from('lesson_progress')
      .select(progressSelect)
      .eq('user_id', userId)
      .eq('lesson_id', lessonId)
      .maybeSingle();

    if (existingError) {
      console.warn('[ProgressService] Error checking existing lesson progress:', existingError.message);
      return { data: null, error: existingError.message };
    }

    if (existingRecord) {
      const existingProgress: LessonProgress = {
        id: existingRecord.id,
        userId: existingRecord.user_id,
        lessonId: existingRecord.lesson_id,
        courseId: existingRecord.course_id,
        moduleId: existingRecord.module_id,
        status: existingRecord.status,
        startedAt: existingRecord.started_at,
        completedAt: existingRecord.completed_at,
        updatedAt: existingRecord.updated_at,
      };

      if (existingRecord.status === 'completed' || existingStatus === 'completed') {
        return { data: existingProgress, error: null };
      }

      if (existingRecord.status === 'in_progress') {
        return { data: existingProgress, error: null };
      }
    }

    const now = new Date().toISOString();
    const payload = {
      user_id: userId,
      course_id: courseId,
      module_id: moduleId,
      lesson_id: lessonId,
      status: 'in_progress',
      started_at: now,
      updated_at: now,
    };

    const { data, error } = await supabase
      .from('lesson_progress')
      .upsert(payload, { onConflict: 'user_id,lesson_id' })
      .select(progressSelect)
      .single();

    if (error) {
      console.warn('[ProgressService] Error recording lesson start:', error.message);
      return { data: null, error: error.message };
    }

    const result: LessonProgress = {
      id: data.id,
      userId: data.user_id,
      lessonId: data.lesson_id,
      courseId: data.course_id,
      moduleId: data.module_id,
      status: data.status,
      startedAt: data.started_at,
      completedAt: data.completed_at,
      updatedAt: data.updated_at,
    };

    return { data: result, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to record lesson start';
    console.error('[ProgressService] Unexpected error:', message);
    return { data: null, error: message };
  }
}

/**
 * Record a lesson completion (completed).
 * If running as local dev user, saves to localStorage without contacting Supabase.
 */
export async function recordLessonComplete(
  userId: string,
  courseId: string,
  moduleId: string,
  lessonId: string
): Promise<ProgressServiceResult<LessonProgress>> {
  if (!userId || !lessonId) {
    return { data: null, error: 'User ID and Lesson ID are required' };
  }

  // Local Developer Bypass
  if (userId === DEV_USER_ID) {
    const map = getDevProgressMap();
    const now = new Date().toISOString();
    const existing = map[lessonId];

    const record: LessonProgress = {
      id: existing?.id || `dev-progress-${lessonId}`,
      userId: DEV_USER_ID,
      courseId,
      moduleId,
      lessonId,
      status: 'completed',
      startedAt: existing?.startedAt || now,
      completedAt: now,
      updatedAt: now,
    };

    map[lessonId] = record;
    saveDevProgressMap(map);
    return { data: record, error: null };
  }

  const now = new Date().toISOString();
  const payload = {
    user_id: userId,
    course_id: courseId,
    module_id: moduleId,
    lesson_id: lessonId,
    status: 'completed',
    completed_at: now,
    updated_at: now,
  };

  try {
    const { data, error } = await supabase
      .from('lesson_progress')
      .upsert(payload, { onConflict: 'user_id,lesson_id' })
      .select(progressSelect)
      .single();

    if (error) {
      console.warn('[ProgressService] Error recording lesson completion:', error.message);
      return { data: null, error: error.message };
    }

    const result: LessonProgress = {
      id: data.id,
      userId: data.user_id,
      lessonId: data.lesson_id,
      courseId: data.course_id,
      moduleId: data.module_id,
      status: data.status,
      startedAt: data.started_at || now,
      completedAt: data.completed_at,
      updatedAt: data.updated_at,
    };

    return { data: result, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save lesson completion';
    console.error('[ProgressService] Unexpected error:', message);
    return { data: null, error: message };
  }
}

/**
 * Calculate progress for a specific module based on user progress map.
 */
export function calculateModuleProgress(
  moduleData: Module,
  progressMap: Record<string, LessonProgress>
): ModuleProgress {
  const totalLessons = moduleData.topics.length;
  let completedLessons = 0;
  let inProgressLessons = 0;

  for (const topic of moduleData.topics) {
    const record = progressMap[topic.id];
    if (record?.status === 'completed') {
      completedLessons += 1;
    } else if (record?.status === 'in_progress') {
      inProgressLessons += 1;
    }
  }

  const percentage =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  let status: 'not_started' | 'in_progress' | 'completed' = 'not_started';
  if (completedLessons === totalLessons && totalLessons > 0) {
    status = 'completed';
  } else if (completedLessons > 0 || inProgressLessons > 0) {
    status = 'in_progress';
  }

  return {
    moduleId: moduleData.id,
    courseId: moduleData.courseId,
    totalLessons,
    completedLessons,
    inProgressLessons,
    percentage,
    status,
  };
}

/**
 * Calculate progress for an entire course based on user progress map.
 */
export function calculateCourseProgress(
  course: Course,
  progressMap: Record<string, LessonProgress>
): CourseProgress {
  let totalLessons = 0;
  let completedLessons = 0;
  let inProgressLessons = 0;
  const modulesProgress: Record<string, ModuleProgress> = {};

  for (const mod of course.modules) {
    const modProg = calculateModuleProgress(mod, progressMap);
    modulesProgress[mod.id] = modProg;
    totalLessons += modProg.totalLessons;
    completedLessons += modProg.completedLessons;
    inProgressLessons += modProg.inProgressLessons;
  }

  const percentage =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  let status: 'not_started' | 'in_progress' | 'completed' = 'not_started';
  if (completedLessons === totalLessons && totalLessons > 0) {
    status = 'completed';
  } else if (completedLessons > 0 || inProgressLessons > 0) {
    status = 'in_progress';
  }

  return {
    courseId: course.id,
    totalLessons,
    completedLessons,
    inProgressLessons,
    percentage,
    status,
    modules: modulesProgress,
  };
}

/**
 * Determine the user's continue learning position based on actual progress.
 */
export function calculateContinueLearning(
  coursesCatalog: Record<string, Course>,
  progressMap: Record<string, LessonProgress>
): ContinueLearningInfo {
  const primaryCourse = coursesCatalog['programming-fundamentals'];
  const firstModule = primaryCourse?.modules[0];
  const availableLessons =
    primaryCourse?.modules.flatMap((module) =>
      module.topics
        .filter((topic) => topic.status === 'available')
        .map((topic) => ({ module, topic }))
    ) || [];
  const firstAvailable = availableLessons[0];
  const totalInFirstMod = firstModule?.topics.length || 5;

  const defaultInfo: ContinueLearningInfo = {
    courseId: primaryCourse?.id || 'programming-fundamentals',
    courseTitle: primaryCourse?.title || 'Programming Fundamentals',
    moduleId: firstAvailable?.module.id || 'programming-foundations',
    moduleTitle: firstAvailable?.module.title || 'Programming Foundations',
    lessonId: firstAvailable?.topic.id || 'what-is-programming',
    lessonTitle: firstAvailable?.topic.title || 'What is Programming?',
    lessonOrder: firstAvailable?.topic.order || 1,
    totalLessonsInModule: totalInFirstMod,
    completedLessonsInModule: 0,
    status: 'not_started',
    route: `/courses/${primaryCourse?.id || 'programming-fundamentals'}/modules/${firstAvailable?.module.id || 'programming-foundations'}/lessons/${firstAvailable?.topic.id || 'what-is-programming'}`,
    isCourseCompleted: false,
  };

  if (!primaryCourse || !firstAvailable) return defaultInfo;

  const courseProgress = calculateCourseProgress(primaryCourse, progressMap);
  const sortedInProgress = availableLessons
    .map(({ module, topic }) => ({
      module,
      topic,
      progress: progressMap[topic.id],
    }))
    .filter((item) => item.progress?.status === 'in_progress')
    .sort((a, b) => {
      const aTime = Date.parse(a.progress?.updatedAt || a.progress?.startedAt || '');
      const bTime = Date.parse(b.progress?.updatedAt || b.progress?.startedAt || '');
      return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime);
    });

  const nextItem =
    sortedInProgress[0] ||
    availableLessons.find(({ topic }) => progressMap[topic.id]?.status !== 'completed') ||
    firstAvailable;
  const nextModuleProgress = calculateModuleProgress(nextItem.module, progressMap);
  const nextRecord = progressMap[nextItem.topic.id];

  if (courseProgress.status === 'completed') {
    return {
      courseId: primaryCourse.id,
      courseTitle: primaryCourse.title,
      moduleId: nextItem.module.id,
      moduleTitle: nextItem.module.title,
      lessonId: nextItem.topic.id,
      lessonTitle: nextItem.topic.title,
      lessonOrder: nextItem.topic.order,
      totalLessonsInModule: nextItem.module.topics.length,
      completedLessonsInModule: nextModuleProgress.completedLessons,
      status: 'completed',
      route: `/courses/${primaryCourse.id}/modules/${nextItem.module.id}/lessons/${nextItem.topic.id}`,
      isCourseCompleted: true,
    };
  }

  return {
    courseId: primaryCourse.id,
    courseTitle: primaryCourse.title,
    moduleId: nextItem.module.id,
    moduleTitle: nextItem.module.title,
    lessonId: nextItem.topic.id,
    lessonTitle: nextItem.topic.title,
    lessonOrder: nextItem.topic.order,
    totalLessonsInModule: nextItem.module.topics.length,
    completedLessonsInModule: nextModuleProgress.completedLessons,
    status: nextRecord?.status || 'not_started',
    route: `/courses/${primaryCourse.id}/modules/${nextItem.module.id}/lessons/${nextItem.topic.id}`,
    isCourseCompleted: false,
  };
}

/**
 * Calculate user overall progress summary across all courses.
 */
export function calculateProgressSummary(
  coursesCatalog: Record<string, Course>,
  progressMap: Record<string, LessonProgress>
): UserProgressSummary {
  let lessonsCompleted = 0;
  let lessonsInProgress = 0;
  let coursesStarted = 0;
  let coursesCompleted = 0;

  for (const course of Object.values(coursesCatalog)) {
    const courseProgress = calculateCourseProgress(course, progressMap);
    lessonsCompleted += courseProgress.completedLessons;
    lessonsInProgress += courseProgress.inProgressLessons;

    if (courseProgress.status === 'completed') {
      coursesCompleted += 1;
      coursesStarted += 1;
    } else if (courseProgress.status === 'in_progress') {
      coursesStarted += 1;
    }
  }

  return {
    lessonsCompleted,
    lessonsInProgress,
    coursesStarted,
    coursesCompleted,
  };
}
