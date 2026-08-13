import React from 'react';
import { ArrowRight, Sparkles, Terminal, Code2 } from 'lucide-react';

interface WelcomeCardProps {
  displayName: string;
  onContinueLearning: () => void;
}

export const WelcomeCard: React.FC<WelcomeCardProps> = ({
  displayName,
  onContinueLearning,
}) => {
  const firstName = displayName ? displayName.split(' ')[0] : '';
  const greeting = firstName ? `Welcome back, ${firstName} 👋` : 'Welcome back 👋';

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-xl border-glow">
      {/* Background glow orb */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/15 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left Welcome Copy */}
        <div className="space-y-3 max-w-2xl">
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold text-slate-200">Developer Journey</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400">Step 3 Active</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {greeting}
          </h1>

          <div className="text-lg sm:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300">
            Keep learning. Keep building.
          </div>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
            Continue your journey toward becoming a job-ready developer. Track your roadmap, practice coding challenges, and build real-world systems.
          </p>
        </div>

        {/* Right CTA Area */}
        <div className="flex-shrink-0">
          <button
            onClick={onContinueLearning}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center space-x-3 group hover:scale-[1.02]"
          >
            <Terminal className="w-5 h-5 text-white/90" />
            <span>Continue Learning</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};
