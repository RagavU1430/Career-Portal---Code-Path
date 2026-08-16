export type TopicStatus = 'available' | 'locked' | 'upcoming';

export type ModuleStatus = 'available' | 'locked' | 'upcoming';

export type CourseStatus = 'not_started' | 'available' | 'locked';

export interface Topic {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  description: string;
  estimatedTime: string;
  status: TopicStatus;
}

export interface Module {
  id: string;
  courseId: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  estimatedTime: string;
  status: ModuleStatus;
  lockReason?: string;
  objectives: string[];
  topics: Topic[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  level: string;
  category: string;
  estimatedTime: string;
  skills: string[];
  whatYoullLearn: string[];
  modules: Module[];
  status: CourseStatus;
}
