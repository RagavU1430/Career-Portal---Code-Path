import React from 'react';
import { ExternalLink, Film } from 'lucide-react';
import type { LessonVideo } from '../../types/lesson';

interface VideoSourceCardProps {
  video: LessonVideo;
}

export const VideoSourceCard: React.FC<VideoSourceCardProps> = ({ video }) => {
  return (
    <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-xl bg-error/10 border border-error/30 text-error flex items-center justify-center shrink-0">
          <Film className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-slate-400">
            Video Source
          </p>
          <h3 className="text-sm font-bold text-slate-100">{video.channel}</h3>
          <p className="text-sm text-slate-300">{video.title}</p>
          <p className="text-xs text-slate-500 mt-1">Free educational video</p>
        </div>
      </div>
      <a
        href={`https://www.youtube.com/watch?v=${video.videoId}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 px-4 py-2 text-sm font-bold text-slate-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Watch on YouTube
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
};
