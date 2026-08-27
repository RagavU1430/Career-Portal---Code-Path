import type { TopicStatus } from './course';

export type LessonStatus = TopicStatus;

export type LessonVideoProvider = 'youtube';

export type StudyModeOption = 'video' | 'notes' | 'both';

export type VideoLanguage = 'english' | 'tamil';

export interface LessonVideoChapter {
  label: string;
  timestamp: string;
}

export interface LessonVideo {
  provider: LessonVideoProvider;
  videoId: string;
  title: string;
  channel: string;
  language?: VideoLanguage;
  durationLabel: string;
  youtubeUrl?: string;
  embedUrl?: string;
  topic?: string;
  verifiedAt?: string;
  recommendationReason?: string;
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
  body?: string[];
}

export interface LessonCodeExample {
  language: 'python' | 'java' | 'c' | 'text';
  title: string;
  code: string;
  output?: string;
  explanation: string[];
}

export interface LessonPracticeTask {
  title: string;
  difficulty: 'easy' | 'medium';
  prompt: string;
  checklist: string[];
}

export interface LessonQuizOption {
  id: string;
  label: string;
}

export interface LessonQuizQuestion {
  question: string;
  options: LessonQuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface LessonDailyCodingLink {
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  url: string;
  reason: string;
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
  videos?: {
    english?: LessonVideo;
    tamil?: LessonVideo;
  };
  objectives: string[];
  sections: LessonSection[];
  codeExample: LessonCodeExample;
  commonMistakes: string[];
  practice: LessonPracticeTask[];
  quiz: LessonQuizQuestion[];
  dailyCoding?: LessonDailyCodingLink;
  sources: LessonSource[];
  takeaways: string[];
}
