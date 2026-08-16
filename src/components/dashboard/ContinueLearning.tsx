import React from 'react';
import { Play, Terminal, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

interface ContinueLearningProps {
  onStartLearning: () => void;
}

export const ContinueLearning: React.FC<ContinueLearningProps> = ({ onStartLearning }) => {
  return (
    <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <Terminal className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight">
            Continue Learning
          </h2>
        </div>
        <span className="text-xs font-mono text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
          Primary Track
        </span>
      </div>

      {/* Module Details Box */}
      <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
              Stage 01 • Primary Track
            </span>
            <h3 className="text-xl font-bold text-slate-100 mt-0.5">
              Programming Fundamentals
            </h3>
          </div>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-warning animate-pulse"></span>
            <span>Not Started</span>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
          Start your learning journey. Learn variables, data types, conditional logic, loops, functions, and algorithmic problem-solving.
        </p>

        {/* Progress Bar Area */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Course Progress</span>
            <span className="text-slate-300 font-semibold">0% (0 / 4 Modules)</span>
          </div>
          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: '0%' }}
            />
          </div>
        </div>

        {/* Meta badges */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-primary" /> 10–15 Hours
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-success" /> 4 Structured Modules
          </span>
        </div>
      </div>

      {/* Action CTA */}
      <button
        onClick={onStartLearning}
        className="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-primaryHover text-surface font-bold shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all flex items-center justify-center space-x-2 hover:scale-[1.01] cursor-pointer"
      >
        <Play className="w-4 h-4 fill-white" />
        <span>Start Course</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
