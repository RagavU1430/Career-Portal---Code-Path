import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface SolutionExplanationProps {
  explanation: string;
}

export const SolutionExplanation: React.FC<SolutionExplanationProps> = ({
  explanation,
}) => {
  const [isOpen, setOpen] = useState(false);

  if (!explanation) return null;

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-expanded={isOpen}
      >
        <div>
          <h2 className="text-lg font-black text-slate-100">View Explanation</h2>
          <p className="mt-1 text-sm text-slate-500">
            Conceptual explanation only. Code execution and verified submissions come later.
          </p>
        </div>
        {isOpen ? (
          <ChevronDown className="h-5 w-5 text-slate-500" />
        ) : (
          <ChevronRight className="h-5 w-5 text-slate-500" />
        )}
      </button>

      {isOpen && (
        <p className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm leading-relaxed text-slate-300">
          {explanation}
        </p>
      )}
    </section>
  );
};
