import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useAuth } from '../hooks/useAuth';
import { coursesCatalog, getCourseById } from '../data/courseData';
import {
  fetchUserProgress,
  recordLessonStart,
  recordLessonComplete,
  calculateCourseProgress,
  calculateModuleProgress,
  calculateContinueLearning,
  calculateProgressSummary,
} from '../services/progressService';
import type {
  LessonProgress,
  CourseProgress,
  ModuleProgress,
  ContinueLearningInfo,
  UserProgressSummary,
  ProgressStatus,
} from '../types/progress';

interface ProgressContextValue {
  progressMap: Record<string, LessonProgress>;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  startLesson: (courseId: string, moduleId: string, lessonId: string) => Promise<boolean>;
  completeLesson: (courseId: string, moduleId: string, lessonId: string) => Promise<{ success: boolean; error?: string }>;
  resetLessonProgress: (lessonId: string) => Promise<void>;
  refreshProgress: () => Promise<void>;
  getLessonStatus: (lessonId: string, defaultStatus?: 'available' | 'locked' | 'upcoming') => ProgressStatus | 'locked';
  getModuleProgressById: (courseId: string, moduleId: string) => ModuleProgress;
  getCourseProgressById: (courseId: string) => CourseProgress;
  continueLearning: ContinueLearningInfo;
  summary: UserProgressSummary;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const [progressMap, setProgressMap] = useState<Record<string, LessonProgress>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const requestSeq = useRef(0);
  const activeUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    activeUserIdRef.current = user?.id || null;
  }, [user?.id]);

  // Fetch progress whenever authenticated user changes
  const refreshProgress = useCallback(async () => {
    const requestId = requestSeq.current + 1;
    requestSeq.current = requestId;

    if (!user) {
      setProgressMap({});
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    setProgressMap({});

    const result = await fetchUserProgress(user.id);
    if (requestSeq.current !== requestId) return;

    if (result.error) {
      setError(result.error);
    }
    if (result.data) {
      setProgressMap(result.data);
    }
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    if (!authLoading) {
      refreshProgress();
    }
  }, [authLoading, user?.id, refreshProgress]);

  // Start lesson
  const startLesson = useCallback(
    async (courseId: string, moduleId: string, lessonId: string): Promise<boolean> => {
      if (!user) return false;

      const existing = progressMap[lessonId];
      if (existing?.status === 'completed' || existing?.status === 'in_progress') {
        return true;
      }

      // Optimistic in-progress
      const now = new Date().toISOString();
      const optimisticRecord: LessonProgress = {
        userId: user.id,
        courseId,
        moduleId,
        lessonId,
        status: 'in_progress',
        startedAt: now,
        updatedAt: now,
      };

      setProgressMap((prev) => ({
        ...prev,
        [lessonId]: optimisticRecord,
      }));

      const result = await recordLessonStart(
        user.id,
        courseId,
        moduleId,
        lessonId,
        existing?.status
      );

      if (activeUserIdRef.current !== user.id) {
        return false;
      }

      if (result.data) {
        setProgressMap((prev) => ({
          ...prev,
          [lessonId]: result.data!,
        }));
        return true;
      }

      if (result.error) {
        setError(result.error);
      }
      setProgressMap((prev) => {
        const current = prev[lessonId];
        if (current?.status === 'in_progress' && current.updatedAt === now) {
          const next = { ...prev };
          delete next[lessonId];
          return next;
        }
        return prev;
      });
      return false;
    },
    [user, progressMap]
  );

  // Complete lesson
  const completeLesson = useCallback(
    async (
      courseId: string,
      moduleId: string,
      lessonId: string
    ): Promise<{ success: boolean; error?: string }> => {
      if (!user) {
        return { success: false, error: 'User must be authenticated' };
      }

      setIsSaving(true);
      setError(null);

      const result = await recordLessonComplete(user.id, courseId, moduleId, lessonId);

      if (activeUserIdRef.current !== user.id) {
        setIsSaving(false);
        return { success: false, error: 'User session changed before progress could be saved' };
      }

      setIsSaving(false);

      if (result.error) {
        setError(result.error);
        return { success: false, error: result.error };
      }

      if (result.data) {
        setProgressMap((prev) => ({
          ...prev,
          [lessonId]: result.data!,
        }));
        return { success: true };
      }

      return { success: false, error: 'Unknown save error' };
    },
    [user]
  );

  // Reset lesson progress (useful for developer testing)
  const resetLessonProgress = useCallback(
    async (lessonId: string) => {
      setProgressMap((prev) => {
        const next = { ...prev };
        delete next[lessonId];
        return next;
      });

      // Clear dev local storage if in dev mode
      try {
        const raw = localStorage.getItem('codepath_dev_lesson_progress');
        if (raw) {
          const map = JSON.parse(raw);
          delete map[lessonId];
          localStorage.setItem('codepath_dev_lesson_progress', JSON.stringify(map));
        }
        localStorage.removeItem(`codepath_lesson_watch_${lessonId}`);
        localStorage.removeItem(`codepath_lesson_quiz_${lessonId}`);
      } catch {
        // Ignore
      }
    },
    []
  );

  // Helper: get lesson status
  const getLessonStatus = useCallback(
    (
      lessonId: string,
      defaultStatus: 'available' | 'locked' | 'upcoming' = 'locked'
    ): ProgressStatus | 'locked' => {
      const record = progressMap[lessonId];
      if (record?.status === 'completed') return 'completed';
      if (record?.status === 'in_progress') return 'in_progress';
      if (defaultStatus === 'available') return 'not_started';
      return 'locked';
    },
    [progressMap]
  );

  // Helper: get module progress
  const getModuleProgressById = useCallback(
    (courseId: string, moduleId: string): ModuleProgress => {
      const course = getCourseById(courseId);
      const mod = course?.modules.find((m) => m.id === moduleId);
      if (!mod) {
        return {
          moduleId,
          courseId,
          totalLessons: 0,
          completedLessons: 0,
          inProgressLessons: 0,
          percentage: 0,
          status: 'not_started',
        };
      }
      return calculateModuleProgress(mod, progressMap);
    },
    [progressMap]
  );

  // Helper: get course progress
  const getCourseProgressById = useCallback(
    (courseId: string): CourseProgress => {
      const course = getCourseById(courseId);
      if (!course) {
        return {
          courseId,
          totalLessons: 0,
          completedLessons: 0,
          inProgressLessons: 0,
          percentage: 0,
          status: 'not_started',
          modules: {},
        };
      }
      return calculateCourseProgress(course, progressMap);
    },
    [progressMap]
  );

  // Computed continue learning & summary
  const continueLearning = useMemo(() => {
    return calculateContinueLearning(coursesCatalog, progressMap);
  }, [progressMap]);

  const summary = useMemo(() => {
    return calculateProgressSummary(coursesCatalog, progressMap);
  }, [progressMap]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progressMap,
      isLoading: authLoading || isLoading,
      isSaving,
      error,
      startLesson,
      completeLesson,
      resetLessonProgress,
      refreshProgress,
      getLessonStatus,
      getModuleProgressById,
      getCourseProgressById,
      continueLearning,
      summary,
    }),
    [
      progressMap,
      authLoading,
      isLoading,
      isSaving,
      error,
      startLesson,
      completeLesson,
      resetLessonProgress,
      refreshProgress,
      getLessonStatus,
      getModuleProgressById,
      getCourseProgressById,
      continueLearning,
      summary,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgress = (): ProgressContextValue => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
