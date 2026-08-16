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
  ChevronRight,
  Compass,
} from 'lucide-react';
import type { RoadmapStage } from '../../types/roadmap';

interface RoadmapSidebarProps {
  stages: RoadmapStage[];
  activeStageId?: string;
  onSelectStage: (stage: RoadmapStage) => void;
}

export const RoadmapSidebar: React.FC<RoadmapSidebarProps> = ({
  stages,
  activeStageId,
  onSelectStage,
}) => {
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
        return Terminal;
    }
  };

  const handleStageClick = (stage: RoadmapStage) => {
    const el = document.getElementById(`stage-${stage.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    onSelectStage(stage);
  };

  return (
    <div className="sticky top-28 rounded-xl bg-slate-900/80 border border-slate-800/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <Compass className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-100 tracking-tight">
            Learning Path
          </h2>
        </div>
        <span className="text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full font-semibold">
          10 Stages
        </span>
      </div>

      {/* Sequential List */}
      <div className="space-y-1.5 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
        {stages.map((stage) => {
          const Icon = getIcon(stage.iconName);
          const isAvailable = stage.status === 'available';
          const isCurrentActive = activeStageId === stage.id;
          const formattedOrder = String(stage.order).padStart(2, '0');

          return (
            <button
              key={stage.id}
              onClick={() => handleStageClick(stage)}
              className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between group ${
                isAvailable
                  ? 'bg-primary/10 text-primary border border-primary/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-2.5 min-w-0">
                {/* Numeric badge */}
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isAvailable
                      ? 'bg-primary/20 text-primary'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {formattedOrder}
                </span>

                {/* Icon */}
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isAvailable ? 'text-primary' : 'text-slate-500 group-hover:text-slate-400'
                  }`}
                />

                {/* Title */}
                <span className="truncate text-xs font-medium">
                  {stage.title}
                </span>
              </div>

              {/* Status */}
              <div className="shrink-0 ml-2 flex items-center">
                {isAvailable ? (
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                ) : (
                  <Lock className="w-3 h-3 text-slate-600 group-hover:text-slate-500" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick summary footer */}
      <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
        <div className="flex justify-between">
          <span>Active Track:</span>
          <span className="text-success font-semibold">Stage 01</span>
        </div>
        <div className="flex justify-between">
          <span>Est. Duration:</span>
          <span className="text-slate-300">~280 Hours</span>
        </div>
      </div>
    </div>
  );
};
