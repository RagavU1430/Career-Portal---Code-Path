import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ExternalLink, Pause, Play, PlayCircle, Sparkles, Globe } from 'lucide-react';
import type { LessonVideo as LessonVideoData, VideoLanguage } from '../../types/lesson';

interface LessonVideoProps {
  video?: LessonVideoData;
  videos?: {
    english?: LessonVideoData;
    tamil?: LessonVideoData;
  };
  watchedSeconds?: number;
  isPlaying?: boolean;
  onPlayStateChange?: (isPlaying: boolean) => void;
  selectedLanguage?: VideoLanguage;
  onSelectLanguage?: (lang: VideoLanguage) => void;
}

const parseTimestampToSeconds = (timestamp: string): number => {
  const parts = timestamp.split(':').map((p) => parseInt(p, 10));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  if (
    parts.length === 3 &&
    !Number.isNaN(parts[0]) &&
    !Number.isNaN(parts[1]) &&
    !Number.isNaN(parts[2])
  ) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 0;
};

const buildEmbedUrl = (videoId: string, startSeconds?: number): string => {
  const params = new URLSearchParams({
    enablejsapi: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });

  if (typeof window !== 'undefined') {
    params.set('origin', window.location.origin);
    params.set('widget_referrer', window.location.href);
  }

  if (startSeconds && startSeconds > 0) {
    params.set('start', String(startSeconds));
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
};

export const LessonVideo: React.FC<LessonVideoProps> = ({
  video,
  videos,
  watchedSeconds = 0,
  isPlaying = false,
  onPlayStateChange,
  selectedLanguage: controlledLanguage,
  onSelectLanguage,
}) => {
  const [internalLanguage, setInternalLanguage] = useState<VideoLanguage>('english');
  const [activeStartTime, setActiveStartTime] = useState<number | undefined>(undefined);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const activeLanguage = controlledLanguage || internalLanguage;

  const activeVideo = useMemo<LessonVideoData | undefined>(() => {
    if (videos?.[activeLanguage]) return videos[activeLanguage];
    if (video) return video;
    return videos?.english || videos?.tamil;
  }, [videos, activeLanguage, video]);

  const handleLanguageChange = (lang: VideoLanguage) => {
    if (onSelectLanguage) {
      onSelectLanguage(lang);
    } else {
      setInternalLanguage(lang);
    }
    setActiveStartTime(undefined);
    onPlayStateChange?.(false);
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.origin &&
        !event.origin.includes('youtube.com') &&
        !event.origin.includes('youtube-nocookie.com')
      ) {
        return;
      }

      try {
        let payload = event.data;
        if (typeof payload === 'string') {
          try {
            payload = JSON.parse(payload);
          } catch {
            return;
          }
        }

        if (!payload || typeof payload !== 'object') return;

        if (payload.event === 'onStateChange') {
          onPlayStateChange?.(payload.info === 1);
        }

        if (
          payload.event === 'infoDelivery' &&
          payload.info &&
          typeof payload.info.playerState === 'number'
        ) {
          onPlayStateChange?.(payload.info.playerState === 1);
        }
      } catch {
        // Ignore malformed iframe messages.
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onPlayStateChange]);

  const sendIframeCommand = (func: string, args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  };

  const handleSeekTo = (seconds: number) => {
    setActiveStartTime(seconds);
    sendIframeCommand('seekTo', [seconds, true]);
    sendIframeCommand('playVideo');
  };

  const embedUrl = useMemo(
    () => (activeVideo ? buildEmbedUrl(activeVideo.videoId, activeStartTime) : ''),
    [activeVideo, activeStartTime]
  );

  const isRequirementMet = watchedSeconds >= 60;
  const progressPercent = Math.min(100, Math.round((watchedSeconds / 60) * 100));

  if (!activeVideo) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
        <h3 className="text-base font-bold text-slate-100">Video unavailable</h3>
        <p className="mt-2 text-sm text-slate-400">
          A verified YouTube resource has not been attached to this lesson yet.
        </p>
      </div>
    );
  }

  const englishDuration = videos?.english?.durationLabel || video?.durationLabel || 'video';
  const tamilDuration = videos?.tamil?.durationLabel || 'video';

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center space-x-2">
          <Globe className="h-4 w-4 shrink-0 text-primary" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
            Lesson Video Language:
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => handleLanguageChange('english')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-bold transition-all ${
              activeLanguage === 'english'
                ? 'bg-primary text-surface shadow-sm'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <span>English</span>
            <span className="text-[10px] opacity-80">({englishDuration})</span>
          </button>

          <button
            type="button"
            onClick={() => handleLanguageChange('tamil')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-bold transition-all ${
              activeLanguage === 'tamil'
                ? 'bg-primary text-surface shadow-sm'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <span>Tamil</span>
            <span className="text-[10px] opacity-80">({tamilDuration})</span>
          </button>
        </div>
      </div>

      <div
        className={`rounded-xl border p-4 transition-all ${
          isRequirementMet
            ? 'border-success/40 bg-success/10'
            : isPlaying
              ? 'border-primary/60 bg-primary/5 ring-1 ring-primary/20'
              : 'border-slate-800 bg-slate-950/80'
        }`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                isRequirementMet
                  ? 'border-success/40 bg-success/20 text-success'
                  : isPlaying
                    ? 'border-primary/50 bg-primary/20 text-primary'
                    : 'border-slate-700 bg-slate-900 text-slate-400'
              }`}
            >
              {isRequirementMet ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : isPlaying ? (
                <Play className="h-5 w-5 fill-primary text-primary" />
              ) : (
                <Pause className="h-5 w-5 text-slate-400" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                  Video Requirement: 1 Minute
                </span>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    isRequirementMet
                      ? 'bg-success/20 text-success'
                      : isPlaying
                        ? 'bg-primary/20 text-primary'
                        : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {isRequirementMet
                    ? 'Requirement met'
                    : `${60 - watchedSeconds}s remaining - ${isPlaying ? 'Playing' : 'Paused'}`}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                {isRequirementMet
                  ? 'You have completed the video requirement for this lesson.'
                  : `Play the ${activeLanguage === 'tamil' ? 'Tamil' : 'English'} video to start the timer.`}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <div className="font-mono text-sm font-bold text-slate-200">
              <span className={isRequirementMet ? 'text-success' : isPlaying ? 'text-primary' : 'text-slate-300'}>
                {Math.min(watchedSeconds, 60)}s
              </span>{' '}
              / 60s
            </div>
            <span className="font-mono text-[11px] text-slate-500">{progressPercent}% complete</span>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              isRequirementMet ? 'bg-success' : isPlaying ? 'bg-primary' : 'bg-slate-600'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <iframe
          key={`${activeVideo.videoId}-${activeLanguage}`}
          ref={iframeRef}
          id="codepath-lesson-youtube-player"
          className="h-full w-full border-0"
          src={embedUrl}
          title={`${activeVideo.channel}: ${activeVideo.title}`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          onLoad={() => {
            iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), '*');
            iframeRef.current?.contentWindow?.postMessage(
              JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }),
              '*'
            );
          }}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(260px,340px)]">
        <div className="space-y-3 rounded-xl border border-primary/20 bg-slate-950/70 p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                {activeLanguage === 'tamil' ? 'Tamil Video Lesson' : 'English Video Lesson'}
              </span>
              <span className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
                {activeVideo.durationLabel}
              </span>
            </div>
            <h3 className="mt-1 text-base font-bold text-slate-100">{activeVideo.title}</h3>
            <p className="mt-1 text-xs text-slate-400">
              Channel: <span className="font-semibold text-slate-300">{activeVideo.channel}</span>
            </p>
          </div>

          {activeVideo.recommendationReason && (
            <p className="text-sm leading-relaxed text-slate-400">{activeVideo.recommendationReason}</p>
          )}

          <button
            type="button"
            onClick={() => handleSeekTo(activeVideo.recommendedSeconds || 0)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primaryHover/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <PlayCircle className="h-4 w-4" />
            Watch recommended section ({activeVideo.recommendedTimestamp || '00:00'})
          </button>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <h3 className="mb-3 flex items-center justify-between text-sm font-bold text-slate-100">
            <span>Video Chapters</span>
            <Sparkles className="h-3.5 w-3.5 text-primary" />
          </h3>
          <ul className="space-y-2">
            {activeVideo.chapters.map((chapter) => {
              const seconds = parseTimestampToSeconds(chapter.timestamp);
              return (
                <li key={`${chapter.timestamp}-${chapter.label}`} className="group flex items-start gap-3 text-xs text-slate-300">
                  <button
                    type="button"
                    onClick={() => handleSeekTo(seconds)}
                    className="shrink-0 cursor-pointer text-left font-mono font-bold text-primary hover:text-primaryHover hover:underline"
                    title={`Jump to ${chapter.timestamp}`}
                  >
                    {chapter.timestamp}
                  </button>
                  <span className="transition-colors group-hover:text-slate-100">{chapter.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 text-xs text-slate-400">
        <a
          href={activeVideo.youtubeUrl || `https://www.youtube.com/watch?v=${activeVideo.videoId}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg text-primary hover:text-primaryHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Open {activeLanguage === 'tamil' ? 'Tamil' : 'English'} video on YouTube
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <span className="font-mono text-[11px] text-slate-500">Available in English and Tamil</span>
      </div>
    </div>
  );
};
