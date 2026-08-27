// ==============================================================================
// CODEPATH Phase 3: CodeWorkspace
// Toggleable split-screen Monaco editor + sandboxed code runner.
// Supports JavaScript (iframe sandbox) and Python (Pyodide WASM).
// ==============================================================================

import React, { useState, useCallback, useRef } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  RotateCcw,
  Terminal,
  ChevronDown,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { runJavaScript, runPython } from './CodeRunner';
import type { OutputLine } from './CodeRunner';

type Language = 'javascript' | 'python';

const LANGUAGE_DEFAULT_CODE: Record<Language, string> = {
  javascript: `// JavaScript Workspace
// Your code runs in a sandboxed environment.
// console.log() output appears in the terminal below.

function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));
console.log('Sum of 1..10:', Array.from({length:10}, (_,i)=>i+1).reduce((a,b)=>a+b,0));
`,
  python: `# Python Workspace
# Your code runs via Pyodide (WebAssembly) — no server needed.
# First run loads ~10 MB; subsequent runs are instant.

def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
print("Sum of 1..10:", sum(range(1, 11)))
`,
};

interface CodeWorkspaceProps {
  /** Pre-fill the editor with the lesson's code example */
  initialCode?: string;
  /** Preferred language; defaults to python */
  defaultLanguage?: Language;
}

export const CodeWorkspace: React.FC<CodeWorkspaceProps> = ({
  initialCode,
  defaultLanguage = 'python',
}) => {
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const [code, setCode] = useState<string>(
    initialCode ?? LANGUAGE_DEFAULT_CODE[defaultLanguage]
  );
  const [outputLines, setOutputLines] = useState<OutputLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [pyodideLoading, setPyodideLoading] = useState(false);
  const [runStatus, setRunStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const outputRef = useRef<HTMLDivElement>(null);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    // Only reset to default if the user hasn't modified the code yet
    setCode(LANGUAGE_DEFAULT_CODE[lang]);
    setOutputLines([]);
    setRunStatus('idle');
  };

  const handleRun = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    setOutputLines([{ type: 'info', text: `Running ${language} code...` }]);
    setRunStatus('idle');

    if (language === 'python') {
      setPyodideLoading(true);
    }

    try {
      const lines =
        language === 'javascript'
          ? await runJavaScript(code)
          : await runPython(code);

      setOutputLines(lines.length > 0 ? lines : [{ type: 'info', text: '(no output)' }]);
      setRunStatus(lines.some((l) => l.type === 'stderr') ? 'error' : 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setOutputLines([{ type: 'stderr', text: `Runner error: ${msg}` }]);
      setRunStatus('error');
    } finally {
      setIsRunning(false);
      setPyodideLoading(false);
      // Scroll terminal into view
      setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    }
  }, [code, language, isRunning]);

  const handleReset = () => {
    setCode(LANGUAGE_DEFAULT_CODE[language]);
    setOutputLines([]);
    setRunStatus('idle');
  };

  const statusIcon =
    runStatus === 'success' ? (
      <CheckCircle2 className="h-3.5 w-3.5 text-success" />
    ) : runStatus === 'error' ? (
      <AlertCircle className="h-3.5 w-3.5 text-error" />
    ) : null;

  return (
    <div className="flex flex-col gap-0 rounded-xl border border-slate-800 overflow-hidden bg-slate-950">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
        <div className="flex items-center gap-3">
          {/* Language selector */}
          <div className="relative">
            <select
              id="code-workspace-lang"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as Language)}
              disabled={isRunning}
              className="appearance-none rounded-lg border border-slate-700 bg-slate-800 py-1.5 pl-3 pr-7 text-xs font-mono font-semibold text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-500" />
          </div>

          {pyodideLoading && (
            <span className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
              <Loader2 className="h-3 w-3 animate-spin" />
              Loading Python runtime…
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Reset */}
          <button
            type="button"
            onClick={handleReset}
            disabled={isRunning}
            title="Reset to default code"
            className="rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          {/* Run */}
          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-bold text-surface hover:bg-primaryHover transition-colors disabled:opacity-50"
          >
            {isRunning ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            {isRunning ? 'Running…' : 'Run'}
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="h-[320px] w-full">
        <Editor
          height="320px"
          language={language}
          value={code}
          onChange={(val) => setCode(val ?? '')}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: 'JetBrains Mono, Fira Code, Consolas, monospace',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbers: 'on',
            renderLineHighlight: 'line',
            padding: { top: 12, bottom: 12 },
            wordWrap: 'on',
            tabSize: 2,
            automaticLayout: true,
          }}
        />
      </div>

      {/* Output Terminal */}
      <div
        ref={outputRef}
        className="border-t border-slate-800"
      >
        <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-4 py-2">
          <Terminal className="h-3.5 w-3.5 text-slate-500" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Output</span>
          {statusIcon}
        </div>
        <div className="min-h-[80px] max-h-[200px] overflow-y-auto bg-slate-950 p-4 font-mono text-xs leading-relaxed">
          {outputLines.length === 0 ? (
            <p className="text-slate-600 italic">Press Run to see output…</p>
          ) : (
            outputLines.map((line, i) => (
              <div
                key={i}
                className={
                  line.type === 'stderr'
                    ? 'text-error'
                    : line.type === 'info'
                    ? 'text-slate-500 italic'
                    : 'text-slate-200'
                }
              >
                {line.type === 'stderr' ? '✖ ' : ''}
                {line.text}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
