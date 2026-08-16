import React from 'react';
import {
  Terminal,
  Layers,
  Binary,
  Database,
  Cpu,
  BarChart3,
  Sparkles,
  Cloud,
  FolderGit2,
  Briefcase,
  Lock,
  CheckCircle2,
  ArrowRight,
  Clock,
  BookOpen,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import type { RoadmapStage } from '../../types/roadmap';

interface RoadmapStageNodeProps {
  stage: RoadmapStage;
  onSelect: (stage: RoadmapStage) => void;
  onExploreCourse?: (stage: RoadmapStage) => void;
  index: number;
}

export const RoadmapStageNode: React.FC<RoadmapStageNodeProps> = ({
  stage,
  onSelect,
  onExploreCourse,
  index,
}) => {
  const isAvailable = stage.status === 'available';

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal':
        return Terminal;
      case 'Layers':
        return Layers;
      case 'Binary':
        return Binary;
      case 'Database':
        return Database;
      case 'Cpu':
        return Cpu;
      case 'BarChart3':
        return BarChart3;
      case 'Sparkles':
        return Sparkles;
      case 'Cloud':
        return Cloud;
      case 'FolderGit2':
        return FolderGit2;
      case 'Briefcase':
        return Briefcase;
      default:
        return BookOpen;
    }
  };

  const Icon = getIcon(stage.iconName);
  const formattedOrder = String(stage.order).padStart(2, '0');

  return (
    <div
      id={`stage-${stage.id}`}
      onClick={() => onSelect(stage)}
      className={`group relative rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden p-6 sm:p-8 backdrop-blur ${
        isAvailable
          ? 'bg-slate-900/90 border-primary/40 shadow-[0_4px_20px_rgba(0,0,0,0.25)] shadow-black/25 hover:border-primary hover:shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-black/25 hover:-translate-y-1 ring-1 ring-primary/30'
          : 'bg-slate-950/70 border-slate-800/90 hover:border-slate-700 hover:bg-slate-900/60'
      }`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(stage);
        }
      }}
      aria-label={`Stage ${stage.order}: ${stage.title} (${stage.status})`}
    >
      <div className="relative z-10 flex flex-col space-y-5">
        {/* Top bar: Stage Number, Category, Level, Status Badge */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center space-x-2.5">
            {/* Numeric Badge */}
            <span
              className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border ${
                isAvailable
                  ? 'bg-primary/10 text-primary border-primary/30'
                  : 'bg-slate-900 text-slate-500 border-slate-800'
              }`}
            >
              STAGE {formattedOrder}
            </span>

            {/* Level Tag */}
            <span className="text-[11px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
              {stage.level}
            </span>

            {/* Optional Start Here Highlight */}
            {stage.highlightBadge && (
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-success/20 text-success border border-success/40 animate-pulse">
                {stage.highlightBadge}
              </span>
            )}
          </div>

          {/* Status Indicator Pill */}
          <div className="flex items-center space-x-2">
            {isAvailable ? (
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-success/10 border border-success/30 text-success text-xs font-mono font-semibold">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span>Available</span>
              </span>
            ) : (
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono">
                <Lock className="w-3 h-3 text-slate-500" />
                <span>Locked</span>
              </span>
            )}
          </div>
        </div>

        {/* Main Content: Icon + Title + Description */}
        <div className="flex items-start space-x-4 sm:space-x-5">
          {/* Stage Icon */}
          <div
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl p-[1px] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 ${
              isAvailable
                ? `bg-primary`
                : 'bg-slate-800'
            }`}
          >
            <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center">
              <Icon
                className={`w-6 h-6 sm:w-7 sm:h-7 ${
                  isAvailable ? 'text-primary' : 'text-slate-500'
                }`}
              />
            </div>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-1 min-w-0 flex-1">
            <h3
              className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                isAvailable
                  ? 'text-slate-100 group-hover:text-primaryHover'
                  : 'text-slate-300 group-hover:text-slate-100'
              }`}
            >
              {stage.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
              {stage.subtitle}
            </p>
          </div>
        </div>

        {/* Topics Preview Chips */}
        <div className="space-y-2 pt-1 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              <span>Core Curriculum</span>
            </span>
            <span
              className={`font-semibold ${
                isAvailable ? 'text-primary' : 'text-slate-400'
              }`}
            >
              {stage.topics.length} Topics
            </span>
          </div>

          {/* Chips list */}
          <div className="flex flex-wrap gap-1.5">
            {stage.topics.slice(0, 5).map((topic, i) => (
              <span
                key={i}
                className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-colors ${
                  isAvailable
                    ? 'bg-slate-900/90 text-slate-300 border-slate-800 group-hover:border-slate-700'
                    : 'bg-slate-950 text-slate-500 border-slate-800/60'
                }`}
              >
                {topic}
              </span>
            ))}
            {stage.topics.length > 5 && (
              <span className="text-[11px] font-mono px-2 py-1 rounded-lg bg-slate-900/60 text-slate-400 border border-slate-800">
                +{stage.topics.length - 5} more
              </span>
            )}
          </div>
        </div>

        {/* Lock Notice Banner (for locked stages) */}
        {!isAvailable && stage.lockReason && (
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
            <div className="flex items-center space-x-2 truncate">
              <Lock className="w-3.5 h-3.5 text-warning/80 shrink-0" />
              <span className="truncate">{stage.lockReason}</span>
            </div>
            <span className="text-[10px] text-slate-500 shrink-0 ml-2">Prerequisite</span>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{stage.estimatedHours}</span>
          </div>

          {isAvailable ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onExploreCourse) {
                  onExploreCourse(stage);
                } else {
                  onSelect(stage);
                }
              }}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-100 bg-primary hover:bg-primaryHover shadow-[0_4px_20px_rgba(0,0,0,0.25)] flex items-center space-x-1.5 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore Course</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-slate-400 group-hover:text-slate-300 transition-colors">
              <span>View Topics</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
