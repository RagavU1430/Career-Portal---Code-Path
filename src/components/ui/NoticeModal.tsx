import React from 'react';
import { Terminal, X, ArrowRight, ShieldCheck, Code2 } from 'lucide-react';

interface NoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  targetStep?: string;
  description?: string;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({
  isOpen,
  onClose,
  title = 'Feature Planned for Upcoming Step',
  targetStep = 'Step 9+: Editor and Execution',
  description = 'This feature is part of upcoming roadmap milestones. Steps 1 through 8 are completed or in active scope.',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur animate-fade-in">
      <div
        className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.25)] text-slate-100"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono tracking-wider uppercase text-primary font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Scope Roadmap
            </span>
            <h3 id="notice-modal-title" className="text-lg font-bold text-slate-100">
              {title}
            </h3>
          </div>
        </div>

        {/* Target Step Badge */}
        <div className="mb-4 p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-slate-300 font-medium">{targetStep}</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30 font-mono">
            Planned
          </span>
        </div>

        {/* Body Text */}
        <p className="text-sm text-slate-300 leading-relaxed mb-6 font-sans">
          {description}
        </p>

        {/* Roadmap Steps Summary */}
        <div className="mb-6 p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-400 space-y-1.5">
          <div className="text-slate-300 font-semibold mb-1">Locked Roadmap Status:</div>
          <div className="space-y-1 text-slate-400">
            <div className="flex items-center space-x-2 text-success">
              <span>✓</span>
              <span>Step 1: Setup & Landing (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-success">
              <span>✓</span>
              <span>Step 2: Authentication (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-success">
              <span>✓</span>
              <span>Step 3: Dashboard (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-success">
              <span>✓</span>
              <span>Step 4: Interactive Roadmap (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-success">
              <span>✓</span>
              <span>Step 5: Course + Module Pages (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-success">
              <span>✓</span>
              <span>Step 6: First Lesson (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-success">
              <span>✓</span>
              <span>Step 7: Real Progress Tracking (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-primary font-semibold">
              <span>●</span>
              <span>Step 8: Coding Problems (Current)</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className="w-full py-2.5 px-4 bg-primary hover:bg-primaryHover text-surface font-medium rounded-lg transition-colors flex items-center justify-center space-x-2 cursor-pointer"
        >
          <span>Dismiss</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
