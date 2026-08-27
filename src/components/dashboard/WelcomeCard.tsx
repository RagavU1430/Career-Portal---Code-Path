// ==============================================================================
// CODEPATH Phase 1 (updated): WelcomeCard
// Now accepts and renders: streak count, XP progress bar, and level.
// ==============================================================================

import React from 'react';
import { ArrowRight, Terminal, Flame, Zap } from 'lucide-react';

interface WelcomeCardProps {
  displayName: string;
  onContinueLearning: () => void;
  // Gamification props (optional — gracefully degrades when not yet loaded)
  streakCount?: number;
  isActiveToday?: boolean;
  xpPoints?: number;
  xpProgress?: number;
  xpToNextLevel?: number;
  level?: number;
}

export const WelcomeCard: React.FC<WelcomeCardProps> = ({
  displayName,
  onContinueLearning,
  streakCount = 0,
  isActiveToday = false,
  xpPoints = 0,
  xpProgress = 0,
  level = 1,
}) => {
  const firstName = displayName ? displayName.split(' ')[0] : '';
  const greeting = firstName ? `Welcome back, ${firstName}` : 'Welcome back';

  return (
    <div className="relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

        {/* Left: Greeting + gamification stats */}
        <div className="space-y-4 max-w-2xl">
          {/* Greeting */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Developer Journey
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-black text-slate-100 tracking-tight leading-tight">
              {greeting} 👋
            </h1>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Continue your journey toward becoming a job-ready developer.
            </p>
          </div>

          {/* Gamification row: Streak + Level + XP bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Streak badge */}
            <div
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 ${
                streakCount > 0
                  ? 'border-primary/30 bg-primary/10'
                  : 'border-slate-800 bg-slate-950'
              }`}
            >
              <Flame
                className={`h-4 w-4 shrink-0 ${streakCount > 0 ? 'text-primary' : 'text-slate-600'}`}
              />
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  {isActiveToday ? 'Active streak' : 'Daily streak'}
                </p>
                <p className="text-sm font-black text-slate-100">
                  {streakCount > 0 ? `${streakCount} day${streakCount !== 1 ? 's' : ''}` : 'Start today'}
                </p>
              </div>
            </div>

            {/* XP + Level */}
            <div className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-warning" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Level {level}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  {xpPoints} XP total
                </span>
              </div>
              {/* XP Progress bar */}
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-warning transition-all duration-700"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
              <p className="mt-1 text-[10px] text-slate-600 text-right">
                {100 - xpProgress} XP to Level {level + 1}
              </p>
            </div>
          </div>
        </div>

        {/* Right: CTA */}
        <div className="flex-shrink-0 lg:mt-2">
          <button
            onClick={onContinueLearning}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-primary hover:bg-primaryHover text-surface font-bold text-sm shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all flex items-center justify-center gap-3 group hover:-translate-y-0.5"
          >
            <Terminal className="w-4 h-4 text-slate-100/90" />
            <span>Continue Learning</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
