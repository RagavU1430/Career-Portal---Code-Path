import React from 'react';
import { Terminal, Box, Cpu, Database, Brain, Sparkles, Briefcase, ChevronRight, Check } from 'lucide-react';

interface LearningJourneyProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const LearningJourney: React.FC<LearningJourneyProps> = ({ onOpenNotice }) => {
  const steps = [
    {
      id: 1,
      title: 'Programming Basics',
      tag: 'Step 1-2',
      icon: Terminal,
      color: 'from-indigo-500 to-indigo-600',
      glow: 'shadow-indigo-500/20',
      topics: ['Variables & Types', 'Control Flow', 'Functions']
    },
    {
      id: 2,
      title: 'OOP',
      tag: 'Step 3',
      icon: Box,
      color: 'from-blue-500 to-blue-600',
      glow: 'shadow-blue-500/20',
      topics: ['Classes & Objects', 'Inheritance', 'Polymorphism']
    },
    {
      id: 3,
      title: 'DSA',
      tag: 'Step 4',
      icon: Cpu,
      color: 'from-cyan-500 to-cyan-600',
      glow: 'shadow-cyan-500/20',
      topics: ['Arrays & Trees', 'Sorting & Graph', 'Time Complexity']
    },
    {
      id: 4,
      title: 'SQL',
      tag: 'Step 5',
      icon: Database,
      color: 'from-teal-500 to-teal-600',
      glow: 'shadow-teal-500/20',
      topics: ['Relational Schemas', 'Joins & Indexes', 'Subqueries']
    },
    {
      id: 5,
      title: 'AI / ML',
      tag: 'Step 6',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      glow: 'shadow-purple-500/20',
      topics: ['Python Data Stack', 'ML Fundamentals', 'Neural Nets']
    },
    {
      id: 6,
      title: 'Projects',
      tag: 'Step 7',
      icon: Sparkles,
      color: 'from-amber-500 to-amber-600',
      glow: 'shadow-amber-500/20',
      topics: ['Full Stack Apps', 'API Integration', 'CI/CD Deploy']
    },
    {
      id: 7,
      title: 'Job Ready',
      tag: 'Career',
      icon: Briefcase,
      color: 'from-emerald-500 to-emerald-600',
      glow: 'shadow-emerald-500/20',
      topics: ['System Design', 'Mock Interviews', 'Portfolio Review']
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-950/60 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
            <span>ROADMAP PREVIEW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Your learning journey
          </h2>
          <p className="text-slate-400 text-base">
            Follow a structured path instead of wondering what to learn next.
          </p>
        </div>

        {/* Visual Roadmap Pipeline - Horizontal scrollable on small screens, grid/flex on desktop */}
        <div className="relative">
          
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 -translate-y-1/2 z-0 opacity-40" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 relative z-10">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <div
                  key={step.id}
                  onClick={() => onOpenNotice(step.title, 'Step 4: Interactive Roadmap', `The complete ${step.title} learning node with interactive sub-lessons will be unlocked in Step 4.`)}
                  className="group bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between hover:border-cyan-500/50 transition-all cursor-pointer card-hover"
                >
                  <div>
                    {/* Node Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold shadow-lg ${step.glow}`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                        {step.tag}
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-sm font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {step.title}
                    </h3>

                    {/* Topics List */}
                    <ul className="space-y-1 text-[11px] text-slate-400 font-mono mb-4">
                      {step.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-center space-x-1.5">
                          <Check className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                          <span className="truncate">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Flow Arrow Indicator */}
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-500 group-hover:text-cyan-400">
                    <span>Node 0{step.id}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
