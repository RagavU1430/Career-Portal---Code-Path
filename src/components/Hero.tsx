import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal, Sparkles, CheckCircle2, Play, Cpu, Layers, Trophy, Code2, Zap } from 'lucide-react';

interface HeroProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenNotice }) => {
  const [activeTab, setActiveTab] = useState<'editor' | 'output'>('editor');
  const [typedText, setTypedText] = useState('');
  
  const fullCode = `def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullCode.length) {
        setTypedText(fullCode.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 25);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Step 1 Foundation Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-mono backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-semibold text-slate-200">CODEPATH v1.0</span>
              <span className="text-slate-500">•</span>
              <span className="text-cyan-400">Step 1: Project Foundation</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
              Learn. Practice.{' '}
              <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">
                Build.
              </span>
            </h1>

            {/* Supporting headline */}
            <p className="text-xl sm:text-2xl font-medium text-slate-200">
              Your complete journey from programming fundamentals to job-ready developer.
            </p>

            {/* Supporting explanation */}
            <p className="text-slate-400 text-base leading-relaxed max-w-xl">
              CodePath combines <span className="text-slate-200 font-semibold">structured learning paths</span>, <span className="text-slate-200 font-semibold">interactive coding problems</span>, <span className="text-slate-200 font-semibold">real-world projects</span>, and <span className="text-slate-200 font-semibold">career preparation</span> into one unified developer platform.
            </p>

            {/* Feature Bullet points */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-medium text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Zero-to-Hero Roadmaps</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>In-Browser Code Execution</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span>DSA & SQL Problem Sets</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span>Full Stack & AI Projects</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={() => onOpenNotice('Start Learning', 'Step 5: Course Modules', 'Interactive courses and curriculum modules will unlock in Step 5.')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 group hover:scale-[1.02]"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onOpenNotice('Explore Roadmap', 'Step 4: Interactive Roadmap', 'The interactive visual roadmap engine will be built in Step 4.')}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition-all flex items-center justify-center space-x-2 hover:border-slate-600"
              >
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Explore Roadmap</span>
              </button>
            </div>

          </div>

          {/* Right Hero Visual (Futuristic IDE preview + Floating Cards) */}
          <div className="lg:col-span-6 relative">
            
            {/* Floating Achievement Card 1 (Top Right) */}
            <div className="absolute -top-6 -right-2 sm:right-4 z-20 bg-slate-900/90 border border-indigo-500/30 rounded-xl p-3.5 shadow-2xl backdrop-blur-xl animate-float flex items-center space-x-3 hidden sm:flex">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Daily Streak</div>
                <div className="text-sm font-bold text-white flex items-center gap-1">
                  14 Days <span className="text-xs text-emerald-400 font-normal">+250 XP</span>
                </div>
              </div>
            </div>

            {/* Floating Card 2 (Bottom Left) */}
            <div className="absolute -bottom-6 -left-2 sm:-left-6 z-20 bg-slate-900/90 border border-cyan-500/30 rounded-xl p-3.5 shadow-2xl backdrop-blur-xl flex items-center space-x-3 hidden sm:flex">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">DSA Module</div>
                <div className="text-sm font-bold text-white">85% Completed</div>
              </div>
            </div>

            {/* Main Mock Code Editor Window */}
            <div className="w-full bg-slate-950/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl border-glow">
              
              {/* IDE Header bar */}
              <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Code2 className="w-3.5 h-3.5 text-indigo-400" /> binary_search.py
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-xs font-mono">
                  <button 
                    onClick={() => setActiveTab('editor')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${activeTab === 'editor' ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    Editor
                  </button>
                  <button 
                    onClick={() => setActiveTab('output')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${activeTab === 'output' ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    Terminal
                  </button>
                </div>
              </div>

              {/* IDE Code Content */}
              <div className="p-5 font-mono text-xs sm:text-sm min-h-[260px] bg-slate-950 flex flex-col justify-between">
                {activeTab === 'editor' ? (
                  <pre className="text-slate-300 leading-relaxed overflow-x-auto">
                    <code>{typedText}</code>
                    <span className="inline-block w-2 h-4 bg-cyan-400 ml-0.5 animate-pulse"></span>
                  </pre>
                ) : (
                  <div className="space-y-2 text-slate-300">
                    <div className="text-slate-500 flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-cyan-400" /> Python 3.11 Execution Environment
                    </div>
                    <div className="text-emerald-400 font-semibold">✓ Test Case 1: PASS (4ms)</div>
                    <div className="text-emerald-400 font-semibold">✓ Test Case 2: PASS (6ms)</div>
                    <div className="text-emerald-400 font-semibold">✓ Test Case 3: PASS (3ms)</div>
                    <div className="pt-2 text-xs text-indigo-300 border-t border-slate-900 flex justify-between">
                      <span>Status: Accepted</span>
                      <span>Memory: 14.2 MB</span>
                    </div>
                  </div>
                )}

                {/* Simulated Editor Toolbar Footer */}
                <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Live Sandbox
                    </span>
                    <span>UTF-8</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => setActiveTab('output')}
                      className="px-3 py-1 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 rounded-lg border border-emerald-500/30 flex items-center gap-1 font-semibold transition-colors"
                    >
                      <Play className="w-3 h-3 fill-emerald-400" /> Run Code
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom visual journey tag */}
            <div className="mt-4 flex items-center justify-center space-x-2 text-xs font-mono text-slate-400">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-indigo-400">LEARN</span>
              <span>→</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400">PRACTICE</span>
              <span>→</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-400">BUILD</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
