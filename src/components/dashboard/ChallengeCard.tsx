import React from 'react';
import { Zap, Tag, Trophy, ArrowRight, Code2 } from 'lucide-react';
import type { DailyChallenge } from '../../types/dashboard';

interface ChallengeCardProps {
  challenge: DailyChallenge;
  onSolveChallenge: () => void;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  challenge,
  onSolveChallenge,
}) => {
  return (
    <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-5">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-warning/10 border border-warning/30 flex items-center justify-center text-warning">
            <Zap className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight">
            Today's Challenge
          </h2>
        </div>
        <span className="text-xs font-mono text-success bg-success/10 border border-success/20 px-2.5 py-1 rounded-full flex items-center gap-1">
          <Trophy className="w-3 h-3" /> +{challenge.xpReward} XP
        </span>
      </div>

      {/* Challenge preview info */}
      <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code2 className="w-4 h-4 text-primary" />
            <h3 className="text-lg font-bold text-slate-100">{challenge.title}</h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-success/10 text-success border border-success/30 font-mono">
            {challenge.difficulty}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
          {challenge.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {challenge.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-primary"
            >
              <Tag className="w-2.5 h-2.5 text-primary" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onSolveChallenge}
        className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-primary/60 text-slate-200 hover:text-slate-100 font-semibold transition-all flex items-center justify-center space-x-2 text-sm shadow-md"
      >
        <Zap className="w-4 h-4 text-primary" />
        <span>Solve Challenge</span>
        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};
