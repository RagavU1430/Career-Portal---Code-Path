import React from 'react';
import { History, Activity, Sparkles, PlusCircle } from 'lucide-react';

interface RecentActivityProps {
  onExploreLessons?: () => void;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ onExploreLessons }) => {
  return (
    <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-success/10 border border-success/30 flex items-center justify-center text-success">
            <History className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight">
            Recent Activity
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-500">Live Log</span>
      </div>

      {/* Empty State Card */}
      <div className="p-8 rounded-xl bg-slate-950/70 border border-slate-800/80 text-center flex flex-col items-center justify-center space-y-3.5">
        <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
          <Activity className="w-6 h-6 text-slate-400" />
        </div>

        <div className="space-y-1 max-w-xs">
          <h3 className="text-sm font-bold text-slate-100">
            Your activity will appear here
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Complete your first lesson or coding challenge to start building your live activity history.
          </p>
        </div>

        <div className="pt-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-primary">
            <Sparkles className="w-3 h-3 text-primary" />
            <span>Ready for your first session</span>
          </div>
        </div>
      </div>
    </div>
  );
};
