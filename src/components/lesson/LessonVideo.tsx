import React, { useMemo, useState } from 'react';
import { ExternalLink, PlayCircle, CheckCircle2, Clock, Play } from 'lucide-react';
import type { LessonVideo as LessonVideoData } from '../../types/lesson';

interface LessonVideoProps {
  video: LessonVideoData;
  watchedSeconds?: number;
}

const buildEmbedUrl = (videoId: string, startSeconds?: number): string => {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
  });

  if (startSeconds) {
    params.set('start', String(startSeconds));
  }

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
};

export const LessonVideo: React.FC<LessonVideoProps> = ({ video, watchedSeconds = 0 }) => {
  const [startAtRecommended, setStartAtRecommended] = useState(false);

  const isRequirementMet = watchedSeconds >= 60;
  const progressPercent = Math.min(100, Math.round((watchedSeconds / 60) * 100));

  const embedUrl = useMemo(
    () =>
      buildEmbedUrl(
        video.videoId,
        startAtRecommended ? video.recommendedSeconds : undefined
      ),
    [startAtRecommended, video.recommendedSeconds, video.videoId]
  );

  return (
    <div className="space-y-5">
      {/* 1-Minute Watch Requirement Progress Tracker */}
      <div
        className={`rounded-xl border p-4 transition-all ${
          isRequirementMet
            ? 'border-success/40 bg-success/10'
            : 'border-primary/40 bg-slate-950/80'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                isRequirementMet
                  ? 'border-success/40 bg-success/20 text-success'
                  : 'border-primary/40 bg-primary/20 text-primary'
              }`}
            >
              {isRequirementMet ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <Clock className="h-5 w-5 animate-pulse" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
                  Video Requirement: 1 Minute
                </span>
                {isRequirementMet ? (
                  <span className="rounded bg-success/20 px-2 py-0.5 text-[10px] font-mono font-bold text-success">
                    ✓ Requirement Met
                  </span>
                ) : (
                  <span className="rounded bg-primary/20 px-2 py-0.5 text-[10px] font-mono font-semibold text-primary">
                    {60 - watchedSeconds}s remaining
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isRequirementMet
                  ? 'You have completed the 1-minute video requirement for this lesson.'
                  : 'Keep this video tab open for at least 1 minute (60s) to satisfy the lesson requirement.'}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <div className="font-mono text-sm font-bold text-slate-200">
              <span className={isRequirementMet ? 'text-success' : 'text-primary'}>
                {Math.min(watchedSeconds, 60)}s
              </span>{' '}
              / 60s
            </div>
            <span className="text-[11px] font-mono text-slate-500">{progressPercent}% complete</span>
          </div>
        </div>

        {/* Live Progress Bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800">
          <div
            className={`h-full transition-all duration-1000 rounded-full ${
              isRequirementMet ? 'bg-success' : 'bg-primary'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <iframe
          className="h-full w-full"
          src={embedUrl}
          title={`${video.channel}: ${video.title}`}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(260px,320px)] gap-4">
        <div className="rounded-xl bg-slate-950/70 border border-primary/20 p-4 space-y-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-primary">
              Recommended starting point
            </p>
            <h3 className="text-base font-bold text-slate-100">
              What is Programming?{' '}
              <span className="text-primary font-mono">{video.recommendedTimestamp}</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setStartAtRecommended(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary/10 hover:bg-primaryHover/20 border border-primary/30 px-4 py-2 text-sm font-bold text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <PlayCircle className="w-4 h-4" />
            Jump to What is Programming
          </button>
          <p className="text-xs text-slate-400 leading-relaxed">
            If your browser keeps the current playback position, use the timestamp shown above
            and manually seek to it in the player.
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
          <h3 className="text-sm font-bold text-slate-100 mb-3">More useful chapters</h3>
          <ul className="space-y-2">
            {video.chapters.map((chapter) => (
              <li
                key={`${chapter.timestamp}-${chapter.label}`}
                className="flex items-start gap-3 text-xs text-slate-300"
              >
                <span className="font-mono text-primary shrink-0">{chapter.timestamp}</span>
                <span>{chapter.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href={`https://www.youtube.com/watch?v=${video.videoId}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm text-primary hover:text-primaryHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg"
      >
        Open the original video on YouTube
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
};
