import React from 'react';
import { Layers, Database, Sparkles, Layout, ExternalLink, ArrowRight } from 'lucide-react';

interface ProjectsPreviewProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const ProjectsPreview: React.FC<ProjectsPreviewProps> = ({ onOpenNotice }) => {
  const projects = [
    {
      id: 'beginner',
      title: 'Beginner Projects',
      description: 'Build interactive CLI tools, algorithmic game solvers, and personal utility applications.',
      icon: Layers,
      color: 'from-blue-500/20 to-indigo-500/5',
      badge: 'Level 1',
      tags: ['Python', 'JavaScript', 'CLI Apps'],
      gradientText: 'from-indigo-400 to-cyan-400'
    },
    {
      id: 'datascience',
      title: 'Data Science Projects',
      description: 'Analyze real datasets, build automated visualizations, and extract insights with Pandas & SQL.',
      icon: Database,
      color: 'from-cyan-500/20 to-teal-500/5',
      badge: 'Level 2',
      tags: ['Pandas', 'SQL', 'NumPy', 'Plotly'],
      gradientText: 'from-cyan-400 to-emerald-400'
    },
    {
      id: 'aiml',
      title: 'AI/ML Projects',
      description: 'Train machine learning models, build intelligent classification pipelines, and leverage LLM APIs.',
      icon: Sparkles,
      color: 'from-purple-500/20 to-indigo-500/5',
      badge: 'Level 3',
      tags: ['PyTorch', 'Scikit-Learn', 'OpenAI'],
      gradientText: 'from-purple-400 to-indigo-400'
    },
    {
      id: 'fullstack',
      title: 'Full Stack Projects',
      description: 'Deploy production SaaS platforms with authentication, relational databases, APIs, and modern UIs.',
      icon: Layout,
      color: 'from-emerald-500/20 to-cyan-500/5',
      badge: 'Level 4',
      tags: ['React', 'Node.js', 'Supabase', 'Tailwind'],
      gradientText: 'from-emerald-400 to-cyan-400'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <h2 className="text-xs font-mono tracking-widest text-emerald-400 uppercase font-semibold">
            PORTFOLIO BUILDER
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Build real projects. Get real experience.
          </p>
          <p className="text-slate-400 text-base">
            Graduate from synthetic code snippets to building complete software applications that showcase your expertise.
          </p>
        </div>

        {/* 4 Project Category Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((proj) => {
            const IconComponent = proj.icon;
            return (
              <div
                key={proj.id}
                onClick={() => onOpenNotice(proj.title, 'Step 7+: Guided Projects', `Guided ${proj.title} with step-by-step repository milestones will launch in Step 7.`)}
                className="group relative bg-slate-900/80 border border-slate-800 rounded-2xl p-6 cursor-pointer card-hover flex flex-col justify-between"
              >
                <div>
                  {/* Category Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-300 group-hover:text-cyan-400 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                      {proj.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {proj.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {proj.description}
                  </p>
                </div>

                {/* Tech tags + CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4 font-mono text-[10px]">
                    {proj.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-950/80 text-slate-300 border border-slate-800">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors">
                    <span>View Projects</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
