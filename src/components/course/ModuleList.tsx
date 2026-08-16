import React from 'react';
import { Layers } from 'lucide-react';
import { ModuleCard } from './ModuleCard';
import type { Module } from '../../types/course';

interface ModuleListProps {
  modules: Module[];
  onOpenModule: (module: Module) => void;
  onLockedClick: (module: Module) => void;
}

export const ModuleList: React.FC<ModuleListProps> = ({
  modules,
  onOpenModule,
  onLockedClick,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-slate-800 flex items-center justify-center text-primary">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
            Course Modules ({modules.length})
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Sequential Progression
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((module) => (
          <ModuleCard
            key={module.id}
            module={module}
            onOpenModule={onOpenModule}
            onLockedClick={onLockedClick}
          />
        ))}
      </div>
    </div>
  );
};
