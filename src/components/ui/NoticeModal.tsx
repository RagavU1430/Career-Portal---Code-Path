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
  title = "Feature Planned for Future Step",
  targetStep = "Step 2: Authentication",
  description = "You are currently exploring STEP 1 (Foundation + Supabase Setup + Landing Page). This feature will be fully functional in the upcoming phase of development."
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-md bg-slate-900/95 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl text-slate-100 border-glow"
        onClick={(e) => e.stopPropagation()}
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
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono tracking-wider uppercase text-cyan-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Step 3 Active Scope
            </span>
            <h3 className="text-lg font-bold text-slate-100">{title}</h3>
          </div>
        </div>

        {/* Target Step Badge */}
        <div className="mb-4 p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code2 className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-mono text-indigo-300 font-medium">{targetStep}</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
            Upcoming
          </span>
        </div>

        {/* Body Text */}
        <p className="text-sm text-slate-300 leading-relaxed mb-6">
          {description}
        </p>

        {/* Roadmap Steps Summary */}
        <div className="mb-6 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-400 space-y-1.5">
          <div className="text-slate-300 font-semibold mb-1">Fixed Roadmap Order:</div>
          <div className="space-y-1 text-slate-400">
            <div className="flex items-center space-x-2 text-emerald-400">
              <span>✓</span>
              <span>Step 1: Setup & Landing (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-400">
              <span>✓</span>
              <span>Step 2: Authentication (Completed)</span>
            </div>
            <div className="flex items-center space-x-2 text-cyan-300 font-semibold">
              <span>●</span>
              <span>Step 3: Dashboard (Active)</span>
            </div>
            <div className={`flex items-center space-x-2 ${targetStep.includes('Step 4') ? 'text-indigo-300 font-semibold' : 'text-slate-500'}`}>
              <span>○</span>
              <span>Step 4: Roadmap</span>
            </div>
            <div className={`flex items-center space-x-2 ${targetStep.includes('Step 5') || targetStep.includes('Step 6') || targetStep.includes('Step 7') ? 'text-indigo-300 font-semibold' : 'text-slate-500'}`}>
              <span>○</span>
              <span>Step 5+: Course Modules, Coding & Projects</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-medium rounded-xl transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center space-x-2"
        >
          <span>Got it • Dismiss</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
