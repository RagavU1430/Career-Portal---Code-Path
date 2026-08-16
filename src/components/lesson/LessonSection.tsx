import React from 'react';

interface LessonSectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  muted?: boolean;
}

export const LessonSection: React.FC<LessonSectionProps> = ({
  id,
  eyebrow,
  title,
  description,
  children,
  muted = false,
}) => {
  return (
    <section
      id={id}
      className={`scroll-mt-28 rounded-xl border p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur ${
        muted
          ? 'bg-slate-950/55 border-slate-800/80'
          : 'bg-slate-900/88 border-slate-800/90'
      }`}
    >
      <div className="space-y-2 mb-5">
        {eyebrow && (
          <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-primary">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl sm:text-2xl font-black text-slate-100 tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
};
