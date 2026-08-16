import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ListChecks } from 'lucide-react';
import type { Lesson } from '../../types/lesson';

interface LessonSidebarProps {
  lesson: Lesson;
  isMobile?: boolean;
}

export const LessonSidebar: React.FC<LessonSidebarProps> = ({ lesson, isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(false);

  const content = (
    <div className="space-y-2">
      {lesson.sections.map((section, index) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="block rounded-xl border border-transparent px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-900 hover:border-slate-800 hover:text-primaryHover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="text-[10px] font-mono text-slate-500 mr-2">
            {String(index + 1).padStart(2, '0')}
          </span>
          {section.title}
        </a>
      ))}
    </div>
  );

  if (isMobile) {
    return (
      <div className="rounded-xl bg-slate-900/88 border border-slate-800 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur">
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="w-full flex items-center justify-between text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-xl"
          aria-expanded={isOpen}
        >
          <span className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/30 text-primary flex items-center justify-center">
              <ListChecks className="w-4 h-4" />
            </span>
            <span>
              <span className="block text-[11px] uppercase tracking-wider font-mono font-bold text-primary">
                Lesson Navigation
              </span>
              <span className="block text-sm font-bold text-slate-100">Lesson 1 of 5</span>
            </span>
          </span>
          {isOpen ? (
            <ChevronDown className="w-5 h-5 text-primary" />
          ) : (
            <ChevronRight className="w-5 h-5 text-slate-400" />
          )}
        </button>
        {isOpen && <div className="mt-4 pt-4 border-t border-slate-800">{content}</div>}
      </div>
    );
  }

  return (
    <aside className="sticky top-28 rounded-xl bg-slate-900/88 border border-slate-800 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur">
      <div className="pb-4 border-b border-slate-800 mb-4">
        <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-primary">
          Lesson Navigation
        </p>
        <h2 className="text-sm font-bold text-slate-100 mt-1">Lesson 1 of 5</h2>
        <p className="text-xs text-slate-500 mt-1">{lesson.moduleTitle}</p>
      </div>
      {content}
    </aside>
  );
};
