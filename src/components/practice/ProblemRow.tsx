import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DifficultyBadge, StatusBadge } from './ProblemBadges';
import type { ProblemWithProgress } from '../../types/problem';

interface ProblemRowProps {
  problem: ProblemWithProgress;
  onOpen: (slug: string) => void;
}

export const ProblemRow: React.FC<ProblemRowProps> = ({ problem, onOpen }) => (
  <article className="rounded-xl border border-slate-800 bg-slate-900 transition-colors hover:border-primary hover:bg-slate-850">
    <button
      type="button"
      onClick={() => onOpen(problem.slug)}
      className="grid w-full gap-3 p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:grid-cols-[minmax(0,1fr)_auto]"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={problem.status} />
          <DifficultyBadge difficulty={problem.difficulty} />
          <span className="font-mono text-xs text-slate-500">#{problem.id}</span>
        </div>

        <h2 className="mt-3 text-lg font-black text-slate-100">{problem.title}</h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-400">
          {problem.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {problem.topics.map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-semibold text-slate-500"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <span className="inline-flex items-center justify-center gap-2 self-center rounded-lg bg-primary px-3 py-2 text-sm font-bold text-surface hover:bg-primaryHover">
        {problem.status === 'solved' ? 'View' : 'Solve'}
        <ArrowRight className="h-4 w-4" />
      </span>
    </button>
  </article>
);
