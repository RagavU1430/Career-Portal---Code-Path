import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ChevronRight, LayoutDashboard, Sparkles, Target, Lock, CheckCircle2 } from 'lucide-react';

interface RoadmapHeaderProps {
  totalStages: number;
  availableStages: number;
  lockedStages: number;
}

export const RoadmapHeader: React.FC<RoadmapHeaderProps> = ({
  totalStages,
  availableStages,
  lockedStages,
}) => {
  return (
    <div className="space-y-6">
      {/* Breadcrumb navigation */}
      <div className="flex items-center justify-between">
        <nav className="flex items-center space-x-2 text-xs sm:text-sm font-mono text-slate-400">
          <Link
            to="/app"
            className="hover:text-primaryHover transition-colors flex items-center gap-1.5 text-slate-300"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-primary font-semibold flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Roadmap</span>
          </span>
        </nav>

        <Link
          to="/app"
          className="hidden sm:inline-flex items-center space-x-1.5 text-xs font-mono text-slate-400 hover:text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 px-3 py-1.5 rounded-lg transition-all"
        >
          <LayoutDashboard className="w-3 h-3 text-primary" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      {/* Hero Banner & Summary Card */}
      <div className="relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800/80 p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur">
        {/* Glow accents */}
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Title & Subtitle */}
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-slate-800 text-primary text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Step 4 • Interactive Progression System</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-100 tracking-tight leading-tight">
              Your Learning{' '}
              <span className="text-primary">
                Roadmap
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              A structured path from programming fundamentals to job-ready developer. Follow the sequential stages to master algorithms, system architecture, data science, and cloud deployment.
            </p>
          </div>

          {/* Journey Progress Summary Box */}
          <div className="w-full lg:w-80 p-5 rounded-xl bg-slate-950/80 border border-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.25)] space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-primary" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                  Your Journey
                </span>
              </div>
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                0 / {totalStages} Stages Started
              </span>
            </div>

            {/* Progress Bar (Honest 0% initial state) */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Roadmap Progress</span>
                <span className="text-slate-200 font-bold">0%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: '0%' }}
                />
              </div>
            </div>

            {/* Stage Status Counts */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400">Available</span>
                  <span className="text-xs font-bold text-slate-100">{availableStages} Stage</span>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-2">
                <Lock className="w-3 h-3 text-slate-500" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400">Locked</span>
                  <span className="text-xs font-bold text-slate-300">{lockedStages} Stages</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
