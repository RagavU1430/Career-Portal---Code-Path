import type { TopicStatus } from './course';

export type LessonStatus = TopicStatus;

export type LessonVideoProvider = 'youtube';

export type StudyModeOption = 'video' | 'notes' | 'both';

export interface LessonVideoChapter {
  label: string;
  timestamp: string;
}

export interface LessonVideo {
  provider: LessonVideoProvider;
  videoId: string;
  title: string;
  channel: string;
  durationLabel: string;
  recommendedTimestamp?: string;
  recommendedSeconds?: number;
  chapters: LessonVideoChapter[];
}

export interface LessonSource {
  name: string;
  title: string;
  description: string;
  url: string;
}

export interface LessonSection {
  id: string;
  title: string;
  summary: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  courseId: string;
  order: number;
  title: string;
  description: string;
  estimatedTime: string;
  level: string;
  moduleTitle: string;
  status: LessonStatus;
  video?: LessonVideo;
  objectives: string[];
  sections: LessonSection[];
  sources: LessonSource[];
  takeaways: string[];
}
