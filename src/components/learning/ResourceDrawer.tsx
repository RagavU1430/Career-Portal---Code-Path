import React from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { LessonSource, LessonVideo, VideoLanguage } from '../../types/lesson';

interface ResourceDrawerProps {
  isOpen: boolean;
  sources: LessonSource[];
  video?: LessonVideo;
  videos?: Partial<Record<VideoLanguage, LessonVideo>>;
  onClose: () => void;
}

export const ResourceDrawer: React.FC<ResourceDrawerProps> = ({
  isOpen,
  sources,
  video,
  videos,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Lesson resources">
      <button
        type="button"
        className="absolute inset-0 bg-slate-100/50"
        onClick={onClose}
        aria-label="Close resources"
      />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto border-l border-slate-800 bg-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-800 bg-slate-950 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Resources</p>
            <h2 className="text-base font-bold text-slate-100">Further reading</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Close resources"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          {(videos?.english || videos?.tamil || video) &&
            ([
              ['English Video', videos?.english || video],
              ['Tamil Video', videos?.tamil],
            ] as const)
              .filter(([, item]) => Boolean(item))
              .map(([label, item]) => (
                <a
                  key={`${label}-${item?.videoId}`}
                  href={item?.youtubeUrl || `https://www.youtube.com/watch?v=${item?.videoId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-slate-800 bg-slate-900 p-4 hover:border-primary/40"
                >
                  <p className="text-xs font-semibold text-primary">{label}</p>
                  <h3 className="mt-1 text-sm font-bold text-slate-100">{item?.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item?.channel} - recommended start {item?.recommendedTimestamp || '00:00'}
                  </p>
                </a>
              ))}

          {sources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl border border-slate-800 bg-slate-900 p-4 hover:border-primary/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-primary">{source.name}</p>
                  <h3 className="mt-1 text-sm font-bold text-slate-100">{source.title}</h3>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{source.description}</p>
            </a>
          ))}
        </div>
      </aside>
    </div>
  );
};
