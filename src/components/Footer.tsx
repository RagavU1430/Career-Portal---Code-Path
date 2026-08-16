import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, Terminal } from 'lucide-react';

interface FooterProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenNotice }) => {
  const navigate = useNavigate();

  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'Learn', path: '/courses/programming-fundamentals' },
        { name: 'Roadmap', path: '/roadmap' },
        { name: 'Practice', path: '/practice' },
        { name: 'Projects', step: 'Upcoming Milestone', desc: 'Guided full-stack projects are scheduled for later milestones.' },
      ],
    },
    {
      title: 'Curriculum',
      links: [
        { name: 'Programming Fundamentals', path: '/courses/programming-fundamentals' },
        { name: 'Data Structures & Algorithms', path: '/roadmap' },
        { name: 'Database & SQL', path: '/roadmap' },
        { name: 'AI / Machine Learning', path: '/roadmap' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', path: '/' },
        { name: 'Platform Overview', path: '/' },
        { name: 'GitHub', external: 'https://github.com' },
      ],
    },
  ];

  const handleLinkClick = (link: { name: string; path?: string; step?: string; desc?: string; external?: string }) => {
    if (link.path) {
      navigate(link.path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (link.external) {
      window.open(link.external, '_blank', 'noopener,noreferrer');
      return;
    }
    onOpenNotice(link.name, link.step || 'Milestone Notice', link.desc || `The ${link.name} feature is scheduled for an upcoming release.`);
  };

  return (
    <footer className="bg-slate-100 border-t border-slate-800 pt-16 pb-12 text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-900">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => {
                navigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xl font-extrabold text-slate-100 font-mono tracking-tight">
                CODE<span className="text-primary">PATH</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The modern interactive learning and coding platform for developers. Master fundamentals, solve real problems, build production projects, and get job ready.
            </p>

            <div className="flex items-center space-x-3 text-xs font-mono text-slate-500 pt-2">
              <span className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-primary" /> Supabase Real Progress
              </span>
              <span>•</span>
              <span className="text-primary">React + TypeScript</span>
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
                      type="button"
                      onClick={() => handleLinkClick(link)}
                      className="hover:text-primaryHover transition-colors text-slate-400 text-left"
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
            © {new Date().getFullYear()} CODEPATH. All rights reserved.
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-success flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-success"></span> Learning Platform Live
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
