import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';

interface LearningUnavailableProps {
  eyebrow?: string;
  title: string;
  description: string;
  backTo?: string;
  backLabel?: string;
}

export const LearningUnavailable: React.FC<LearningUnavailableProps> = ({
  eyebrow = 'Unavailable',
  title,
  description,
  backTo = '/app',
  backLabel = 'Back to dashboard',
}) => {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <section className="mx-auto max-w-xl rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-warning/30 bg-warning/10 text-warning">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {eyebrow}
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-100">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {description}
            </p>
          </div>
        </div>

        <Link
          to={backTo}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>
      </section>
    </main>
  );
};
