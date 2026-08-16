import React from 'react';
import { BookOpen, Clock, Layers, Signal } from 'lucide-react';
import type { Lesson } from '../../types/lesson';

interface LessonHeaderProps {
  lesson: Lesson;
}

export const LessonHeader: React.FC<LessonHeaderProps> = ({ lesson }) => {
  const formattedOrder = String(lesson.order).padStart(2, '0');

  return (
    <header className="relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800/80 p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur">
      <div className="space-y-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-primary/10 text-primary border border-primary/30">
            LESSON {formattedOrder}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/10 border border-success/30 text-success text-xs font-mono font-semibold">
            <Signal className="w-3.5 h-3.5" />
            {lesson.level}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 border border-slate-800 text-slate-300 text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-primary" />
            {lesson.estimatedTime}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 border border-slate-800 text-slate-300 text-xs font-mono">
            <Layers className="w-3.5 h-3.5 text-primary" />
            {lesson.moduleTitle}
          </span>
        </div>

        <div className="max-w-4xl space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            {lesson.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {lesson.description}
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-100 mb-3">
            <BookOpen className="w-4 h-4 text-primary" />
            By the end of this lesson, you will be able to:
          </h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {lesson.objectives.map((objective) => (
              <li key={objective} className="flex gap-2 text-sm text-slate-300 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};
