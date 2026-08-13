import React from 'react';
import { Compass, ArrowRight, Lightbulb, CheckCircle2 } from 'lucide-react';
import type { NextStepRecommendation } from '../../types/dashboard';

interface NextStepCardProps {
  recommendation: NextStepRecommendation;
  onAction: () => void;
}

export const NextStepCard: React.FC<NextStepCardProps> = ({
  recommendation,
  onAction,
}) => {
  return (
    <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Compass className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Recommended Next Step
          </h2>
        </div>
        <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full flex items-center gap-1">
          <Lightbulb className="w-3 h-3" /> Recommended
        </span>
      </div>

      {/* Content box */}
      <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
        <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
          Suggested Milestone
        </span>
        <h3 className="text-lg font-bold text-white">
          {recommendation.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          {recommendation.description}
        </p>

        <div className="pt-2 flex items-center space-x-2 text-xs font-mono text-slate-400">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Curriculum Track: <strong className="text-slate-200">{recommendation.trackName}</strong></span>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={onAction}
        className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-semibold shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center space-x-2 text-sm hover:scale-[1.01]"
      >
        <span>{recommendation.actionLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
