import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LessonNavigationProps {
  onBackToModule: () => void;
  onMarkComplete: () => void;
}

export const LessonNavigation: React.FC<LessonNavigationProps> = ({
  onBackToModule,
  onMarkComplete,
}) => {
  return (
    <section className="rounded-xl bg-slate-900/88 border border-slate-800/90 p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur">
      <div className="grid lg:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={onBackToModule}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950/70 hover:bg-slate-900 border border-slate-800 px-4 py-3 text-sm font-bold text-slate-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Module
        </button>
        <button
          type="button"
          onClick={onMarkComplete}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-success/10 hover:bg-success/15 border border-success/30 px-4 py-3 text-sm font-bold text-success transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <CheckCircle2 className="w-4 h-4" />
          Mark Lesson Complete
        </button>
        <div
          aria-disabled="true"
          className="rounded-xl bg-slate-950/55 border border-slate-800 px-4 py-3 text-sm text-slate-400"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-slate-500">
                Next Lesson
              </p>
              <p className="font-bold text-slate-300">How Programs Work</p>
              <p className="text-xs text-slate-500 mt-1">
                Learn how source code is processed and executed.
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
          </div>
          <span className="mt-3 inline-flex rounded-full border border-slate-700 px-2 py-1 text-[11px] font-mono text-slate-500">
            Coming next
          </span>
        </div>
      </div>
    </section>
  );
};
