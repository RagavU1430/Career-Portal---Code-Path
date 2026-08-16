import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { LearningTopBar } from '../components/learning/LearningTopBar';
import { NoticeModal } from '../components/ui/NoticeModal';
import { DifficultyBadge, StatusBadge } from '../components/practice/ProblemBadges';
import { ProblemExamples } from '../components/practice/ProblemExamples';
import { ProblemHints } from '../components/practice/ProblemHints';
import { SolutionExplanation } from '../components/practice/SolutionExplanation';
import { useProblem } from '../hooks/useProblem';

export const ProblemDetail: React.FC = () => {
  const { problemId } = useParams<{ problemId: string }>();
  const navigate = useNavigate();
  const { problem, status, isLoading, isSaving, error, refresh, markAttempted, markSolved } =
    useProblem(problemId);
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <LearningTopBar title="Practice" onOpenNotice={handleOpenNotice} />
        <main className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="h-12 w-48 animate-pulse rounded-lg bg-slate-900" />
          <div className="h-48 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
          <div className="h-80 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
        </main>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <LearningTopBar title="Practice" onOpenNotice={handleOpenNotice} />
        <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <section className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
            <h1 className="text-2xl font-black text-slate-100">Problem Not Found</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              That problem does not exist or is no longer available.
            </p>
            {error && <p className="mt-2 text-sm text-error">{error}</p>}
            <Link
              to="/practice"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-surface hover:bg-primaryHover"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Practice
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const isSolved = status === 'solved';
  const isAttempted = status === 'attempted';

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <LearningTopBar title={problem.title} onOpenNotice={handleOpenNotice} />

      <main className="mx-auto grid max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
        <div className="min-w-0 space-y-5">
          <button
            type="button"
            onClick={() => navigate('/practice')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-bold text-slate-300 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Practice
          </button>

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={status} />
              <DifficultyBadge difficulty={problem.difficulty} />
              <span className="font-mono text-xs text-slate-500">#{problem.id}</span>
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-100">
              {problem.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-400">
              {problem.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {problem.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-semibold text-slate-500"
                >
                  {topic}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-lg font-black text-slate-100">Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Read the statement, reason through examples, and write your solution in your
              own editor or notebook for now. CODEPATH will add the in-browser editor and
              execution workflow in later steps.
            </p>
          </section>

          <ProblemExamples examples={problem.examples} />

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-lg font-black text-slate-100">Constraints</h2>
            <ul className="mt-4 space-y-2">
              {problem.constraints.map((constraint) => (
                <li
                  key={constraint}
                  className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-300"
                >
                  {constraint}
                </li>
              ))}
            </ul>
          </section>

          <ProblemHints hints={problem.hints} />
          <SolutionExplanation explanation={problem.solutionExplanation} />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-lg font-black text-slate-100">Practice Status</h2>
            <div className="mt-3">
              <StatusBadge status={status} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Solved means self-marked. CODEPATH is not verifying code yet.
            </p>

            <div className="mt-4 grid gap-2">
              <button
                type="button"
                onClick={() => void markAttempted()}
                disabled={isSaving || isAttempted || isSolved}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-bold text-slate-300 hover:bg-slate-950 hover:text-slate-100 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <PlayCircle className="h-4 w-4" />
                {isAttempted || isSolved ? 'Practice Started' : 'Start Practice'}
              </button>
              <button
                type="button"
                onClick={() => void markSolved()}
                disabled={isSaving || isSolved}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-bold text-surface hover:bg-primaryHover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <CheckCircle2 className="h-4 w-4" />
                {isSolved ? 'Solved' : 'Mark as Solved'}
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-lg border border-error/30 bg-error/10 p-3">
                <p className="text-sm font-bold text-error">Unable to save progress.</p>
                <p className="mt-1 text-xs text-slate-400">{error}</p>
                <button
                  type="button"
                  onClick={() => void refresh()}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-error"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry
                </button>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-lg font-black text-slate-100">Problem Info</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Difficulty
                </dt>
                <dd className="mt-1 capitalize text-slate-300">{problem.difficulty}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Languages
                </dt>
                <dd className="mt-1 text-slate-300">
                  {problem.languageSupport.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Execution
                </dt>
                <dd className="mt-1 text-slate-500">Coming in Step 10</dd>
              </div>
            </dl>
          </section>

          <Link
            to="/practice"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-bold text-slate-300 hover:bg-slate-900 hover:text-slate-100"
          >
            Problem Library
            <ExternalLink className="h-4 w-4" />
          </Link>
        </aside>
      </main>

      <NoticeModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        targetStep={modalState.targetStep}
        description={modalState.description}
      />
    </div>
  );
};

export default ProblemDetail;
