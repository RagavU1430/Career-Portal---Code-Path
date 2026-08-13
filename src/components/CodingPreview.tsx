import React, { useState } from 'react';
import { Play, CheckCircle2, Terminal, Code2, Cpu, Check, RotateCcw, Sparkles } from 'lucide-react';

interface CodingPreviewProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const CodingPreview: React.FC<CodingPreviewProps> = ({ onOpenNotice }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(true);
  const [code, setCode] = useState(`def solution(a, b):\n    return a + b`);

  const handleSimulatedRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE ENVIRONMENT PREVIEW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built-in Code Execution & Instant Feedback
          </h2>
          <p className="text-slate-400 text-base">
            Solve problems, test edge cases, and get immediate feedback directly inside your browser.
          </p>
        </div>

        {/* Coding Platform Mock Interface */}
        <div className="w-full max-w-4xl mx-auto bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl border-glow">
          
          {/* Top Bar: Problem Title + Metadata */}
          <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-xs">
                P01
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  Sum of Two Numbers
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-medium">
                    Easy
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">Given two integers <code className="text-cyan-300">a</code> and <code className="text-cyan-300">b</code>, return their sum.</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
              <span>Python 3.11</span>
              <span>•</span>
              <span>Memory Limit: 256MB</span>
            </div>
          </div>

          <div className="grid md:grid-cols-12">
            
            {/* Left: Code Editor Container */}
            <div className="md:col-span-8 p-6 bg-slate-950 font-mono text-sm border-b md:border-b-0 md:border-r border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-900">
                <span className="flex items-center gap-1.5 text-indigo-400">
                  <Code2 className="w-4 h-4" /> solution.py
                </span>
                <span>Ln 2, Col 17</span>
              </div>

              {/* Code Snippet */}
              <div className="relative min-h-[140px] font-mono bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-full bg-transparent text-emerald-300 focus:outline-none resize-none font-mono text-sm leading-relaxed"
                  rows={4}
                  spellCheck={false}
                />
              </div>

              {/* Action Buttons: Run & Submit */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setCode(`def solution(a, b):\n    return a + b`)}
                  className="text-xs font-mono text-slate-400 hover:text-slate-200 flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleSimulatedRun}
                    disabled={isRunning}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-semibold rounded-xl border border-slate-700 transition-colors flex items-center space-x-1.5"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Run</span>
                  </button>

                  <button
                    onClick={handleSimulatedRun}
                    disabled={isRunning}
                    className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-mono font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center space-x-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Submit</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right: Output / Results Console */}
            <div className="md:col-span-4 p-6 bg-slate-900/40 font-mono text-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-slate-400 font-semibold mb-4 pb-2 border-b border-slate-800">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Execution Output</span>
                </div>

                {isRunning ? (
                  <div className="py-8 text-center space-y-3">
                    <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-slate-400 text-xs">Evaluating test suite...</p>
                  </div>
                ) : isSubmitted ? (
                  <div className="space-y-3">
                    {/* Accepted Banner */}
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <div>
                        <div className="font-bold text-sm">Accepted ✓</div>
                        <div className="text-[11px] text-emerald-300/80">All 3 test cases passed</div>
                      </div>
                    </div>

                    {/* Test Case Breakdown */}
                    <div className="space-y-2 text-slate-300">
                      <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between">
                        <span>Input: a=2, b=3</span>
                        <span className="text-emerald-400">Output: 5</span>
                      </div>
                      <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between">
                        <span>Input: a=-1, b=5</span>
                        <span className="text-emerald-400">Output: 4</span>
                      </div>
                      <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between">
                        <span>Input: a=0, b=0</span>
                        <span className="text-emerald-400">Output: 0</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-slate-500 text-center">
                    Click <code className="text-cyan-400">Run</code> or <code className="text-emerald-400">Submit</code> to test code.
                  </div>
                )}
              </div>

              {/* Execution Metrics */}
              <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
                <div className="flex justify-between">
                  <span>Runtime:</span>
                  <span className="text-slate-200">12 ms (Faster than 94.2%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Memory:</span>
                  <span className="text-slate-200">13.8 MB</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
