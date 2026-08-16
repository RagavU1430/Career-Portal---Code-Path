import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, Box, Cpu, Database, Brain, Sparkles, Briefcase, ChevronRight, Check } from 'lucide-react';

interface LearningJourneyProps {
  onOpenNotice?: (title: string, targetStep: string, description: string) => void;
}

export const LearningJourney: React.FC<LearningJourneyProps> = () => {
  const navigate = useNavigate();

  const steps = [
    {
      id: 1,
      title: 'Programming Basics',
      tag: 'Available',
      icon: Terminal,
      path: '/courses/programming-fundamentals',
      topics: ['Variables & Types', 'Control Flow', 'Functions'],
    },
    {
      id: 2,
      title: 'OOP',
      tag: 'Roadmap',
      icon: Box,
      path: '/roadmap',
      topics: ['Classes & Objects', 'Inheritance', 'Polymorphism'],
    },
    {
      id: 3,
      title: 'DSA',
      tag: 'Roadmap',
      icon: Cpu,
      path: '/roadmap',
      topics: ['Arrays & Trees', 'Sorting & Graph', 'Time Complexity'],
    },
    {
      id: 4,
      title: 'SQL',
      tag: 'Roadmap',
      icon: Database,
      path: '/roadmap',
      topics: ['Relational Schemas', 'Joins & Indexes', 'Subqueries'],
    },
    {
      id: 5,
      title: 'AI / ML',
      tag: 'Roadmap',
      icon: Brain,
      path: '/roadmap',
      topics: ['Python Data Stack', 'ML Fundamentals', 'Neural Nets'],
    },
    {
      id: 6,
      title: 'Projects',
      tag: 'Roadmap',
      icon: Sparkles,
      path: '/roadmap',
      topics: ['Full Stack Apps', 'API Integration', 'CI/CD Deploy'],
    },
    {
      id: 7,
      title: 'Job Ready',
      tag: 'Career',
      icon: Briefcase,
      path: '/roadmap',
      topics: ['System Design', 'Mock Interviews', 'Portfolio Review'],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-950/60 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono">
            <span>ROADMAP PIPELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Your learning journey
          </h2>
          <p className="text-slate-400 text-base">
            Follow a structured path from fundamentals to career readiness.
          </p>
        </div>

        {/* Visual Roadmap Pipeline */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 relative z-10">
            {steps.map((step) => {
              const IconComp = step.icon;
              return (
                <button
                  type="button"
                  key={step.id}
                  onClick={() => {
                    navigate(step.path);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-primary/50 transition-all text-left cursor-pointer card-hover"
                >
                  <div>
                    {/* Node Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-surface font-bold shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                        {step.tag}
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-sm font-bold text-slate-100 mb-2 group-hover:text-primaryHover transition-colors">
                      {step.title}
                    </h3>

                    {/* Topics List */}
                    <ul className="space-y-1 text-[11px] text-slate-400 font-mono mb-4">
                      {step.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-center space-x-1.5">
                          <Check className="w-3 h-3 text-success flex-shrink-0" />
                          <span className="truncate">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Flow Arrow Indicator */}
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-500 group-hover:text-primaryHover">
                    <span>Node 0{step.id}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
