import React from 'react';
import { Sparkles, Lock, Circle, CheckCircle2, Info } from 'lucide-react';

export const RoadmapLegend: React.FC = () => {
  const legendItems = [
    {
      label: 'Available',
      description: 'Ready to start learning now',
      color: 'bg-success',
      textColor: 'text-success',
      icon: (
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success"></span>
        </span>
      ),
    },
    {
      label: 'Locked',
      description: 'Requires prior stage completion',
      textColor: 'text-slate-400',
      icon: <Lock className="w-3.5 h-3.5 text-slate-400" />,
    },
    {
      label: 'Upcoming',
      description: 'Scheduled in sequential path',
      textColor: 'text-primary',
      icon: <Circle className="w-3 h-3 text-primary" />,
    },
    {
      label: 'Completed',
      description: 'Mastered stage (Step 7 Progress)',
      textColor: 'text-primary',
      icon: <CheckCircle2 className="w-3.5 h-3.5 text-primary" />,
    },
  ];

  return (
    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono">
      <div className="flex items-center space-x-2 text-slate-400 font-semibold">
        <Info className="w-4 h-4 text-primary" />
        <span>Roadmap Status Legend:</span>
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center space-x-2">
            <div className="flex items-center justify-center">{item.icon}</div>
            <span className={`font-semibold ${item.textColor}`}>{item.label}</span>
            <span className="text-slate-500 hidden lg:inline">({item.description})</span>
          </div>
        ))}
      </div>
    </div>
  );
};
