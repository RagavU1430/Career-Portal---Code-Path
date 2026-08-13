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
    <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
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
              className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 hover:border-indigo-500/40 hover:bg-slate-950 transition-all cursor-pointer group space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${track.color} p-[1px]`}>
                    <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center text-slate-200">
                      <Icon className="w-4 h-4 text-cyan-400" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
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
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              {/* Individual Progress bar */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${track.color} rounded-full transition-all duration-500`}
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
