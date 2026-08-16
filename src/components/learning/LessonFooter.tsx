import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface LessonFooterProps {
  label: string;
  previousLabel?: string;
  nextLabel?: string;
  onPrevious: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
}

export const LessonFooter: React.FC<LessonFooterProps> = ({
  label,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  onPrevious,
  onNext,
  nextDisabled = false,
}) => {
  return (
    <footer className="sticky bottom-0 z-30 border-t border-slate-800 bg-slate-950/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevious}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">{previousLabel}</span>
        </button>

        <span className="text-xs font-semibold text-slate-500 sm:text-sm">{label}</span>

        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-bold text-surface hover:bg-primaryHover disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="hidden sm:inline">{nextLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
};
