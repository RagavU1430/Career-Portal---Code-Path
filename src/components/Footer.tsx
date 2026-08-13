import React from 'react';
import { Code2, Github, Terminal, Heart } from 'lucide-react';

interface FooterProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenNotice }) => {
  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'Learn', step: 'Step 5: Courses' },
        { name: 'Practice', step: 'Step 6: Coding Sandbox' },
        { name: 'Projects', step: 'Step 7: Real Projects' },
        { name: 'Roadmap', step: 'Step 4: Interactive Roadmap' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'DSA', step: 'Algorithms & Data Structures' },
        { name: 'SQL', step: 'Database Query Optimization' },
        { name: 'AI/ML', step: 'Machine Learning Curriculum' },
        { name: 'Programming', step: 'Computer Science Fundamentals' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', step: 'Platform Overview' },
        { name: 'Contact', step: 'Support & Inquiries' },
        { name: 'GitHub', step: 'Open Source Community Repository' },
      ],
    },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-[1px]">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="text-xl font-extrabold text-white font-mono tracking-tight">
                CODE<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">PATH</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The modern interactive learning and coding platform for developers. Master fundamentals, solve real problems, build production projects, and get job ready.
            </p>

            <div className="flex items-center space-x-3 text-xs font-mono text-slate-500 pt-2">
              <span className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" /> Supabase Ready
              </span>
              <span>•</span>
              <span className="text-cyan-400">React + TypeScript</span>
            </div>
          </div>

          {/* Links Columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="text-xs font-mono tracking-widest text-slate-200 uppercase font-semibold">
                {section.title}
              </h4>
              <ul className="space-y-2 text-xs font-mono">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => onOpenNotice(link.name, link.step, `The ${link.name} section is configured for future development steps.`)}
                      className="hover:text-cyan-400 transition-colors text-slate-400"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-mono space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} CodePath. All rights reserved.
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Step 1 Foundation Active
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
