import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, RotateCcw } from 'lucide-react';
import { LearningTopBar } from '../components/learning/LearningTopBar';
import { NoticeModal } from '../components/ui/NoticeModal';
import { PracticeStats } from '../components/practice/PracticeStats';
import { ProblemFilters } from '../components/practice/ProblemFilters';
import { ProblemRow } from '../components/practice/ProblemRow';
import { defaultProblemFilters, problemTopics } from '../data/problemMeta';
import { useProblems } from '../hooks/useProblems';
import { PageMeta } from '../components/seo/PageMeta';
import type { ProblemDifficulty, ProblemFilters as ProblemFiltersType, ProblemSort, ProblemStatus } from '../types/problem';

const difficultyValues = ['easy', 'medium', 'hard'];
const statusValues = ['not_started', 'attempted', 'solved'];
const sortValues = [
  'recommended',
  'difficulty_asc',
  'difficulty_desc',
  'newest',
  'alphabetical',
  'status',
];

const readFiltersFromParams = (params: URLSearchParams): ProblemFiltersType => ({
  query: params.get('q') || '',
  topic: params.get('topic') || 'all',
  difficulty: difficultyValues.includes(params.get('difficulty') || '')
    ? (params.get('difficulty') as ProblemDifficulty)
    : 'all',
  status: statusValues.includes(params.get('status') || '')
    ? (params.get('status') as ProblemStatus)
    : 'all',
  language: params.get('language') || 'all',
  sort: sortValues.includes(params.get('sort') || '')
    ? (params.get('sort') as ProblemSort)
    : 'recommended',
});

export const Practice: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<ProblemFiltersType>(() =>
    readFiltersFromParams(searchParams)
  );
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  const { problems, stats, isLoading, error, refresh } = useProblems(filters);

  useEffect(() => {
    const nextParams = new URLSearchParams();
    if (filters.query) nextParams.set('q', filters.query);
    if (filters.topic !== 'all') nextParams.set('topic', filters.topic);
    if (filters.difficulty !== 'all') nextParams.set('difficulty', filters.difficulty);
    if (filters.status !== 'all') nextParams.set('status', filters.status);
    if (filters.language !== 'all') nextParams.set('language', filters.language);
    if (filters.sort !== 'recommended') nextParams.set('sort', filters.sort);
    setSearchParams(nextParams, { replace: true });
  }, [filters, setSearchParams]);

  const activeFilterLabels = useMemo(() => {
    const labels: string[] = [];
    if (filters.query) labels.push(`Search: ${filters.query}`);
    if (filters.topic !== 'all') labels.push(`Topic: ${filters.topic}`);
    if (filters.difficulty !== 'all') labels.push(`Difficulty: ${filters.difficulty}`);
    if (filters.status !== 'all') labels.push(`Status: ${filters.status.replace('_', ' ')}`);
    if (filters.language !== 'all') labels.push(`Language: ${filters.language}`);
    return labels;
  }, [filters]);

  const updateFilters = (nextFilters: ProblemFiltersType) => {
    setFilters(nextFilters);
  };

  const clearFilters = () => {
    setFilters(defaultProblemFilters);
  };

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <LearningTopBar title="Practice" onOpenNotice={handleOpenNotice} />

      <main className="mx-auto grid max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8">
        <PageMeta
          title="Practice Problems"
          description="Sharpen your coding skills with a curated library of programming problems on CODEPATH. Filter by topic, difficulty, and status — track your solved problems over time."
        />
        <aside className="hidden rounded-xl border border-slate-800 bg-slate-900 p-4 lg:block lg:self-start lg:sticky lg:top-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Practice
          </p>
          <h2 className="mt-1 text-lg font-black text-slate-100">Problem Library</h2>
          <div className="mt-4 space-y-1">
            <button
              type="button"
              onClick={clearFilters}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-300 hover:bg-slate-950 hover:text-slate-100"
            >
              All Problems
              <ArrowRight className="h-4 w-4" />
            </button>
            {['easy', 'medium', 'hard'].map((difficulty) => (
              <button
                key={difficulty}
                type="button"
                onClick={() =>
                  setFilters({ ...defaultProblemFilters, difficulty: difficulty as ProblemDifficulty })
                }
                className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold capitalize text-slate-500 hover:bg-slate-950 hover:text-slate-100"
              >
                {difficulty}
              </button>
            ))}
          </div>

          <div className="mt-5 border-t border-slate-800 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Topics
            </p>
            <div className="mt-2 max-h-80 space-y-1 overflow-y-auto pr-1">
              {problemTopics.slice(0, 8).map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setFilters({ ...defaultProblemFilters, topic })}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-500 hover:bg-slate-950 hover:text-slate-100"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-5">
          <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Coding Practice
                </p>
                <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-100">
                  Practice
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                  Build problem-solving skills through structured coding challenges.
                  This step tracks practice status only; editors and execution come later.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/courses/programming-fundamentals/modules/programming-foundations/lessons/what-is-programming')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-bold text-slate-300 hover:bg-slate-950 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <BookOpenCheck className="h-4 w-4" />
                Review Fundamentals
              </button>
            </div>
          </section>

          <PracticeStats stats={stats} isLoading={isLoading} />

          <ProblemFilters
            filters={filters}
            onChange={updateFilters}
            onClear={clearFilters}
          />

          {activeFilterLabels.length > 0 && (
            <div className="flex flex-wrap gap-2" aria-label="Active filters">
              {activeFilterLabels.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-500"
                >
                  {label}
                </span>
              ))}
            </div>
          )}

          {error && (
            <section className="rounded-xl border border-error/30 bg-error/10 p-4">
              <p className="text-sm font-bold text-error">Unable to load problems.</p>
              <p className="mt-1 text-sm text-slate-400">{error}</p>
              <button
                type="button"
                onClick={() => void refresh()}
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-error/30 px-3 py-2 text-sm font-bold text-error hover:bg-error/10"
              >
                <RotateCcw className="h-4 w-4" />
                Try Again
              </button>
            </section>
          )}

          <section className="space-y-3" aria-label="Problem list">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-36 animate-pulse rounded-xl border border-slate-800 bg-slate-900"
                />
              ))
            ) : problems.length > 0 ? (
              problems.map((problem) => (
                <ProblemRow
                  key={problem.id}
                  problem={problem}
                  onOpen={(slug) => navigate(`/practice/problems/${slug}`)}
                />
              ))
            ) : (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
                <h2 className="text-xl font-black text-slate-100">No problems found.</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Try changing your filters or search term.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-surface hover:bg-primaryHover"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        </div>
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

export default Practice;
