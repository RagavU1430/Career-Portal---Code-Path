import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';

interface ProblemHintsProps {
  hints: string[];
}

export const ProblemHints: React.FC<ProblemHintsProps> = ({ hints }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const hasMoreHints = visibleCount < hints.length;

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black text-slate-100">Hints</h2>
          <p className="mt-1 text-sm text-slate-500">
            Reveal one hint at a time when you are genuinely stuck.
          </p>
        </div>
        <Lightbulb className="h-5 w-5 text-warning" />
      </div>

      <div className="mt-4 space-y-3">
        {hints.slice(0, visibleCount).map((hint, index) => (
          <div
            key={`${hint}-${index}`}
            className="rounded-lg border border-warning/30 bg-warning/10 p-3"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-warning">
              Hint {index + 1}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">{hint}</p>
          </div>
        ))}

        {visibleCount === 0 && (
          <p className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm text-slate-500">
            Hints are hidden by default.
          </p>
        )}
      </div>

      {hasMoreHints && (
        <button
          type="button"
          onClick={() => setVisibleCount((count) => count + 1)}
          className="mt-4 rounded-lg border border-slate-800 px-3 py-2 text-sm font-bold text-slate-300 hover:bg-slate-950 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Show Hint {visibleCount + 1}
        </button>
      )}
    </section>
  );
};
