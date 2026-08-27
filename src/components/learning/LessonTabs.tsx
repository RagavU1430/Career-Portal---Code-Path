import React from 'react';
import { BookOpen, ClipboardList, Code2, FileText, PlaySquare } from 'lucide-react';

// Phase 3: Added 'workspace' tab for the in-browser Monaco code editor
export type LessonTabId = 'learn' | 'video' | 'notes' | 'practice' | 'workspace';

interface LessonTabsProps {
  activeTab: LessonTabId;
  onChange: (tab: LessonTabId) => void;
}

const tabs: Array<{ id: LessonTabId; label: string; icon: typeof BookOpen }> = [
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'video', label: 'Video', icon: PlaySquare },
  { id: 'notes', label: 'Notes', icon: FileText },
  { id: 'practice', label: 'Practice', icon: ClipboardList },
  { id: 'workspace', label: 'Workspace', icon: Code2 },
];

export const LessonTabs: React.FC<LessonTabsProps> = ({ activeTab, onChange }) => {
  return (
    <div
      className="flex gap-1 overflow-x-auto border-b border-slate-800"
      role="tablist"
      aria-label="Lesson sections"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = tab.id === activeTab;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`flex min-w-fit items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
              isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className="h-4 w-4" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
