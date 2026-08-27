import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  Lightbulb,
  ListChecks,
  Lock,
  PlaySquare,
  RotateCcw,
  Target,
  Terminal,
  Zap,
} from 'lucide-react';
import { CodeExample } from '../components/lesson/CodeExample';
import { KnowledgeCheck } from '../components/lesson/KnowledgeCheck';
import { LessonVideo } from '../components/lesson/LessonVideo';
import { CodeWorkspace } from '../components/lesson/CodeWorkspace';
import { Breadcrumbs } from '../components/learning/Breadcrumbs';
import { LearningAppShell } from '../components/learning/LearningAppShell';
import { LearningUnavailable } from '../components/learning/LearningUnavailable';
import { LessonFooter } from '../components/learning/LessonFooter';
import { LessonTabs, type LessonTabId } from '../components/learning/LessonTabs';
import { NoticeModal } from '../components/ui/NoticeModal';
import { getCourseById, getModuleById } from '../data/courseData';
import { getLessonById } from '../data/lessonData';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';
import { canAccessTopic } from '../utils/courseAccess';
import { PageMeta } from '../components/seo/PageMeta';

export const LessonPage: React.FC = () => {
  const {
    courseId = 'programming-fundamentals',
    moduleId = 'programming-foundations',
    lessonId = 'what-is-programming',
  } = useParams<{
    courseId: string;
    moduleId: string;
    lessonId: string;
  }>();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { progressMap, startLesson, completeLesson, resetLessonProgress, isSaving } = useProgress();

  const [activeTab, setActiveTab] = useState<LessonTabId>('learn');
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  const [watchedSeconds, setWatchedSeconds] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(`codepath_lesson_watch_${lessonId}`);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>(() => {
    try {
      const saved = localStorage.getItem(`codepath_lesson_quiz_${lessonId}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const course = getCourseById(courseId);
  const moduleData = getModuleById(courseId, moduleId);
  const lesson = getLessonById(lessonId);
  const topic = moduleData?.topics.find((item) => item.id === lessonId);

  const nextTopic = useMemo(() => {
    if (!course || !moduleData) return undefined;
    const currentIndex = moduleData.topics.findIndex((item) => item.id === lessonId);
    if (currentIndex >= 0 && currentIndex < moduleData.topics.length - 1) {
      return { module: moduleData, topic: moduleData.topics[currentIndex + 1] };
    }

    const currentModuleIndex = course.modules.findIndex((item) => item.id === moduleData.id);
    const nextModule = course.modules[currentModuleIndex + 1];
    const firstTopic = nextModule?.topics[0];
    return nextModule && firstTopic ? { module: nextModule, topic: firstTopic } : undefined;
  }, [course, moduleData, lessonId]);

  const isValidLesson =
    Boolean(course && moduleData && lesson && topic && canAccessTopic(course, lessonId, progressMap, isAdmin)) &&
    lesson?.courseId === courseId &&
    lesson?.moduleId === moduleId;

  const isDevUser =
    user?.id === '00000000-0000-0000-0000-000000000001' ||
    user?.email === 'developer@codepath.local';

  useEffect(() => {
    setActiveQuestionIndex(0);
    setIsVideoPlaying(false);
    setCompletionError(null);
    try {
      const savedWatch = localStorage.getItem(`codepath_lesson_watch_${lessonId}`);
      const savedQuiz = localStorage.getItem(`codepath_lesson_quiz_${lessonId}`);
      setWatchedSeconds(savedWatch ? parseInt(savedWatch, 10) : 0);
      setQuizAnswers(savedQuiz ? JSON.parse(savedQuiz) : {});
    } catch {
      setWatchedSeconds(0);
      setQuizAnswers({});
    }
  }, [lessonId]);

  useEffect(() => {
    if (course && moduleData && lesson && isValidLesson) {
      startLesson(course.id, moduleData.id, lesson.id);
    }
  }, [course?.id, moduleData?.id, lesson?.id, isValidLesson, startLesson]);

  useEffect(() => {
    if (activeTab !== 'video' || !isVideoPlaying) return;

    const timer = setInterval(() => {
      setWatchedSeconds((prev) => {
        if (prev >= 60) return 60;
        const next = prev + 1;
        try {
          localStorage.setItem(`codepath_lesson_watch_${lessonId}`, String(next));
        } catch {
          // Ignore storage errors.
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeTab, isVideoPlaying, lessonId]);

  useEffect(() => {
    if (activeTab !== 'video') {
      setIsVideoPlaying(false);
    }
  }, [activeTab, lessonId]);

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

  if (!lesson || !isValidLesson) {
    return (
      <LearningUnavailable
        title="Lesson unavailable"
        description="This lesson is not available in the current module."
        backTo={`/courses/${course.id}/modules/${moduleData.id}`}
        backLabel="Back to module"
      />
    );
  }

  const correctQuizQuestionsCount = lesson.quiz.filter(
    (question, idx) => quizAnswers[idx] === question.correctOptionId
  ).length;
  const isLessonCompleted = progressMap[lesson.id]?.status === 'completed';
  const isQuizCompleted = correctQuizQuestionsCount === lesson.quiz.length;
  const isVideoCompleted = watchedSeconds >= 60;
  const isRequirementsMet = isVideoCompleted && isQuizCompleted;
  const activeQuestion = lesson.quiz[activeQuestionIndex] || lesson.quiz[0];

  const handleSelectQuizOption = (optionId: string) => {
    setQuizAnswers((prev) => {
      const next = { ...prev, [activeQuestionIndex]: optionId };
      try {
        localStorage.setItem(`codepath_lesson_quiz_${lessonId}`, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  };

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  const handleMarkComplete = async () => {
    if (isLessonCompleted || !isRequirementsMet) return;
    setCompletionError(null);

    const res = await completeLesson(course.id, moduleData.id, lesson.id);
    if (!res.success) {
      setCompletionError(res.error || "Couldn't save your progress. Please try again.");
    }
  };

  // Auto-mark complete when video (60s) + quiz (3/3) requirements are met
  useEffect(() => {
    if (isRequirementsMet && !isLessonCompleted && !isSaving) {
      void handleMarkComplete();
    }
  }, [isRequirementsMet, isLessonCompleted, isSaving]);

  const handleDevResetLesson = async () => {
    setWatchedSeconds(0);
    setQuizAnswers({});
    setCompletionError(null);
    await resetLessonProgress(lesson.id);
  };

  const handleDevFastForwardVideo = () => {
    setWatchedSeconds(60);
    try {
      localStorage.setItem(`codepath_lesson_watch_${lessonId}`, '60');
    } catch {
      // Ignore storage errors.
    }
  };

  const handleDevAutoPassQuiz = () => {
    const answers: Record<number, string> = {};
    lesson.quiz.forEach((question, idx) => {
      answers[idx] = question.correctOptionId;
    });
    setQuizAnswers(answers);
    try {
      localStorage.setItem(`codepath_lesson_quiz_${lessonId}`, JSON.stringify(answers));
    } catch {
      // Ignore storage errors.
    }
  };

  const handleNext = () => {
    if (nextTopic) {
      navigate(`/courses/${course.id}/modules/${nextTopic.module.id}/lessons/${nextTopic.topic.id}`);
      return;
    }
    navigate(`/courses/${course.id}`);
  };

  return (
    <LearningAppShell
      course={course}
      activeModuleId={moduleData.id}
      activeLessonId={lesson.id}
      title={lesson.title}
      resources={lesson.sources}
      video={lesson.video}
      videos={lesson.videos}
      onOpenNotice={handleOpenNotice}
      footer={
        <LessonFooter
          label={`Lesson ${lesson.order} of ${moduleData.topics.length}`}
          previousLabel="Back to module"
          nextLabel={nextTopic ? `Next: ${nextTopic.topic.title}` : 'Back to course'}
          onPrevious={() => navigate(`/courses/${course.id}/modules/${moduleData.id}`)}
          onNext={handleNext}
          nextDisabled={Boolean(nextTopic && !isLessonCompleted && !isRequirementsMet)}
        />
      }
    >
      <div className="mx-auto max-w-4xl space-y-4 pb-4">
        {/* Phase 4: Dynamic SEO metadata per lesson */}
        <PageMeta
          title={lesson.title}
          description={lesson.description}
          ogTitle={`${lesson.title} — ${lesson.moduleTitle} | CODEPATH`}
          ogDescription={`Learn ${lesson.title} in ${lesson.moduleTitle}. Watch English and Tamil video tutorials, read theory, and practice with code examples on CODEPATH.`}
        />
        <Breadcrumbs
          items={[
            { label: course.title, to: `/courses/${course.id}` },
            { label: moduleData.title, to: `/courses/${course.id}/modules/${moduleData.id}` },
            { label: lesson.title },
          ]}
        />

        {isDevUser && (
          <section className="rounded-xl border border-primary/40 bg-slate-950/90 p-3 shadow-sm">
            <div className="flex flex-col gap-3 text-xs font-mono sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center space-x-2">
                <Terminal className="h-4 w-4 shrink-0 text-primary" />
                <span className="font-bold text-slate-200">Dev Controls:</span>
                <span className="text-slate-400">
                  Video: {watchedSeconds}s/60s - Quiz: {correctQuizQuestionsCount}/{lesson.quiz.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDevFastForwardVideo}
                  className="flex cursor-pointer items-center gap-1 rounded border border-primary/40 bg-primary/20 px-2.5 py-1 font-semibold text-primary transition-colors hover:bg-primary/30"
                >
                  <Zap className="h-3 w-3" />
                  <span>+60s Video</span>
                </button>

                <button
                  type="button"
                  onClick={handleDevAutoPassQuiz}
                  className="flex cursor-pointer items-center gap-1 rounded border border-primary/40 bg-primary/20 px-2.5 py-1 font-semibold text-primary transition-colors hover:bg-primary/30"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Pass Quiz</span>
                </button>

                <button
                  type="button"
                  onClick={handleDevResetLesson}
                  className="flex cursor-pointer items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 font-semibold text-slate-300 transition-colors hover:bg-slate-800"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </section>
        )}

        <section className="rounded-xl border border-slate-800 bg-slate-900/70">
          <div className="p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Lesson {String(lesson.order).padStart(2, '0')} of {moduleData.topics.length}
                  </p>
                  {isLessonCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[11px] font-bold text-success">
                      <CheckCircle2 className="h-3 w-3" />
                      Completed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      In Progress
                    </span>
                  )}
                </div>
                <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-100">{lesson.title}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                  {lesson.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  {lesson.estimatedTime}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1">
                  <BookOpen className="h-3.5 w-3.5 text-success" />
                  {lesson.level}
                </span>
              </div>
            </div>
          </div>
          <LessonTabs activeTab={activeTab} onChange={setActiveTab} />
        </section>

        {activeTab === 'learn' && (
          <div className="grid gap-4">
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-start gap-3">
                <Target className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-100">What you'll learn</h2>
                  <ul className="mt-3 grid gap-2 text-sm text-slate-400 sm:grid-cols-2">
                    {lesson.objectives.map((objective) => (
                      <li key={objective} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {lesson.sections.slice(1, 5).map((section) => (
              <section key={section.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h2 className="text-lg font-bold text-slate-100">{section.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{section.summary}</p>
                    {section.body?.slice(1).map((line) => (
                      <p key={line} className="mt-2 text-sm leading-relaxed text-slate-400">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            ))}

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">Code Example</h2>
                  <p className="text-sm text-slate-500">Read it, predict the output, then compare.</p>
                </div>
                <Code2 className="h-5 w-5 text-primary" />
              </div>
              <CodeExample example={lesson.codeExample} />
            </section>

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-lg font-bold text-slate-100">Key Takeaways</h2>
              <ul className="mt-3 grid gap-2 text-sm text-slate-400">
                {lesson.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {activeTab === 'video' && (
          <div className="space-y-4">
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-start gap-3">
                <PlaySquare className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-100">{lesson.title} Video</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Select Tamil or English. Watch at least 1 minute to satisfy the video requirement.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="mx-auto max-w-[850px]">
                <LessonVideo
                  video={lesson.video}
                  videos={lesson.videos}
                  watchedSeconds={watchedSeconds}
                  isPlaying={isVideoPlaying}
                  onPlayStateChange={setIsVideoPlaying}
                />
              </div>
            </section>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="grid gap-4 md:grid-cols-2">
            {lesson.sections
              .filter((section) => section.body?.length)
              .map((section) => (
                <article key={section.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                  <h2 className="text-base font-bold text-slate-100">{section.title}</h2>
                  {section.body?.map((line) => (
                    <p key={line} className="mt-2 text-sm leading-relaxed text-slate-400">
                      {line}
                    </p>
                  ))}
                </article>
              ))}

            <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 md:col-span-2">
              <h2 className="text-base font-bold text-slate-100">Common Mistakes</h2>
              <ul className="mt-3 grid gap-2 text-sm text-slate-400">
                {lesson.commonMistakes.map((mistake) => (
                  <li key={mistake} className="flex gap-2">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        )}

        {activeTab === 'practice' && (
          <div className="space-y-4">
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-100">Knowledge Check</h2>
                    {isQuizCompleted ? (
                      <span className="rounded-full border border-success/30 bg-success/20 px-2.5 py-0.5 font-mono text-xs font-bold text-success">
                        Completed ({lesson.quiz.length}/{lesson.quiz.length})
                      </span>
                    ) : (
                      <span className="rounded-full border border-primary/30 bg-primary/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
                        {correctQuizQuestionsCount} of {lesson.quiz.length} Passed
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    Answer all questions correctly to satisfy the knowledge check requirement.
                  </p>
                </div>
                <ListChecks className="h-5 w-5 shrink-0 text-primary" />
              </div>

              <div className="mb-4 flex items-center gap-2 overflow-x-auto border-b border-slate-800 pb-3">
                {lesson.quiz.map((question, idx) => {
                  const isAnswered = Boolean(quizAnswers[idx]);
                  const isCorrect = quizAnswers[idx] === question.correctOptionId;
                  const isCurrent = activeQuestionIndex === idx;

                  return (
                    <button
                      key={question.question}
                      type="button"
                      onClick={() => setActiveQuestionIndex(idx)}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                        isCurrent
                          ? 'bg-primary text-surface shadow-sm'
                          : isCorrect
                            ? 'border border-success/30 bg-success/15 text-success'
                            : isAnswered
                              ? 'border border-error/30 bg-error/15 text-error'
                              : 'border border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span>Question {idx + 1}</span>
                      {isCorrect && <CheckCircle2 className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
              </div>

              <KnowledgeCheck
                key={activeQuestion.question}
                question={activeQuestion.question}
                options={activeQuestion.options}
                correctOptionId={activeQuestion.correctOptionId}
                correctFeedback={`Correct. ${activeQuestion.explanation}`}
                incorrectFeedback={`Not quite. ${activeQuestion.explanation}`}
                selectedOptionId={quizAnswers[activeQuestionIndex] || null}
                onSelectOption={handleSelectQuizOption}
              />

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveQuestionIndex((current) => Math.max(0, current - 1))}
                  disabled={activeQuestionIndex === 0}
                  className="cursor-pointer rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 disabled:cursor-not-allowed disabled:text-slate-600"
                >
                  Previous question
                </button>
                <button
                  type="button"
                  onClick={() => setActiveQuestionIndex((current) => Math.min(lesson.quiz.length - 1, current + 1))}
                  disabled={activeQuestionIndex === lesson.quiz.length - 1}
                  className="cursor-pointer rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 disabled:cursor-not-allowed disabled:text-slate-600"
                >
                  Next question
                </button>
              </div>
            </section>

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-xl font-bold text-slate-100">Practice Tasks</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {lesson.practice.map((task) => (
                  <article key={task.title} className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-primary">
                      {task.difficulty} task
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-slate-100">{task.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{task.prompt}</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-500">
                      {task.checklist.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {lesson.dailyCoding && (
              <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      Daily Coding Connection
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-100">{lesson.dailyCoding.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {lesson.dailyCoding.reason}
                    </p>
                  </div>
                  <a
                    href={lesson.dailyCoding.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/20"
                  >
                    Open Practice
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </section>
            )}
          </div>
        )}

        {/* Phase 3: In-Browser Code Workspace (Monaco + Pyodide) */}
        {activeTab === 'workspace' && (
          <div className="space-y-4">
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-start gap-3">
                <Code2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-100">Code Workspace</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Write and run code directly in your browser. JavaScript runs instantly in a sandbox;
                    Python runs via WebAssembly (Pyodide) — no installation needed.
                  </p>
                </div>
              </div>
            </section>
            <CodeWorkspace
              initialCode={lesson.codeExample.code}
              defaultLanguage={lesson.codeExample.language === 'python' ? 'python' : 'javascript'}
            />
          </div>
        )}

        <section aria-label="Lesson completion action" className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          {isLessonCompleted ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-success/30 bg-success/10 text-success">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">Lesson Completed</h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Your learning progress remains saved and synced.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-900 hover:text-slate-100"
              >
                {nextTopic ? 'Next lesson' : 'Course overview'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Lesson Completion Requirements
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-slate-100">
                    Complete Lesson: {lesson.title}
                  </h3>
                  <p className="mt-1 max-w-xl text-xs text-slate-400">
                    Watch the video for at least 1 minute and pass the knowledge check quiz.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleMarkComplete}
                  disabled={!isRequirementsMet || isSaving}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all ${
                    isRequirementsMet
                      ? 'cursor-pointer bg-success text-surface hover:bg-success/90'
                      : 'cursor-not-allowed border border-slate-700/60 bg-slate-800 text-slate-500'
                  }`}
                  aria-busy={isSaving}
                >
                  {isSaving ? (
                    <>
                      <span className="h-4 w-4 rounded-full border-2 border-surface border-t-transparent" />
                      <span>Saving...</span>
                    </>
                  ) : isRequirementsMet ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Mark Lesson Complete</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      <span>Complete Prerequisites</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid gap-3 border-t border-slate-800/80 pt-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('video')}
                  className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left ${
                    isVideoCompleted
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-slate-800 bg-slate-950/80 text-slate-400'
                  }`}
                >
                  <span>
                    <span className="block text-xs font-bold text-slate-200">1. Watch Video Lesson</span>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-400">
                      {Math.min(watchedSeconds, 60)}s / 60s watched
                    </span>
                  </span>
                  {isVideoCompleted && <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('practice')}
                  className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left ${
                    isQuizCompleted
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-slate-800 bg-slate-950/80 text-slate-400'
                  }`}
                >
                  <span>
                    <span className="block text-xs font-bold text-slate-200">2. Knowledge Check</span>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-400">
                      {correctQuizQuestionsCount}/{lesson.quiz.length} answered correctly
                    </span>
                  </span>
                  {isQuizCompleted && <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />}
                </button>
              </div>
            </div>
          )}

          {completionError && (
            <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-error/40 bg-error/10 p-3 text-xs text-error">
              <span>{completionError}</span>
              <button type="button" onClick={handleMarkComplete} className="cursor-pointer font-bold underline">
                Retry
              </button>
            </div>
          )}
        </section>
      </div>

      <NoticeModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        targetStep={modalState.targetStep}
        description={modalState.description}
      />
    </LearningAppShell>
  );
};

export default LessonPage;
