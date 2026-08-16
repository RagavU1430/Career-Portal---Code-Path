import React from 'react';
import { BookOpen, Code2, FolderGit2, Map, LayoutGrid, ArrowRight } from 'lucide-react';
import type { QuickAccessItem } from '../../types/dashboard';

interface QuickAccessProps {
  onQuickAccessClick: (item: QuickAccessItem) => void;
}

export const QuickAccess: React.FC<QuickAccessProps> = ({ onQuickAccessClick }) => {
  const quickAccessList: QuickAccessItem[] = [
    {
      id: 'learn',
      title: 'Learn',
      description: 'Explore structured learning paths from fundamentals to advanced systems.',
      targetStep: 'Step 5: Course Modules',
      stepDescription: 'Interactive structured course modules and video lessons are unlocking in Step 5.',
      icon: BookOpen,
      badge: 'Step 5',
      accentClass: 'bg-primary',
    },
    {
      id: 'practice',
      title: 'Practice',
      description: 'Browse curated coding problems and track self-guided practice status.',
      targetStep: 'Step 8: Coding Problems',
      stepDescription: 'The practice library is available now. In-browser editing and execution are scheduled for later steps.',
      icon: Code2,
      badge: 'Step 8',
      accentClass: 'bg-secondary',
    },
    {
      id: 'projects',
      title: 'Projects',
      description: 'Build portfolio-ready real-world applications and intelligent AI software.',
      targetStep: 'Step 7+: Real Projects',
      stepDescription: 'Portfolio project milestones and guided development tracks belong to Step 7+.',
      icon: FolderGit2,
      badge: 'Step 7+',
      accentClass: 'bg-success',
    },
    {
      id: 'roadmap',
      title: 'Roadmap',
      description: 'See what to learn next with visual progression and prerequisite mastery trees.',
      targetStep: 'Step 4: Interactive Roadmap',
      stepDescription: 'The interactive visual skill tree and roadmap explorer will be implemented in Step 4.',
      icon: Map,
      badge: 'Step 4',
      accentClass: 'bg-warning',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
          <LayoutGrid className="w-4 h-4" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight">
          Quick Access
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickAccessList.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => onQuickAccessClick(item)}
              className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all duration-200 cursor-pointer group shadow-[0_4px_20px_rgba(0,0,0,0.25)] flex flex-col justify-between space-y-4 hover:-translate-y-0.5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-primary p-[1px]`}>
                    <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center text-slate-100">
                      <Icon className="w-5 h-5 text-primary  transition-transform" />
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-primaryHover transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-primaryHover pt-2 border-t border-slate-800/80">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
