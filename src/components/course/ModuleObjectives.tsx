import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';

interface ModuleObjectivesProps {
  objectives: string[];
}

export const ModuleObjectives: React.FC<ModuleObjectivesProps> = ({ objectives }) => {
  return (
    <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 backdrop-blur space-y-4">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg bg-success/10 border border-success/30 flex items-center justify-center text-success">
          <Target className="w-4 h-4" />
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
          Learning Objectives
        </h2>
      </div>

      <p className="text-xs sm:text-sm font-mono text-slate-400">
        By the end of this module, you will be able to:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        {objectives.map((objective, index) => (
          <div
            key={index}
            className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start space-x-3 hover:border-slate-700 transition-colors"
          >
            <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-[10px] font-mono text-primary font-bold">
                {index + 1}
              </span>
            </div>
            <span className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              {objective}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
