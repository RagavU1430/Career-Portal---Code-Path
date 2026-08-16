import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, Layers, Lightbulb, Trophy } from 'lucide-react';

interface HeroProps {
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden pb-20 pt-12 md:pb-28 md:pt-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 text-left lg:col-span-6">
            <div className="inline-flex items-center space-x-2 rounded-full border border-slate-800 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-success" />
              <span className="text-slate-200">CODEPATH v1.0</span>
              <span className="text-slate-500">/</span>
              <span>Learning + Practice</span>
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-100 sm:text-5xl lg:text-6xl">
              Learn. Practice.
              <span className="mt-1 block text-primary">Build.</span>
            </h1>

            <p className="text-xl font-medium text-slate-200 sm:text-2xl">
              Your complete journey from programming fundamentals to job-ready developer.
            </p>

            <p className="max-w-xl text-base leading-relaxed text-slate-400">
              CODEPATH combines structured learning paths, curated practice problems,
              real-world projects, and career preparation into one focused developer
              learning platform.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-medium text-slate-300">
              {[
                'Zero-to-Hero Roadmaps',
                'Practice Problem Library',
                'DSA Problem Sets',
                'Full Stack Projects',
              ].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-success" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-stretch space-y-3 pt-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
              <button
                type="button"
                onClick={() => navigate('/courses/programming-fundamentals')}
                className="flex cursor-pointer items-center justify-center space-x-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-surface shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all hover:bg-primaryHover"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/practice')}
                className="flex cursor-pointer items-center justify-center space-x-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-800"
              >
                <Code2 className="h-4 w-4 text-primary" />
                <span>Open Practice</span>
              </button>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="absolute -right-2 -top-6 z-20 hidden items-center space-x-3 rounded-xl border border-slate-800 bg-slate-900 p-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.25)] sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-success/40 bg-success/20 text-success">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Solved</div>
                <div className="text-sm font-bold text-slate-100">Self-tracked</div>
              </div>
            </div>

            <div className="w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-3">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-error/80" />
                  <div className="h-3 w-3 rounded-full bg-warning/80" />
                  <div className="h-3 w-3 rounded-full bg-success/80" />
                  <span className="ml-2 flex items-center gap-1 text-xs text-slate-400">
                    <Code2 className="h-3.5 w-3.5 text-primary" /> two-sum
                  </span>
                </div>
                <span className="rounded-md border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-bold text-success">
                  Easy
                </span>
              </div>

              <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_220px]">
                <div className="space-y-4 border-b border-slate-800 p-5 md:border-b-0 md:border-r">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Problem
                    </p>
                    <h2 className="mt-1 text-xl font-black text-slate-100">Two Sum</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      Given a list of numbers and a target value, find the indexes of two
                      different numbers that add up to the target.
                    </p>
                  </div>

                  <div className="rounded-lg border border-code-border bg-code p-3 font-mono text-sm text-surface">
                    <div>Input: nums = [2, 7, 11, 15], target = 9</div>
                    <div>Output: [0, 1]</div>
                  </div>

                  <div className="rounded-lg border border-warning/30 bg-warning/10 p-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-warning">
                      <Lightbulb className="h-4 w-4" />
                      Hint
                    </div>
                    <p className="mt-1 text-sm text-slate-300">
                      Think about what number you need to pair with the current value.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 bg-slate-900 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Practice Status
                  </p>
                  <div className="rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-sm font-bold text-warning">
                    Attempted
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-400">
                    No editor or code execution in Step 8.
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/practice')}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-bold text-surface hover:bg-primaryHover"
                  >
                    Open Problem
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center space-x-2 text-xs font-mono text-slate-400">
              <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-primary">
                LEARN
              </span>
              <span>/</span>
              <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-primary">
                PRACTICE
              </span>
              <span>/</span>
              <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-success">
                BUILD
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
