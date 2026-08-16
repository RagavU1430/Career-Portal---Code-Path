import React from 'react';
import { CheckCircle2, Circle, ListChecks, PlayCircle } from 'lucide-react';
import type { PracticeStats as PracticeStatsType } from '../../types/problem';

interface PracticeStatsProps {
  stats: PracticeStatsType;
  isLoading: boolean;
}

export const PracticeStats: React.FC<PracticeStatsProps> = ({ stats, isLoading }) => {
  const items = [
    {
      label: 'Solved',
      value: stats.solvedProblems,
      icon: CheckCircle2,
      tone: 'text-success',
    },
    {
      label: 'Attempted',
      value: stats.attemptedProblems,
      icon: PlayCircle,
      tone: 'text-warning',
    },
    {
      label: 'Not Started',
      value: stats.notStartedProblems,
      icon: Circle,
      tone: 'text-slate-500',
    },
    {
      label: 'Published',
      value: stats.totalProblems,
      icon: ListChecks,
      tone: 'text-primary',
    },
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Practice stats">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.label}
            className="rounded-xl border border-slate-800 bg-slate-900 p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {item.label}
              </p>
              <Icon className={`h-4 w-4 ${item.tone}`} />
            </div>
            <p className="mt-2 font-mono text-2xl font-black text-slate-100">
              {isLoading ? '...' : item.value}
            </p>
          </article>
        );
      })}
    </section>
  );
};
