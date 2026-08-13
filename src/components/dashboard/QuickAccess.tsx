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
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      id: 'practice',
      title: 'Practice',
      description: 'Solve curated coding problems and algorithmic challenges in-browser.',
      targetStep: 'Step 6+: Coding System',
      stepDescription: 'The in-browser code editor, Judge0 test runner, and DSA problem sets will be built in Step 6+.',
      icon: Code2,
      badge: 'Step 6+',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      id: 'projects',
      title: 'Projects',
      description: 'Build portfolio-ready real-world applications and intelligent AI software.',
      targetStep: 'Step 7+: Real Projects',
      stepDescription: 'Portfolio project milestones and guided development tracks belong to Step 7+.',
      icon: FolderGit2,
      badge: 'Step 7+',
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      id: 'roadmap',
      title: 'Roadmap',
      description: 'See what to learn next with visual progression and prerequisite mastery trees.',
      targetStep: 'Step 4: Interactive Roadmap',
      stepDescription: 'The interactive visual skill tree and roadmap explorer will be implemented in Step 4.',
      icon: Map,
      badge: 'Step 4',
      gradient: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
          <LayoutGrid className="w-4 h-4" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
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
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all duration-200 cursor-pointer group shadow-lg flex flex-col justify-between space-y-4 hover:scale-[1.02]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} p-[1px]`}>
                    <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center text-white">
                      <Icon className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-cyan-400 pt-2 border-t border-slate-800/80">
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
