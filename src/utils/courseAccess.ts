import type { Course, Module, Topic } from '../types/course';
import type { LessonProgress } from '../types/progress';

type ProgressMap = Record<string, LessonProgress>;

const COURSE_PREREQUISITE_LESSON: Record<string, string | undefined> = {
  'programming-fundamentals': undefined,
  oop: 'beginner-coding-problems',
  dsa: 'real-world-oop-project',
  'sql-databases': 'dynamic-programming',
  'cs-fundamentals': 'sql-window-functions',
  'data-science': 'software-sdlc-apis',
  'ai-ml': 'eda-visualization',
  'cloud-deployment': 'generative-ai-transformers',
  projects: 'cloud-cicd-pipelines',
  'job-ready': 'project-portfolio-showcase',
};

const orderedModules = (course: Course): Module[] =>
  [...course.modules].sort((a, b) => a.order - b.order);

const orderedTopics = (course: Course): Array<{ module: Module; topic: Topic }> =>
  orderedModules(course).flatMap((module) =>
    [...module.topics]
      .sort((a, b) => a.order - b.order)
      .map((topic) => ({ module, topic }))
  );

export const canAccessCourse = (
  course: Course | undefined,
  progressMap: ProgressMap,
  isAdmin: boolean
): boolean => {
  if (!course) return false;
  if (isAdmin) return true;
  const prerequisiteLessonId = COURSE_PREREQUISITE_LESSON[course.id];
  if (!(course.id in COURSE_PREREQUISITE_LESSON)) return course.status !== 'locked';
  return !prerequisiteLessonId || progressMap[prerequisiteLessonId]?.status === 'completed';
};

export const canAccessTopic = (
  course: Course | undefined,
  topicId: string,
  progressMap: ProgressMap,
  isAdmin: boolean
): boolean => {
  if (!course) return false;
  if (isAdmin) return true;
  if (!canAccessCourse(course, progressMap, false)) return false;

  const topics = orderedTopics(course);
  const currentIndex = topics.findIndex(({ topic }) => topic.id === topicId);
  if (currentIndex < 0) return false;

  const current = topics[currentIndex];
  if (current.module.status !== 'available' || current.topic.status !== 'available') return false;

  const currentProgress = progressMap[topicId]?.status;
  if (currentProgress === 'completed' || currentProgress === 'in_progress') return true;
  if (currentIndex === 0) return true;

  const previousTopic = topics[currentIndex - 1].topic;
  return progressMap[previousTopic.id]?.status === 'completed';
};

export const canAccessModule = (
  course: Course | undefined,
  moduleId: string,
  progressMap: ProgressMap,
  isAdmin: boolean
): boolean => {
  if (!course) return false;
  if (isAdmin) return true;
  if (!canAccessCourse(course, progressMap, false)) return false;

  const module = course.modules.find((item) => item.id === moduleId);
  if (!module || module.status !== 'available') return false;
  return module.topics.some((topic) => canAccessTopic(course, topic.id, progressMap, false));
};

export const getFirstAccessibleTopic = (
  course: Course,
  module: Module,
  progressMap: ProgressMap,
  isAdmin: boolean
): Topic | undefined =>
  [...module.topics]
    .sort((a, b) => a.order - b.order)
    .find((topic) => canAccessTopic(course, topic.id, progressMap, isAdmin));
