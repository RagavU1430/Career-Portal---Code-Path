import React from 'react';
import { Search, X } from 'lucide-react';
import {
  problemTopics,
  sortLabels,
  supportedPracticeLanguages,
} from '../../data/problemMeta';
import type {
  ProblemDifficulty,
  ProblemFilters as ProblemFiltersType,
  ProblemSort,
  ProblemStatus,
} from '../../types/problem';

interface ProblemFiltersProps {
  filters: ProblemFiltersType;
  onChange: (filters: ProblemFiltersType) => void;
  onClear: () => void;
}

const selectClass =
  'h-10 w-full min-w-0 max-w-full rounded-lg border border-slate-800 bg-slate-900 px-3 text-sm font-medium text-slate-200 focus:border-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer';

export const ProblemFilters: React.FC<ProblemFiltersProps> = ({
  filters,
  onChange,
  onClear,
}) => {
  const update = <K extends keyof ProblemFiltersType>(
    key: K,
    value: ProblemFiltersType[K]
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query ||
    filters.topic !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.status !== 'all' ||
    filters.language !== 'all' ||
    filters.sort !== 'recommended';

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={filters.query}
          onChange={(event) => update('query', event.target.value)}
          placeholder="Search by title, topic, description, or problem ID"
          className="h-11 w-full rounded-lg border border-slate-800 bg-slate-950 pl-10 pr-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 w-full">
          Topic
          <select
            value={filters.topic}
            onChange={(event) => update('topic', event.target.value)}
            className={selectClass}
          >
            <option value="all">All Topics</option>
            {problemTopics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 w-full">
          Difficulty
          <select
            value={filters.difficulty}
            onChange={(event) =>
              update('difficulty', event.target.value as 'all' | ProblemDifficulty)
            }
            className={selectClass}
          >
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 w-full">
          Status
          <select
            value={filters.status}
            onChange={(event) =>
              update('status', event.target.value as 'all' | ProblemStatus)
            }
            className={selectClass}
          >
            <option value="all">All</option>
            <option value="not_started">Not Started</option>
            <option value="attempted">Attempted</option>
            <option value="solved">Solved</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 w-full">
          Language
          <select
            value={filters.language}
            onChange={(event) => update('language', event.target.value)}
            className={selectClass}
          >
            <option value="all">All Languages</option>
            {supportedPracticeLanguages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 min-w-0 w-full">
          Sort
          <select
            value={filters.sort}
            onChange={(event) => update('sort', event.target.value as ProblemSort)}
            className={selectClass}
          >
            {Object.entries(sortLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClear}
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-950 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
        >
          <X className="h-4 w-4" />
          Clear Filters
        </button>
      )}
    </section>
  );
};
