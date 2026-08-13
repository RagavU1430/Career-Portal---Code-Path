import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Heart } from 'lucide-react';

export const DashboardFooter: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/60 backdrop-blur-md py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div className="flex items-center space-x-2">
          <Code2 className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-400 font-bold">CODEPATH</span>
          <span>•</span>
          <span>Interactive Developer Learning Platform</span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="inline-flex items-center space-x-1.5 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>Step 3 Dashboard Active</span>
          </span>
          <Link to="/" className="text-slate-400 hover:text-cyan-400 transition-colors">
            Landing Page
          </Link>
        </div>
      </div>
    </footer>
  );
};
