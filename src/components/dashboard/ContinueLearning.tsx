import React from 'react';
import { Play, Terminal, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

interface ContinueLearningProps {
  onStartLearning: () => void;
}

export const ContinueLearning: React.FC<ContinueLearningProps> = ({ onStartLearning }) => {
  return (
    <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Terminal className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Continue Learning
          </h2>
        </div>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
          Primary Track
        </span>
      </div>

      {/* Module Details Box */}
      <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
              Module 1 • Fundamentals
            </span>
            <h3 className="text-xl font-bold text-white mt-0.5">
              Programming Basics
            </h3>
          </div>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>Ready to start</span>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Master variables, data types, conditional branching, loops, and basic algorithmic thinking with interactive examples.
        </p>

        {/* Progress Bar Area */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Course Progress</span>
            <span className="text-slate-300 font-semibold">0% (0 / 24 Lessons)</span>
          </div>
          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: '0%' }}
            />
          </div>
        </div>

        {/* Meta badges */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-indigo-400" /> ~4.5 Hours
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 24 Interactive Lessons
          </span>
        </div>
      </div>

      {/* Action CTA */}
      <button
        onClick={onStartLearning}
        className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-semibold shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center space-x-2 hover:scale-[1.01]"
      >
        <Play className="w-4 h-4 fill-white" />
        <span>Start Learning</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
