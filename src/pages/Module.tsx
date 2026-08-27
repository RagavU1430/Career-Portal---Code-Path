import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Circle, Clock, Lock, PlayCircle, Target } from 'lucide-react';
import { Breadcrumbs } from '../components/learning/Breadcrumbs';
import { LearningAppShell } from '../components/learning/LearningAppShell';
import { LearningUnavailable } from '../components/learning/LearningUnavailable';
import { NoticeModal } from '../components/ui/NoticeModal';
import { getCourseById, getModuleById } from '../data/courseData';
import { getLessonById } from '../data/lessonData';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';
import { canAccessModule, canAccessTopic, getFirstAccessibleTopic } from '../utils/courseAccess';
import type { Topic } from '../types/course';

export const ModulePage: React.FC = () => {
  const { courseId = 'programming-fundamentals', moduleId = 'programming-foundations' } =
    useParams<{ courseId: string; moduleId: string }>();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { progressMap, getModuleProgressById, isLoading } = useProgress();
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  const course = getCourseById(courseId);
  if (!course) {
    return (
      <LearningUnavailable
        title="Course unavailable"
        description="This course ID does not match the current CODEPATH curriculum."
        backTo="/app"
        backLabel="Back to dashboard"
      />
    );
  }

  const moduleData = getModuleById(course.id, moduleId);
  if (!moduleData) {
    return (
      <LearningUnavailable
        title="Module unavailable"
        description="This module ID does not belong to the selected course."
        backTo={`/courses/${course.id}`}
        backLabel="Back to course"
      />
    );
  }

  if (!canAccessModule(course, moduleData.id, progressMap, isAdmin)) {
    return (
      <LearningUnavailable
        title="Module locked"
        description="Complete the previous lessons to unlock this module."
        backTo={`/courses/${course.id}`}
        backLabel="Back to course"
      />
    );
  }

  const moduleProgress = getModuleProgressById(course.id, moduleData.id);

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  const handleCloseNotice = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const openTopic = (topic: Topic) => {
    const targetLesson = getLessonById(topic.id);
    if (
      canAccessTopic(course, topic.id, progressMap, isAdmin) &&
      targetLesson?.courseId === course.id &&
      targetLesson.moduleId === moduleData.id
    ) {
      navigate(`/courses/${course.id}/modules/${moduleData.id}/lessons/${topic.id}`);
      return;
    }

    handleOpenNotice(
      `${topic.title} is locked`,
      'Complete the previous lesson',
      'Lessons unlock in order after the previous lesson is completed.'
    );
  };

  const firstAvailableTopic =
    moduleData.topics.find(
      (topic) =>
        progressMap[topic.id]?.status !== 'completed' &&
        canAccessTopic(course, topic.id, progressMap, isAdmin)
    ) || getFirstAccessibleTopic(course, moduleData, progressMap, isAdmin);

  const isModuleDone = moduleProgress.status === 'completed';
  const isModuleStarted = moduleProgress.completedLessons > 0 || moduleProgress.inProgressLessons > 0;

  return (
    <LearningAppShell
      course={course}
      activeModuleId={moduleData.id}
      title={moduleData.title}
      onOpenNotice={handleOpenNotice}
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <Breadcrumbs
          items={[
            { label: course.title, to: `/courses/${course.id}` },
            { label: moduleData.title },
          ]}
        />

        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0 max-w-3xl">
              <button
                type="button"
                onClick={() => navigate(`/courses/${course.id}`)}
                className="mb-3 inline-flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to course
              </button>
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Module {String(moduleData.order).padStart(2, '0')}
                </p>
                {isModuleDone ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[11px] font-mono font-bold text-success">
                    <CheckCircle2 className="h-3 w-3" />
                    Completed
                  </span>
                ) : isModuleStarted ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] font-mono text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    In Progress
                  </span>
                ) : null}
              </div>
              <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-100">
                {moduleData.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {moduleData.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => firstAvailableTopic && openTopic(firstAvailableTopic)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-surface hover:bg-primaryHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {isModuleDone ? 'Review Module' : isModuleStarted ? 'Continue Module' : 'Start Module'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <Clock className="h-4 w-4 text-primary" />
              <p className="mt-2 text-xs text-slate-500">Estimated time</p>
              <p className="text-sm font-semibold text-slate-100">{moduleData.estimatedTime}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <BookOpen className="h-4 w-4 text-primary" />
              <p className="mt-2 text-xs text-slate-500">Lessons</p>
              <p className="text-sm font-semibold text-slate-100">{moduleData.topics.length} lessons</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <p className="mt-2 text-xs text-slate-500">Progress</p>
              <p className="text-sm font-semibold text-slate-100 font-mono">
                {isLoading ? '...' : `${moduleProgress.completedLessons} of ${moduleProgress.totalLessons} (${moduleProgress.percentage}%)`}
              </p>
            </div>
          </div>

          {/* Module Progress Bar */}
          {!isLoading && (
            <div className="mt-4 space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Module Progress</span>
                <span className="font-mono text-primary font-semibold">{moduleProgress.percentage}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-950 border border-slate-800">
                <div
                  className="h-full bg-primary transition-all duration-500 rounded-full"
                  style={{ width: `${moduleProgress.percentage}%` }}
                />
              </div>
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/70">
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100">Lessons</h2>
              <p className="text-sm text-slate-500">Compact lessons designed for Learn, Watch, Practice.</p>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {moduleProgress.completedLessons} of {moduleData.topics.length} lessons completed
            </span>
          </div>

          <div className="divide-y divide-slate-800">
            {moduleData.topics.map((topic) => {
              const record = progressMap[topic.id];
              const isCompleted = record?.status === 'completed';
              const isInProgress = record?.status === 'in_progress';
              const isAvailable = canAccessTopic(course, topic.id, progressMap, isAdmin);

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => openTopic(topic)}
                  className="flex w-full flex-col gap-3 px-5 py-3.5 text-left hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                        isCompleted
                          ? 'border-success/30 bg-success/10 text-success'
                          : isAvailable
                            ? 'border-primary/30 bg-primary/10 text-primary'
                            : 'border-slate-800 bg-slate-950 text-slate-500'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : isAvailable ? (
                        String(topic.order).padStart(2, '0')
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-100">{topic.title}</h3>
                      <p className="mt-1 line-clamp-1 text-sm text-slate-500">{topic.description}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs text-slate-500">
                    <span>{topic.estimatedTime}</span>
                    <span
                      className={`rounded-full border px-2 py-1 font-semibold ${
                        isCompleted
                          ? 'border-success/30 bg-success/10 text-success'
                          : isInProgress
                            ? 'border-primary/30 bg-primary/10 text-primary'
                            : isAvailable
                              ? 'border-slate-700 bg-slate-950 text-slate-300'
                              : 'border-slate-800 bg-slate-950 text-slate-500'
                      }`}
                    >
                      {isCompleted
                        ? '✓ Completed'
                        : isInProgress
                          ? 'In Progress'
                          : isAvailable
                            ? 'Available'
                            : 'Locked'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <details className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-slate-100">
            <Target className="h-4 w-4 text-primary" />
            Module objectives
          </summary>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {moduleData.objectives.map((objective) => (
              <li key={objective} className="text-sm leading-relaxed text-slate-400">
                {objective}
              </li>
            ))}
          </ul>
        </details>
      </div>

      <NoticeModal
        isOpen={modalState.isOpen}
        onClose={handleCloseNotice}
        title={modalState.title}
        targetStep={modalState.targetStep}
        description={modalState.description}
      />
    </LearningAppShell>
  );
};

export default ModulePage;
