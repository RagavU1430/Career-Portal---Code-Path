import React from 'react';
import { BookOpen, Clapperboard, Target } from 'lucide-react';
import type { StudyModeOption } from '../../types/lesson';

interface StudyModeProps {
  value: StudyModeOption;
  onChange: (value: StudyModeOption) => void;
}

const modes: Array<{
  value: StudyModeOption;
  label: string;
  description: string;
  icon: typeof Target;
}> = [
  {
    value: 'video',
    label: '🎥 Watch Video',
    description: 'Focus on the video and keep notes compact.',
    icon: Clapperboard,
  },
  {
    value: 'notes',
    label: '📖 Read Notes',
    description: 'Focus on written explanations and examples.',
    icon: BookOpen,
  },
  {
    value: 'both',
    label: '🎯 Do Both',
    description: 'Use the video and notes together.',
    icon: Target,
  },
];

export const StudyMode: React.FC<StudyModeProps> = ({ value, onChange }) => {
  return (
    <section className="rounded-xl bg-slate-900/88 border border-slate-800/90 p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-primary">
            Learning Preference
          </p>
          <h2 className="text-xl font-black text-slate-100 tracking-tight">
            How do you want to learn?
          </h2>
        </div>
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          role="group"
          aria-label="Choose study mode"
        >
          {modes.map((mode) => {
            const Icon = mode.icon;
            const isActive = value === mode.value;

            return (
              <button
                key={mode.value}
                type="button"
                onClick={() => onChange(mode.value)}
                aria-pressed={isActive}
                className={`min-h-20 text-left rounded-xl border p-3 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary/10 border-primary text-surface shadow-[0_4px_20px_rgba(0,0,0,0.25)]'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-bold">
                  <Icon className="w-4 h-4 text-primary" />
                  {mode.label}
                </span>
                <span className="mt-1 block text-xs text-slate-400 leading-relaxed">
                  {mode.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
