export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badgeText?: string;
}

export interface RoadmapStep {
  id: number;
  title: string;
  subtitle: string;
  iconName: string;
  topics: string[];
}

export interface ProjectPreviewItem {
  id: string;
  category: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  accentClass: string;
}
