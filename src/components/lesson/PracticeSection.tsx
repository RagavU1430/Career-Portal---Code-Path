import React from 'react';
import { PencilLine } from 'lucide-react';

const exercises = [
  'Write the steps for making a cup of tea.',
  'Write an algorithm for finding the larger of two numbers.',
  'Choose a daily activity and describe it as a sequence of precise instructions.',
  'Explain in your own words: "What is programming?"',
];

export const PracticeSection: React.FC = () => {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {exercises.map((exercise, index) => (
        <div
          key={exercise}
          className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 flex gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-warning/10 border border-warning/30 text-warning flex items-center justify-center shrink-0">
            <PencilLine className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-mono font-bold text-warning">
              Exercise {index + 1}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed mt-1">{exercise}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
