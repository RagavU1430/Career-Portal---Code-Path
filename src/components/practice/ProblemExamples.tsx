import React from 'react';
import type { ProblemExample } from '../../types/problem';

interface ProblemExamplesProps {
  examples: ProblemExample[];
}

export const ProblemExamples: React.FC<ProblemExamplesProps> = ({ examples }) => (
  <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <h2 className="text-lg font-black text-slate-100">Examples</h2>
    <div className="mt-4 space-y-4">
      {examples.map((example, index) => (
        <article key={`${example.input}-${index}`} className="rounded-lg border border-slate-800">
          <div className="border-b border-slate-800 px-4 py-2">
            <h3 className="text-sm font-bold text-slate-100">Example {index + 1}</h3>
          </div>
          <div className="grid gap-3 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Input
              </p>
              <pre className="mt-1 overflow-x-auto rounded-lg border border-code-border bg-code p-3 text-sm text-surface">
                <code>{example.input}</code>
              </pre>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Output
              </p>
              <pre className="mt-1 overflow-x-auto rounded-lg border border-code-border bg-code p-3 text-sm text-surface">
                <code>{example.output}</code>
              </pre>
            </div>
            {example.explanation && (
              <p className="text-sm leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-300">Explanation:</span>{' '}
                {example.explanation}
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);
