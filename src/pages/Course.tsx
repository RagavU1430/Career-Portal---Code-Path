import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Lock, Signal, Timer, Trophy } from 'lucide-react';
import { Breadcrumbs } from '../components/learning/Breadcrumbs';
import { LearningAppShell } from '../components/learning/LearningAppShell';
import { LearningUnavailable } from '../components/learning/LearningUnavailable';
import { NoticeModal } from '../components/ui/NoticeModal';
import { getCourseById } from '../data/courseData';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';
import { canAccessCourse, canAccessModule } from '../utils/courseAccess';
import type { Module } from '../types/course';

export const CoursePage: React.FC = () => {
  const { courseId = 'programming-fundamentals' } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { progressMap, getCourseProgressById, getModuleProgressById, continueLearning, isLoading } = useProgress();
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

  if (!canAccessCourse(course, progressMap, isAdmin)) {
    return (
      <LearningUnavailable
        title="Course locked"
        description="Complete the prerequisite course to unlock this learning track."
        backTo="/app"
        backLabel="Back to dashboard"
      />
    );
  }

  const courseProgress = getCourseProgressById(course.id);

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  const handleCloseNotice = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const openModule = (module: Module) => {
    if (canAccessModule(course, module.id, progressMap, isAdmin)) {
      navigate(`/courses/${course.id}/modules/${module.id}`);
      return;
    }

    handleOpenNotice(
      `${module.title} is locked`,
      'Upcoming module',
      'This module unlocks after completing prerequisite foundational content.'
    );
  };

  const handleMainCTA = () => {
    navigate(continueLearning.route);
  };

  const isCourseDone = courseProgress.status === 'completed';
  const isCourseStarted = courseProgress.completedLessons > 0 || courseProgress.inProgressLessons > 0;

  return (
    <LearningAppShell
      course={course}
      title={course.title}
      onOpenNotice={handleOpenNotice}
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <Breadcrumbs items={[{ label: course.title }]} />

        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0 max-w-3xl">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Course
                </p>
                {isCourseDone ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[11px] font-mono font-bold text-success">
                    <CheckCircle2 className="h-3 w-3" />
                    Completed
                  </span>
                ) : isCourseStarted ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] font-mono text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    In Progress
                  </span>
                ) : null}
              </div>
              <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-100">
                {course.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {course.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={handleMainCTA}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-surface hover:bg-primaryHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {isCourseDone ? 'Review Course' : isCourseStarted ? 'Continue Learning' : 'Start Course'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <Signal className="h-4 w-4 text-success" />
              <p className="mt-2 text-xs text-slate-500">Level</p>
              <p className="text-sm font-semibold text-slate-100">{course.level}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <Clock className="h-4 w-4 text-primary" />
              <p className="mt-2 text-xs text-slate-500">Estimated time</p>
              <p className="text-sm font-semibold text-slate-100">{course.estimatedTime}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <BookOpen className="h-4 w-4 text-primary" />
              <p className="mt-2 text-xs text-slate-500">Curriculum</p>
              <p className="text-sm font-semibold text-slate-100">{course.modules.length} modules</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <p className="mt-2 text-xs text-slate-500">Progress</p>
              <p className="text-sm font-semibold text-slate-100 font-mono">
                {isLoading ? '...' : `${courseProgress.completedLessons} of ${courseProgress.totalLessons} (${courseProgress.percentage}%)`}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          {!isLoading && (
            <div className="mt-4 space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Overall Course Completion</span>
                <span className="font-mono text-primary font-semibold">{courseProgress.percentage}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-950 border border-slate-800">
                <div
                  className="h-full bg-primary transition-all duration-500 rounded-full"
                  style={{ width: `${courseProgress.percentage}%` }}
                />
              </div>
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/70">
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100">Modules</h2>
              <p className="text-sm text-slate-500">Short, focused sections of the course.</p>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {courseProgress.completedLessons} of {courseProgress.totalLessons} lessons completed
            </span>
          </div>

          <div className="divide-y divide-slate-800">
            {course.modules.map((module) => {
              const modProgress = getModuleProgressById(course.id, module.id);
              const isAvailable = canAccessModule(course, module.id, progressMap, isAdmin);
              const isModCompleted = modProgress.status === 'completed';
              const isModInProgress = modProgress.completedLessons > 0 || modProgress.inProgressLessons > 0;

              return (
                <button
                  key={module.id}
                  type="button"
                  onClick={() => openModule(module)}
                  className="flex w-full flex-col gap-3 px-5 py-4 text-left hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                        isModCompleted
                          ? 'border-success/30 bg-success/10 text-success'
                          : isAvailable
                            ? 'border-primary/30 bg-primary/10 text-primary'
                            : 'border-slate-800 bg-slate-950 text-slate-500'
                      }`}
                    >
                      {isModCompleted ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : isAvailable ? (
                        String(module.order).padStart(2, '0')
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-base font-bold text-slate-100">{module.title}</h3>
                        {isModCompleted && (
                          <span className="text-[10px] font-mono text-success font-semibold">
                            ✓ Done
                          </span>
                        )}
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-500">
                        {module.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <BookOpen className="h-3.5 w-3.5" />
                      {modProgress.completedLessons} / {module.topics.length} lessons
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Timer className="h-3.5 w-3.5" />
                      {module.estimatedTime}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-1 font-semibold ${
                        isModCompleted
                          ? 'border-success/30 bg-success/10 text-success'
                          : isModInProgress
                            ? 'border-primary/30 bg-primary/10 text-primary'
                            : isAvailable
                              ? 'border-slate-700 bg-slate-950 text-slate-300'
                              : 'border-slate-800 bg-slate-950 text-slate-500'
                      }`}
                    >
                      {isModCompleted
                        ? '✓ Completed'
                        : isModInProgress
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

export default CoursePage;
