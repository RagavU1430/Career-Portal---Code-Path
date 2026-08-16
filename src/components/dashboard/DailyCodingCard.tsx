// ==============================================================================
// CODEPATH Step 8: Daily Coding Card Component
// Compact, topic-connected LeetCode challenge card replacing the avatar area
// ==============================================================================

import React, { useState } from 'react';
import {
  Code2,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Sparkles,
  RefreshCw,
  AlertCircle,
  X,
  Check,
} from 'lucide-react';
import { useDailyCoding } from '../../hooks/useDailyCoding';

export const DailyCodingCard: React.FC = () => {
  const {
    challenge,
    currentTopicLabel,
    isCompleted,
    motivatingMessage,
    isLoading,
    isSaving,
    error,
    markComplete,
    refresh,
  } = useDailyCoding();

  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleOpenConfirm = () => {
    setSaveError(null);
    setShowConfirmModal(true);
  };

  const handleCloseConfirm = () => {
    if (!isSaving) {
      setShowConfirmModal(false);
      setSaveError(null);
    }
  };

  const handleConfirmCompletion = async () => {
    setSaveError(null);
    const result = await markComplete();
    if (result.success) {
      setShowConfirmModal(false);
    } else {
      setSaveError(result.error || 'Unable to record completion.');
    }
  };

  // ─── LOADING STATE ───
  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 animate-pulse space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-4 w-28 bg-slate-800 rounded"></div>
          <div className="h-4 w-20 bg-slate-800 rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="h-6 w-48 bg-slate-800 rounded"></div>
          <div className="h-4 w-full bg-slate-800/60 rounded"></div>
        </div>
        <div className="h-10 w-full bg-slate-800 rounded"></div>
      </div>
    );
  }

  // ─── ERROR STATE ───
  if (error || !challenge) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
        <div className="flex items-center gap-2 text-warning">
          <AlertCircle className="h-4 w-4" />
          <p className="text-sm font-semibold text-slate-200">
            {error || "Today's challenge couldn't be loaded."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => refresh()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Try Again
        </button>
      </div>
    );
  }

  // ─── COMPLETED STATE ───
  if (isCompleted) {
    return (
      <section className="rounded-xl border border-success/30 bg-slate-900/80 p-5 shadow-sm space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success/20 text-success">
              <Check className="h-3.5 w-3.5 stroke-[3]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-success">
              Daily Coding Complete
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
            Completed Today
          </span>
        </div>

        {/* Problem Title & Meta */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-slate-100">{challenge.title}</h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded border border-success/30 bg-success/10 text-success font-mono uppercase">
              {challenge.difficulty}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              • {challenge.topics.join(' • ')}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400 leading-relaxed">
            {challenge.shortDescription}
          </p>
        </div>

        {/* Motivating Message */}
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-300 italic">
            "{motivatingMessage}"
          </p>
          <span className="text-[10px] text-slate-500 font-mono shrink-0">
            Self-reported
          </span>
        </div>

        {/* Secondary Action */}
        <div className="pt-1 flex items-center justify-between">
          <a
            href={challenge.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${challenge.title} again on LeetCode in a new tab`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors"
          >
            <span>View Problem Again on LeetCode</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    );
  }

  // ─── UNCOMPLETED STATE ───
  return (
    <>
      <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
        {/* Header with Topic Context */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Daily Coding Challenge
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>You're learning:</span>
            <span className="font-semibold text-slate-200 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              {currentTopicLabel}
            </span>
          </div>
        </div>

        {/* Problem Details */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-black text-slate-100">{challenge.title}</h3>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded border font-mono uppercase ${
                challenge.difficulty === 'easy'
                  ? 'border-success/30 bg-success/10 text-success'
                  : challenge.difficulty === 'medium'
                    ? 'border-warning/30 bg-warning/10 text-warning'
                    : 'border-danger/30 bg-danger/10 text-danger'
              }`}
            >
              {challenge.difficulty}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              • {challenge.topics.join(' • ')}
            </span>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {challenge.shortDescription}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={challenge.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${challenge.title} on LeetCode in a new tab`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-surface hover:bg-primaryHover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary shadow-sm"
          >
            <span>Solve on LeetCode</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleOpenConfirm}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-bold text-slate-100 hover:bg-slate-700 hover:border-slate-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span>I Solved It</span>
          </button>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-success/10 border border-success/20 text-success">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">
                    Mark Today's Challenge Complete
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    {challenge.title} ({challenge.difficulty})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseConfirm}
                disabled={isSaving}
                className="text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Finished practicing <strong className="text-slate-100">{challenge.title}</strong> on LeetCode?
              This will record your daily coding progress for today in CODEPATH.
            </p>

            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300">Self-Reported Completion</p>
              <p>
                CODEPATH does not scrape or access external LeetCode accounts. Completion is recorded on your honest confirmation.
              </p>
            </div>

            {saveError && (
              <div className="rounded-lg border border-danger/30 bg-danger/10 p-2.5 text-xs text-danger flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{saveError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={handleCloseConfirm}
                disabled={isSaving}
                className="rounded-lg border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmCompletion}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-surface hover:bg-primaryHover transition-colors disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Mark Complete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
