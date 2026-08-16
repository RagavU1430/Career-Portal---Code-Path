import React, { useState } from 'react';
import { Clipboard, Check } from 'lucide-react';

type CodeConcept = 'name' | 'ragav' | 'print';

const codeSample = 'name = "Ragav"\nprint("Hello", name)';

const explanations: Record<CodeConcept, { label: string; description: string }> = {
  name: {
    label: 'name',
    description: 'Variable - a named reference used to work with a value.',
  },
  ragav: {
    label: '"Ragav"',
    description: 'String value - a sequence of text characters.',
  },
  print: {
    label: 'print()',
    description: 'Function call used here to display output.',
  },
};

export const CodeExample: React.FC = () => {
  const [selectedConcept, setSelectedConcept] = useState<CodeConcept>('name');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSample);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error('[CodeExample] Copy failed:', error);
    }
  };

  const activeExplanation = explanations[selectedConcept];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
          <span className="text-xs font-mono font-bold text-primary">Python demonstration</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Copy Python code example"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Clipboard className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="overflow-x-auto p-4 text-sm leading-7 text-slate-100">
          <code>{codeSample}</code>
        </pre>
      </div>

      <div className="grid sm:grid-cols-3 gap-3" role="group" aria-label="Select code concept">
        {(Object.keys(explanations) as CodeConcept[]).map((concept) => {
          const isActive = concept === selectedConcept;

          return (
            <button
              key={concept}
              type="button"
              onClick={() => setSelectedConcept(concept)}
              aria-pressed={isActive}
              className={`rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive
                  ? 'bg-primary/10 border-primary text-surface'
                  : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <span className="font-mono text-sm font-bold">{explanations[concept].label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-primary/10 border border-primary/25 p-4">
        <h3 className="text-sm font-bold text-primary">{activeExplanation.label}</h3>
        <p className="text-sm text-slate-300 leading-relaxed mt-1">
          {activeExplanation.description}
        </p>
      </div>

      <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
        <p className="text-[11px] uppercase tracking-wider font-mono font-bold text-slate-400 mb-2">
          Expected output
        </p>
        <pre className="overflow-x-auto text-sm text-success font-mono">
          <code>Hello Ragav</code>
        </pre>
      </div>
    </div>
  );
};
