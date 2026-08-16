import React from 'react';
import { ExternalLink, Library } from 'lucide-react';
import type { LessonSource } from '../../types/lesson';

interface SourceReferencesProps {
  sources: LessonSource[];
}

export const SourceReferences: React.FC<SourceReferencesProps> = ({ sources }) => {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {sources.map((source) => (
        <article
          key={`${source.name}-${source.title}`}
          className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-4"
        >
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-slate-800 text-primary flex items-center justify-center shrink-0">
              <Library className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono font-bold text-primary">{source.name}</p>
              <h3 className="text-sm font-bold text-slate-100 mt-0.5">{source.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mt-2">
                {source.description}
              </p>
            </div>
          </div>
          <a
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 px-4 py-2 text-sm font-bold text-slate-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Open source
            <ExternalLink className="w-4 h-4" />
          </a>
        </article>
      ))}
    </div>
  );
};
