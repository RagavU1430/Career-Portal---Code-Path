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
    <div className="relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
      {/* Background glow orb */}

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left Welcome Copy */}
        <div className="space-y-3 max-w-2xl">
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/80 border border-slate-800 text-primary text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="font-semibold text-slate-200">Developer Journey</span>
            <span className="text-slate-600">•</span>
            <span className="text-success">Step 3 Active</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            {greeting}
          </h1>

          <div className="text-lg sm:text-xl font-semibold text-primary">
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
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-primary hover:bg-primaryHover text-surface font-bold text-sm sm:text-base shadow-[0_4px_20px_rgba(0,0,0,0.25)]  transition-all flex items-center justify-center space-x-3 group hover:-translate-y-0.5"
          >
            <Terminal className="w-5 h-5 text-slate-100/90" />
            <span>Continue Learning</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};
