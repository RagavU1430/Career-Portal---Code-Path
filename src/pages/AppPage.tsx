import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  GraduationCap,
  Map,
  PlayCircle,
  Trophy,
} from 'lucide-react';
import { LearningTopBar } from '../components/learning/LearningTopBar';
import { NoticeModal } from '../components/ui/NoticeModal';
import { DailyCodingCard } from '../components/dashboard/DailyCodingCard';
import { coursesCatalog } from '../data/courseData';
import { initialLearningTracks } from '../data/dashboardData';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';
import type { LearningTrack } from '../types/dashboard';

export const AppPage: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { continueLearning, summary, getCourseProgressById, progressMap, isLoading } = useProgress();

  const course = coursesCatalog['programming-fundamentals'];
  const courseProgress = getCourseProgressById('programming-fundamentals');

  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  const fullName = user?.user_metadata?.full_name || '';
  const email = user?.email || 'learner@codepath.local';
  const displayName = fullName || email.split('@')[0];

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  const handleCloseNotice = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const openTrack = (track: LearningTrack) => {
    const courseIds: Record<string, string> = {
      programming: 'programming-fundamentals',
      oop: 'oop',
      dsa: 'dsa',
      sql: 'sql-databases',
      datascience: 'data-science',
      aiml: 'ai-ml',
      cs: 'cs-fundamentals',
      cloud: 'cloud-deployment',
      projects: 'projects',
      jobready: 'job-ready',
    };
    const targetCourseId = courseIds[track.id];

    if (targetCourseId && (isAdmin || track.id === 'programming')) {
      navigate(`/courses/${targetCourseId}`);
      return;
    }

    handleOpenNotice(
      `${track.title} is locked`,
      'Upcoming track',
      'This track will unlock after completing prerequisite foundational tracks.'
    );
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <LearningTopBar
        course={course}
        title="Dashboard"
        onOpenNotice={handleOpenNotice}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        {/* Welcome Banner */}
        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Welcome back
              </p>
              <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-100">
                {displayName}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                Continue the current course, practice the concept, and move through the
                roadmap one short lesson at a time.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate('/practice')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-800 px-4 py-2.5 text-sm font-bold text-slate-300 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Practice Problems
                <Code2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate(continueLearning.route)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-surface hover:bg-primaryHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Continue Learning
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Daily Coding Challenge (Topic-Connected LeetCode Practice) */}
        <DailyCodingCard />

        {/* Continue Learning + Real Stats */}
        <section className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.6fr)]">
          <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Continue Learning
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-slate-100">
                    {continueLearning.courseTitle}
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Module 1: {continueLearning.moduleTitle}
                  </p>
                  <p className="mt-1 text-sm text-slate-300 font-medium flex items-center gap-1.5">
                    <span>Next lesson:</span>
                    <span className="text-primary font-semibold">{continueLearning.lessonTitle}</span>
                  </p>
                </div>
                <BookOpen className="h-6 w-6 text-primary shrink-0" />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                  <p className="text-xs text-slate-500">Current position</p>
                  <p className="mt-1 text-sm font-semibold text-slate-100 font-mono">
                    Lesson {continueLearning.lessonOrder} of {continueLearning.totalLessonsInModule}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                  <p className="text-xs text-slate-500">Module progress</p>
                  <p className="mt-1 text-sm font-semibold text-slate-100 font-mono">
                    {continueLearning.completedLessonsInModule} of {continueLearning.totalLessonsInModule} completed
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                  <p className="text-xs text-slate-500">Status</p>
                  <p className="mt-1 text-sm font-semibold font-mono">
                    {continueLearning.status === 'completed' ? (
                      <span className="text-success flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                      </span>
                    ) : continueLearning.status === 'in_progress' ? (
                      <span className="text-primary flex items-center gap-1">
                        <PlayCircle className="h-3.5 w-3.5" /> In Progress
                      </span>
                    ) : (
                      <span className="text-slate-300">Ready to start</span>
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">
                {courseProgress.completedLessons} of {courseProgress.totalLessons} total course lessons ({courseProgress.percentage}%)
              </span>
              <button
                type="button"
                onClick={() => navigate(continueLearning.route)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primaryHover"
              >
                <span>Resume Lesson</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>

          {/* Real Database-Driven Stats */}
          <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-100">Learning Stats</h2>
                <span className="text-[10px] font-mono uppercase tracking-wider text-success font-semibold px-2 py-0.5 rounded border border-success/30 bg-success/10">
                  Live
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <p className="mt-2 text-xs text-slate-500">Lessons Completed</p>
                  <p className="text-lg font-black text-slate-100 font-mono">
                    {isLoading ? '...' : summary.lessonsCompleted}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                  <PlayCircle className="h-4 w-4 text-primary" />
                  <p className="mt-2 text-xs text-slate-500">In Progress</p>
                  <p className="text-lg font-black text-slate-100 font-mono">
                    {isLoading ? '...' : summary.lessonsInProgress}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <p className="mt-2 text-xs text-slate-500">Courses Started</p>
                  <p className="text-lg font-black text-slate-100 font-mono">
                    {isLoading ? '...' : summary.coursesStarted}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                  <Trophy className="h-4 w-4 text-success" />
                  <p className="mt-2 text-xs text-slate-500">Courses Completed</p>
                  <p className="text-lg font-black text-slate-100 font-mono">
                    {isLoading ? '...' : summary.coursesCompleted}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500 border-t border-slate-800 pt-3">
              Progress is synchronized with Supabase PostgreSQL.
            </p>
          </article>
        </section>

        {/* Learning Path Overview + Recent Activity */}
        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <article className="rounded-xl border border-slate-800 bg-slate-900/70">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-100">Learning Path</h2>
                <p className="text-sm text-slate-500">Compact overview of available and locked tracks.</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/roadmap')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-slate-100"
              >
                Roadmap
                <Map className="h-4 w-4" />
              </button>
            </div>
            <div className="divide-y divide-slate-800">
              {initialLearningTracks.map((track) => {
                const isPrimary = track.id === 'programming';
                const isAvailable = isPrimary || isAdmin;
                const isProg = isPrimary && courseProgress.status === 'in_progress';
                const isDone = isPrimary && courseProgress.status === 'completed';

                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => openTrack(track)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-100">{track.title}</p>
                      <p className="text-xs text-slate-500">
                        {isPrimary
                          ? `${courseProgress.completedLessons} of ${courseProgress.totalLessons} lessons completed (${courseProgress.percentage}%)`
                          : `${track.totalLessons} lessons`}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                        isDone
                          ? 'border-success/30 bg-success/10 text-success'
                          : isProg
                            ? 'border-primary/30 bg-primary/10 text-primary'
                            : isAvailable
                              ? 'border-slate-700 bg-slate-950 text-slate-300'
                              : 'border-slate-800 bg-slate-950 text-slate-500'
                      }`}
                    >
                      {isDone ? '✓ Completed' : isProg ? 'In Progress' : isAvailable ? 'Available' : 'Locked'}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>

          {/* Real Activity Log */}
          <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-lg font-bold text-slate-100">Recent Activity</h2>
            <div className="mt-4 space-y-3">
              {summary.lessonsCompleted > 0 ? (
                <div className="rounded-lg border border-success/30 bg-success/10 p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                    <p className="text-sm font-bold text-slate-100">Completed Lesson</p>
                  </div>
                  <p className="text-xs text-slate-300">
                    What is Programming? in Programming Foundations
                  </p>
                  <p className="text-[11px] font-mono text-slate-400 pt-1">
                    Recorded in Supabase
                  </p>
                </div>
              ) : summary.lessonsInProgress > 0 ? (
                <div className="rounded-lg border border-primary/30 bg-primary/10 p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <PlayCircle className="h-4 w-4 text-primary shrink-0" />
                    <p className="text-sm font-bold text-slate-100">In Progress</p>
                  </div>
                  <p className="text-xs text-slate-300">
                    What is Programming? in Programming Foundations
                  </p>
                </div>
              ) : (
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                  <p className="text-sm font-semibold text-slate-300">No saved activity yet.</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    Start with "What is Programming?" to record your first completed lesson.
                  </p>
                </div>
              )}
            </div>
          </article>
        </section>
      </main>

      <NoticeModal
        isOpen={modalState.isOpen}
        onClose={handleCloseNotice}
        title={modalState.title}
        targetStep={modalState.targetStep}
        description={modalState.description}
      />
    </div>
  );
};

export default AppPage;
