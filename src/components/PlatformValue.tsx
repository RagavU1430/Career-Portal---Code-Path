import React from 'react';
import { BookOpen, Code, FolderGit2, Rocket, ArrowRight } from 'lucide-react';

interface PlatformValueProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const PlatformValue: React.FC<PlatformValueProps> = ({ onOpenNotice }) => {
  const cards = [
    {
      id: 'learn',
      title: 'Learn',
      description: 'Structured learning paths from programming fundamentals to advanced software architecture.',
      icon: BookOpen,
      color: 'from-indigo-500/20 to-indigo-600/5',
      borderColor: 'group-hover:border-indigo-500/50',
      iconColor: 'text-indigo-400',
      badge: 'Step 5',
      stepInfo: 'Step 5: Courses & Modules'
    },
    {
      id: 'practice',
      title: 'Practice',
      description: 'Interactive coding problems, algorithm drills, and instant automated test runner verification.',
      icon: Code,
      color: 'from-cyan-500/20 to-cyan-600/5',
      borderColor: 'group-hover:border-cyan-500/50',
      iconColor: 'text-cyan-400',
      badge: 'Step 6',
      stepInfo: 'Step 6+: Interactive Coding Environment'
    },
    {
      id: 'build',
      title: 'Build',
      description: 'Real-world production projects that help turn theoretical knowledge into tangible portfolio experience.',
      icon: FolderGit2,
      color: 'from-emerald-500/20 to-emerald-600/5',
      borderColor: 'group-hover:border-emerald-500/50',
      iconColor: 'text-emerald-400',
      badge: 'Projects',
      stepInfo: 'Step 7+: Guided Capstone Projects'
    },
    {
      id: 'prepare',
      title: 'Prepare',
      description: 'System design, DSA, SQL query optimization, and technical interview mock preparation.',
      icon: Rocket,
      color: 'from-purple-500/20 to-purple-600/5',
      borderColor: 'group-hover:border-purple-500/50',
      iconColor: 'text-purple-400',
      badge: 'Career',
      stepInfo: 'Career & Interview Prep Module'
    }
  ];

  return (
    <section className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <h2 className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-semibold">
            CORE PLATFORM CAPABILITIES
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Everything you need to become a better developer.
          </p>
          <p className="text-slate-400 text-base">
            From your very first line of code to building production software and cracking technical interviews.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => onOpenNotice(card.title, card.stepInfo, card.description)}
                className={`group relative bg-slate-900/70 border border-slate-800 rounded-2xl p-6 cursor-pointer card-hover backdrop-blur-sm flex flex-col justify-between overflow-hidden`}
              >
                {/* Background ambient gradient */}
                <div className={`absolute inset-0 bg-gradient-to-b ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div>
                  {/* Card Header: Icon + Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center ${card.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-400">
                      {card.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                {/* Card Footer Link indicator */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors">
                  <span>Explore {card.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
