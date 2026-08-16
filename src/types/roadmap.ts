export type RoadmapStatus = 'available' | 'locked' | 'upcoming' | 'completed';

export type RoadmapCategory = 'all' | 'foundations' | 'development' | 'data' | 'ai' | 'career';

export interface RoadmapStage {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  category: RoadmapCategory;
  status: RoadmapStatus;
  lockReason?: string;
  prerequisites?: string[];
  topics: string[];
  estimatedHours: string;
  iconName: string;
  accentColor: string;
  level: string;
  highlightBadge?: string;
}

export interface RoadmapFilterOption {
  id: RoadmapCategory;
  label: string;
  description: string;
}
