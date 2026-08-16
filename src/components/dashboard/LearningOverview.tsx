import React from 'react';
import { Layers, Terminal, Binary, Database, BarChart3, Sparkles, ChevronRight } from 'lucide-react';
import type { LearningTrack } from '../../types/dashboard';

interface LearningOverviewProps {
  tracks: LearningTrack[];
  onSelectTrack: (track: LearningTrack) => void;
}

export const LearningOverview: React.FC<LearningOverviewProps> = ({
  tracks,
  onSelectTrack,
}) => {
  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal':
        return Terminal;
      case 'Layers':
        return Layers;
      case 'Binary':
        return Binary;
      case 'Database':
        return Database;
      case 'BarChart3':
        return BarChart3;
      case 'Sparkles':
      default:
        return Sparkles;
    }
  };

  return (
    <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-slate-800 flex items-center justify-center text-primary">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight">
            Learning Tracks Overview
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-500">
          6 Core Paths
        </span>
      </div>

      {/* Tracks List */}
      <div className="space-y-3">
        {tracks.map((track) => {
          const Icon = getTrackIcon(track.iconName);
          return (
            <div
              key={track.id}
              onClick={() => onSelectTrack(track)}
              className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-primary/40 hover:bg-slate-950 transition-all cursor-pointer group space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-xl bg-primary p-[1px]`}>
                    <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center text-slate-200">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-200 group-hover:text-primaryHover transition-colors">
                      {track.title}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500">
                      {track.category} • {track.totalLessons} Lessons
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono font-semibold text-slate-400">
                    {track.progress}%
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-primaryHover group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              {/* Individual Progress bar */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-primary rounded-full transition-all duration-500`}
                  style={{ width: `${track.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
