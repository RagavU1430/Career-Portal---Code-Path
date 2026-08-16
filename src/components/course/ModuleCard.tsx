import React from 'react';
import {
  Layers,
  Lock,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import type { Module } from '../../types/course';

interface ModuleCardProps {
  module: Module;
  onOpenModule: (module: Module) => void;
  onLockedClick: (module: Module) => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  onOpenModule,
  onLockedClick,
}) => {
  const isAvailable = module.status === 'available';
  const formattedOrder = String(module.order).padStart(2, '0');

  const handleClick = () => {
    if (isAvailable) {
      onOpenModule(module);
    } else {
      onLockedClick(module);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden p-6 sm:p-7 backdrop-blur ${
        isAvailable
          ? 'bg-slate-900/90 border-primary/40 shadow-[0_4px_20px_rgba(0,0,0,0.25)] shadow-black/25 hover:border-primary hover:shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-black/25 hover:-translate-y-1 ring-1 ring-primary/30'
          : 'bg-slate-950/70 border-slate-800/90 hover:border-slate-700 hover:bg-slate-900/60'
      }`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`Module ${module.order}: ${module.title} (${module.status})`}
    >
      {/* Background glowing Accent for available module */}
      {isAvailable && (
      )}

      <div className="relative z-10 flex flex-col space-y-5">
        {/* Header line: Order badge, Estimated time, Status pill */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center space-x-2.5">
            <span
              className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border ${
                isAvailable
                  ? 'bg-primary/10 text-primary border-primary/30'
                  : 'bg-slate-900 text-slate-500 border-slate-800'
              }`}
            >
              MODULE {formattedOrder}
            </span>

            <span className="text-xs font-mono text-slate-400 flex items-center gap-1 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{module.estimatedTime}</span>
            </span>
          </div>

          {/* Status pill */}
          <div>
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

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h3
            className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${
              isAvailable
                ? 'text-slate-100 group-hover:text-primaryHover'
                : 'text-slate-300 group-hover:text-slate-100'
            }`}
          >
            {module.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
            {module.description}
          </p>
        </div>

        {/* Topics preview chips */}
        <div className="space-y-2 pt-1 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              <span>Curriculum Topics</span>
            </span>
            <span
              className={`font-semibold ${
                isAvailable ? 'text-primary' : 'text-slate-400'
              }`}
            >
              {module.topics.length} Topics
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {module.topics.slice(0, 4).map((topic, i) => (
              <span
                key={i}
                className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-colors ${
                  isAvailable
                    ? 'bg-slate-900/90 text-slate-300 border-slate-800 group-hover:border-slate-700'
                    : 'bg-slate-950 text-slate-500 border-slate-800/60'
                }`}
              >
                {topic.title}
              </span>
            ))}
            {module.topics.length > 4 && (
              <span className="text-[11px] font-mono px-2 py-1 rounded-lg bg-slate-900/60 text-slate-400 border border-slate-800">
                +{module.topics.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Lock note banner (if locked) */}
        {!isAvailable && module.lockReason && (
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
            <div className="flex items-center space-x-2 truncate">
              <Lock className="w-3.5 h-3.5 text-warning/80 shrink-0" />
              <span className="truncate">{module.lockReason}</span>
            </div>
            <span className="text-[10px] text-slate-500 shrink-0 ml-2">Prerequisite</span>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-500">
            {module.topics.length} Lessons scheduled
          </span>

          {isAvailable ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenModule(module);
              }}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-100 bg-primary hover:bg-primaryHover shadow-[0_4px_20px_rgba(0,0,0,0.25)] flex items-center space-x-1.5 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Open Module</span>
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
