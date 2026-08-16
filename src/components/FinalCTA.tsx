import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Terminal } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface FinalCTAProps {
  onOpenNotice?: (title: string, targetStep: string, description: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleStart = () => {
    if (user) {
      navigate('/app');
    } else {
      navigate('/register');
    }
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 sm:p-14 shadow-[0_4px_20px_rgba(0,0,0,0.25)] space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-slate-800 text-primary text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>GET JOB READY WITH CODEPATH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            Ready to start building your skills?
          </h2>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Learn the fundamentals. Solve real problems. Build real projects.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              type="button"
              onClick={handleStart}
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primaryHover text-surface font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 text-base group cursor-pointer"
            >
              <span>{user ? 'Go to Dashboard' : 'Start Your Journey'}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="pt-4 text-xs font-mono text-slate-500 flex flex-wrap justify-center items-center gap-4">
            <span>✓ Zero Setup Required</span>
            <span>•</span>
            <span>✓ In-Browser Sandbox</span>
            <span>•</span>
            <span>✓ Structured Roadmaps</span>
          </div>
        </div>
      </div>
    </section>
  );
};
