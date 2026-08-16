import React from 'react';
import { Filter, Layers, Code, Database, Sparkles, Briefcase, LayoutGrid } from 'lucide-react';
import type { RoadmapCategory, RoadmapFilterOption, RoadmapStage } from '../../types/roadmap';

interface RoadmapFiltersProps {
  filters: RoadmapFilterOption[];
  activeFilter: RoadmapCategory;
  onFilterChange: (category: RoadmapCategory) => void;
  stages: RoadmapStage[];
}

export const RoadmapFilters: React.FC<RoadmapFiltersProps> = ({
  filters,
  activeFilter,
  onFilterChange,
  stages,
}) => {
  const getFilterIcon = (id: RoadmapCategory) => {
    switch (id) {
      case 'all':
        return LayoutGrid;
      case 'foundations':
        return Code;
      case 'development':
        return Layers;
      case 'data':
        return Database;
      case 'ai':
        return Sparkles;
      case 'career':
        return Briefcase;
      default:
        return Filter;
    }
  };

  const getStageCount = (category: RoadmapCategory) => {
    if (category === 'all') return stages.length;
    return stages.filter((s) => s.category === category).length;
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
      {/* Category Pills */}
      <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
        {filters.map((filter) => {
          const Icon = getFilterIcon(filter.id);
          const count = getStageCount(filter.id);
          const isActive = activeFilter === filter.id;

          return (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap ${
                isActive
                  ? 'bg-primary text-surface border border-primary'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-850 border border-slate-800'
              }`}
              aria-label={`Filter by ${filter.label}`}
              aria-pressed={isActive}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-100' : 'text-slate-400'}`} />
              <span>{filter.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isActive
                    ? 'bg-surface/20 text-slate-100'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Info */}
      <div className="text-xs font-mono text-slate-500 hidden md:block">
        Showing{' '}
        <span className="text-primary font-bold">
          {activeFilter === 'all'
            ? `${stages.length} of ${stages.length}`
            : `${stages.filter((s) => s.category === activeFilter).length} of ${stages.length}`}
        </span>{' '}
        stages
      </div>
    </div>
  );
};
