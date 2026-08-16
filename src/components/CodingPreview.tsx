import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, ListFilter, Search } from 'lucide-react';

interface CodingPreviewProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const CodingPreview: React.FC<CodingPreviewProps> = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl space-y-4 text-center">
          <div className="inline-flex items-center space-x-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-mono text-primary">
            <Code2 className="h-3.5 w-3.5" />
            <span>PRACTICE SYSTEM</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">
            Browse problems. Read carefully. Practice deliberately.
          </h2>
          <p className="text-base text-slate-400">
            Step 8 focuses on problem discovery, structured problem content, hints, and
            self-tracked practice status. The editor and execution workflow come later.
          </p>
        </div>

        <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
          <div className="flex flex-col gap-3 border-b border-slate-800 bg-slate-900 px-5 py-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-100">Problem Library</h3>
              <p className="text-xs text-slate-500">Search, filter, sort, and continue practicing.</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Search className="h-4 w-4 text-primary" />
              <span>arrays</span>
              <ListFilter className="ml-2 h-4 w-4 text-primary" />
              <span>Easy</span>
            </div>
          </div>

          <div className="divide-y divide-slate-800">
            {[
              ['Two Sum', 'Easy', 'Arrays / Hashing', 'Attempted'],
              ['Reverse a String', 'Easy', 'Strings', 'Not Started'],
              ['Valid Parentheses', 'Medium', 'Strings / Stacks', 'Solved'],
            ].map(([title, difficulty, topics, status]) => (
              <div
                key={title}
                className="grid gap-3 px-5 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-semibold text-slate-500">
                      {status}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                        difficulty === 'Medium'
                          ? 'border-warning/30 bg-warning/10 text-warning'
                          : 'border-success/30 bg-success/10 text-success'
                      }`}
                    >
                      {difficulty}
                    </span>
                  </div>
                  <h4 className="mt-2 text-lg font-bold text-slate-100">{title}</h4>
                  <p className="mt-1 text-sm text-slate-500">{topics}</p>
                </div>
                <CheckCircle2 className="hidden h-5 w-5 text-success md:block" />
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 bg-slate-900 px-5 py-4">
            <button
              type="button"
              onClick={() => navigate('/practice')}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-surface hover:bg-primaryHover"
            >
              Open Practice
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
