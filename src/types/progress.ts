export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';

export interface LessonProgress {
  id?: string;
  userId: string;
  lessonId: string;
  courseId: string;
  moduleId: string;
  status: ProgressStatus;
  startedAt: string;
  completedAt?: string | null;
  updatedAt: string;
}

export interface ModuleProgress {
  moduleId: string;
  courseId: string;
  totalLessons: number;
  completedLessons: number;
  inProgressLessons: number;
  percentage: number;
  status: ProgressStatus;
}

export interface CourseProgress {
  courseId: string;
  totalLessons: number;
  completedLessons: number;
  inProgressLessons: number;
  percentage: number;
  status: ProgressStatus;
  modules: Record<string, ModuleProgress>;
}

export interface ContinueLearningInfo {
  courseId: string;
  courseTitle: string;
  moduleId: string;
  moduleTitle: string;
  lessonId: string;
  lessonTitle: string;
  lessonOrder: number;
  totalLessonsInModule: number;
  completedLessonsInModule: number;
  status: ProgressStatus;
  route: string;
  isCourseCompleted: boolean;
}

export interface UserProgressSummary {
  lessonsCompleted: number;
  lessonsInProgress: number;
  coursesStarted: number;
  coursesCompleted: number;
}
