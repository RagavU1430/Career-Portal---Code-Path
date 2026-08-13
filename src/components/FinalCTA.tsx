import React from 'react';
import { ArrowRight, Code2, Sparkles, Terminal } from 'lucide-react';

interface FinalCTAProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenNotice }) => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      
      {/* Background glowing accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-indigo-600/20 via-cyan-600/20 to-emerald-600/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-14 shadow-2xl backdrop-blur-2xl border-glow space-y-6">
          
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>GET JOB READY WITH CODEPATH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Ready to start building your skills?
          </h2>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Learn the fundamentals. Solve real problems. Build real projects.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => onOpenNotice('Start Your Journey', 'Step 2: Authentication', 'User registration and onboarding will be activated in Step 2.')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold rounded-xl shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 text-base group hover:scale-[1.02]"
            >
              <span>Start Your Journey</span>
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
