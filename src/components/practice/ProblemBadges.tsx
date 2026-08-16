import React from 'react';
import { CheckCircle2, Circle, Lock, PlayCircle } from 'lucide-react';
import type { ProblemDifficulty, ProblemStatus } from '../../types/problem';

const difficultyStyles: Record<ProblemDifficulty, string> = {
  easy: 'border-success/30 bg-success/10 text-success',
  medium: 'border-warning/30 bg-warning/10 text-warning',
  hard: 'border-error/30 bg-error/10 text-error',
};

const statusStyles: Record<ProblemStatus, string> = {
  not_started: 'border-slate-800 bg-slate-950 text-slate-500',
  attempted: 'border-warning/30 bg-warning/10 text-warning',
  solved: 'border-success/30 bg-success/10 text-success',
};

export const DifficultyBadge: React.FC<{ difficulty: ProblemDifficulty }> = ({
  difficulty,
}) => (
  <span
    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold capitalize ${difficultyStyles[difficulty]}`}
  >
    {difficulty}
  </span>
);

export const StatusBadge: React.FC<{ status: ProblemStatus; locked?: boolean }> = ({
  status,
  locked = false,
}) => {
  if (locked) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-semibold text-slate-500">
        <Lock className="h-3.5 w-3.5" />
        Locked
      </span>
    );
  }

  const icon =
    status === 'solved' ? (
      <CheckCircle2 className="h-3.5 w-3.5" />
    ) : status === 'attempted' ? (
      <PlayCircle className="h-3.5 w-3.5" />
    ) : (
      <Circle className="h-3.5 w-3.5" />
    );

  const label =
    status === 'solved'
      ? 'Solved'
      : status === 'attempted'
        ? 'Attempted'
        : 'Not Started';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {icon}
      {label}
    </span>
  );
};
