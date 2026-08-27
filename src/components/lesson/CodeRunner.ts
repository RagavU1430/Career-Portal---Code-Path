// ==============================================================================
// CODEPATH Phase 3: CodeRunner
// Sandboxed JavaScript execution via srcdoc iframe + postMessage interception.
// Python execution via dynamically loaded Pyodide (WASM) in a Web Worker.
// ==============================================================================

/** A single line of output from the runner */
export interface OutputLine {
  type: 'stdout' | 'stderr' | 'info';
  text: string;
}

// ─── JavaScript Sandbox ───────────────────────────────────────────────────────

/**
 * Runs JavaScript code inside a sandboxed iframe.
 * Intercepts console.log / console.error / console.warn and returns their output.
 * Times out after 5 seconds to prevent infinite loops.
 */
export function runJavaScript(code: string): Promise<OutputLine[]> {
  return new Promise((resolve) => {
    const lines: OutputLine[] = [];
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.sandbox.add('allow-scripts');

    // Listen for messages from the iframe BEFORE setting srcdoc
    const handler = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      const msg = event.data as { type: string; args: string[] };
      if (msg?.type === 'console') {
        lines.push({ type: 'stdout', text: msg.args.join(' ') });
      } else if (msg?.type === 'error') {
        lines.push({ type: 'stderr', text: msg.args.join(' ') });
      } else if (msg?.type === 'done') {
        cleanup();
        resolve(lines);
      }
    };

    let timer: ReturnType<typeof setTimeout>;

    const cleanup = () => {
      clearTimeout(timer);
      window.removeEventListener('message', handler);
      iframe.remove();
    };

    timer = setTimeout(() => {
      lines.push({ type: 'stderr', text: 'Execution timed out after 5 seconds.' });
      cleanup();
      resolve(lines);
    }, 5000);

    window.addEventListener('message', handler);
    document.body.appendChild(iframe);

    // Inject a script that overrides console and wraps user code
    const sandboxScript = `
      const __postMsg = (type, args) => window.parent.postMessage({ type, args: args.map(String) }, '*');
      console.log = (...a) => __postMsg('console', a);
      console.warn = (...a) => __postMsg('console', a);
      console.error = (...a) => __postMsg('error', a);
      window.onerror = (msg) => { __postMsg('error', [msg]); return true; };
      try {
        ${code}
      } catch(e) {
        __postMsg('error', [e.message || String(e)]);
      }
      __postMsg('done', []);
    `;

    iframe.srcdoc = `<script>${sandboxScript}<\/script>`;
  });
}

// ─── Python Sandbox (Pyodide WASM) ────────────────────────────────────────────

let pyodideWorker: Worker | null = null;
let workerPending: ((lines: OutputLine[]) => void) | null = null;

const PYODIDE_WORKER_BLOB = `
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js');

let pyodide = null;

async function init() {
  pyodide = await loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/' });
}

const initPromise = init();

self.onmessage = async (e) => {
  await initPromise;
  const { code } = e.data;
  const lines = [];
  
  // Redirect stdout
  pyodide.setStdout({ batched: (line) => lines.push({ type: 'stdout', text: line }) });
  pyodide.setStderr({ batched: (line) => lines.push({ type: 'stderr', text: line }) });
  
  try {
    await pyodide.runPythonAsync(code);
  } catch(e) {
    lines.push({ type: 'stderr', text: e.message || String(e) });
  }
  
  self.postMessage({ lines });
};
`;

function getPyodideWorker(): Worker {
  if (!pyodideWorker) {
    const blob = new Blob([PYODIDE_WORKER_BLOB], { type: 'application/javascript' });
    pyodideWorker = new Worker(URL.createObjectURL(blob));
    pyodideWorker.onmessage = (e: MessageEvent<{ lines: OutputLine[] }>) => {
      if (workerPending) {
        workerPending(e.data.lines);
        workerPending = null;
      }
    };
  }
  return pyodideWorker;
}

/**
 * Runs Python code via Pyodide in a Web Worker.
 * First run: loads ~10MB Pyodide WASM (cached by browser thereafter).
 */
export function runPython(code: string): Promise<OutputLine[]> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      workerPending = null;
      resolve([{ type: 'stderr', text: 'Python execution timed out after 30 seconds.' }]);
    }, 30000);

    workerPending = (lines) => {
      clearTimeout(timeout);
      resolve(lines);
    };

    try {
      const worker = getPyodideWorker();
      worker.postMessage({ code });
    } catch (err) {
      clearTimeout(timeout);
      reject(err);
    }
  });
}
