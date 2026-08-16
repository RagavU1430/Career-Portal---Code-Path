import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  FileCode2,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Lock,
  PlaySquare,
  RotateCcw,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { CodeExample } from '../components/lesson/CodeExample';
import { KnowledgeCheck } from '../components/lesson/KnowledgeCheck';
import { LessonVideo } from '../components/lesson/LessonVideo';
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

const knowledgeChecks = [
  {
    question: 'What is programming?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'A. Designing computer hardware' },
      { id: 'b', label: 'B. Creating instructions that tell computers what to do' },
      { id: 'c', label: 'C. Installing software' },
      { id: 'd', label: 'D. Browsing the internet' },
    ],
    correctFeedback:
      'Correct. Programming means creating instructions a computer or software system can process.',
    incorrectFeedback: 'Not quite. Focus on the idea of giving precise instructions.',
  },
  {
    question: 'What is the difference between an algorithm and a program?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'A. They are exactly the same.' },
      {
        id: 'b',
        label: 'B. An algorithm describes solution steps, while a program implements those steps in code.',
      },
      { id: 'c', label: 'C. A program is always written on paper.' },
      { id: 'd', label: 'D. Algorithms only work in Python.' },
    ],
    correctFeedback:
      'Correct. The algorithm is the logic; the program is that logic expressed in code.',
    incorrectFeedback: 'Not quite. Separate the solution idea from the coded implementation.',
  },
  {
    question: 'Which of these is a programming language?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'A. Python' },
      { id: 'b', label: 'B. Keyboard' },
      { id: 'c', label: 'C. Monitor' },
      { id: 'd', label: 'D. Browser' },
    ],
    correctFeedback: 'Correct. Python is a programming language.',
    incorrectFeedback: 'Not quite. Look for the option used to write computer instructions.',
  },
];

const practiceExercises = [
  'Write the steps for making a cup of tea.',
  'Write an algorithm for finding the larger of two numbers.',
  'Choose a daily activity and describe it as precise instructions.',
  'Explain in your own words: What is programming?',
];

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
  const { user } = useAuth();
  const { progressMap, startLesson, completeLesson, resetLessonProgress, isSaving } = useProgress();

  const isDevUser =
    user?.id === '00000000-0000-0000-0000-000000000001' ||
    user?.email === 'developer@codepath.local';

  const [activeTab, setActiveTab] = useState<LessonTabId>('learn');
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  // Track video watch time in seconds
  const [watchedSeconds, setWatchedSeconds] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(`codepath_lesson_watch_${lessonId}`);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Track quiz question answers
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
  const isValidLesson =
    Boolean(course && moduleData && lesson && topic?.status === 'available') &&
    lesson?.courseId === courseId &&
    lesson?.moduleId === moduleId;

  // Automatically register lesson start in progress system upon mounting
  useEffect(() => {
    if (course && moduleData && lesson && isValidLesson) {
      startLesson(course.id, moduleData.id, lesson.id);
    }
  }, [course?.id, moduleData?.id, lesson?.id, isValidLesson, startLesson]);

  // Video watch timer: increments while user is on the video tab
  useEffect(() => {
    if (activeTab !== 'video') return;

    const timer = setInterval(() => {
      setWatchedSeconds((prev) => {
        const next = prev + 1;
        try {
          localStorage.setItem(`codepath_lesson_watch_${lessonId}`, String(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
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

  const isLessonCompleted = progressMap[lesson.id]?.status === 'completed';

  // Completion requirements calculations
  const correctQuizQuestionsCount = knowledgeChecks.filter(
    (q, idx) => quizAnswers[idx] === q.correctOptionId
  ).length;
  const isQuizCompleted = correctQuizQuestionsCount === knowledgeChecks.length;
  const isVideoCompleted = watchedSeconds >= 60;
  const isRequirementsMet = isVideoCompleted && isQuizCompleted;

  const handleSelectQuizOption = (optionId: string) => {
    setQuizAnswers((prev) => {
      const next = { ...prev, [activeQuestionIndex]: optionId };
      try {
        localStorage.setItem(`codepath_lesson_quiz_${lessonId}`, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  const handleCloseNotice = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleMarkComplete = async () => {
    if (isLessonCompleted || !isRequirementsMet) return;
    setCompletionError(null);

    const res = await completeLesson(course.id, moduleData.id, lesson.id);
    if (!res.success) {
      setCompletionError(res.error || "Couldn't save your progress. Please try again.");
    }
  };

  // Developer Quick Test Helpers (available only for developer ID)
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
      // Ignore
    }
  };

  const handleDevAutoPassQuiz = () => {
    const answers: Record<number, string> = {};
    knowledgeChecks.forEach((q, idx) => {
      answers[idx] = q.correctOptionId;
    });
    setQuizAnswers(answers);
    try {
      localStorage.setItem(`codepath_lesson_quiz_${lessonId}`, JSON.stringify(answers));
    } catch {
      // Ignore
    }
  };

  const activeQuestion = knowledgeChecks[activeQuestionIndex];

  return (
    <LearningAppShell
      course={course}
      activeModuleId={moduleData.id}
      activeLessonId={lesson.id}
      title={lesson.title}
      resources={lesson.sources}
      video={lesson.video}
      onOpenNotice={handleOpenNotice}
      footer={
        <LessonFooter
          label={`Lesson ${lesson.order} of ${moduleData.topics.length}`}
          previousLabel="Back to module"
          nextLabel={isLessonCompleted ? 'Next' : 'Next'}
          onPrevious={() => navigate(`/courses/${course.id}/modules/${moduleData.id}`)}
          onNext={() =>
            handleOpenNotice(
              'How Programs Work is coming soon',
              'Future lesson',
              'Lesson 2 (How Programs Work) is currently in development. You have completed the first available lesson!'
            )
          }
        />
      }
    >
      <div className="mx-auto max-w-4xl space-y-4 pb-4">
        <Breadcrumbs
          items={[
            { label: course.title, to: `/courses/${course.id}` },
            { label: moduleData.title, to: `/courses/${course.id}/modules/${moduleData.id}` },
            { label: lesson.title },
          ]}
        />

        {/* Developer Quick-Test Bar (Visible exclusively for Developer ID) */}
        {isDevUser && (
          <section className="rounded-xl border border-primary/40 bg-slate-950/90 p-3 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-mono">
              <div className="flex items-center space-x-2">
                <Terminal className="h-4 w-4 text-primary shrink-0" />
                <span className="font-bold text-slate-200">Dev Controls (developer@codepath.local):</span>
                <span className="text-slate-400">
                  Video: {watchedSeconds}s/60s • Quiz: {correctQuizQuestionsCount}/3
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDevFastForwardVideo}
                  className="px-2.5 py-1 rounded bg-primary/20 hover:bg-primary/30 text-primary border border-primary/40 transition-colors font-semibold cursor-pointer flex items-center gap-1"
                >
                  <Zap className="h-3 w-3" />
                  <span>+60s Video</span>
                </button>

                <button
                  type="button"
                  onClick={handleDevAutoPassQuiz}
                  className="px-2.5 py-1 rounded bg-primary/20 hover:bg-primary/30 text-primary border border-primary/40 transition-colors font-semibold cursor-pointer flex items-center gap-1"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Pass Quiz</span>
                </button>

                <button
                  type="button"
                  onClick={handleDevResetLesson}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 transition-colors font-semibold cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset / Refresh</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Lesson Header Card */}
        <section className="rounded-xl border border-slate-800 bg-slate-900/70">
          <div className="p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Lesson {String(lesson.order).padStart(2, '0')} of {moduleData.topics.length}
                  </p>
                  {isLessonCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[11px] font-mono font-bold text-success">
                      <CheckCircle2 className="h-3 w-3" />
                      Completed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] font-mono text-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      In Progress
                    </span>
                  )}
                </div>
                <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-100">
                  {lesson.title}
                </h1>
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

        {/* Learn Tab Content */}
        {activeTab === 'learn' && (
          <div className="grid gap-4">
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-start gap-3">
                <Lightbulb className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-100">What is programming?</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Programming is the process of creating clear instructions that tell a
                    computer or software system what to do.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    The important skill is not memorizing code. It is learning how to turn a
                    human problem into steps a computer can follow.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-lg font-bold text-slate-100">See the flow</h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-5">
                {['Human Problem', 'Instructions', 'Program', 'Computer', 'Result'].map((step, index) => (
                  <div key={step} className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-center">
                    <span className="font-mono text-xs text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-100">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-4">
                <h3 className="text-sm font-bold text-slate-100">Example: making tea</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Boil water, add tea, add milk, add sugar, serve. A computer needs the same
                  kind of precision, written in a language and structure it can process.
                </p>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <FileCode2 className="h-5 w-5 text-success" />
                <h2 className="mt-3 text-lg font-bold text-slate-100">Algorithm vs program</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  An algorithm is the step-by-step solution logic. A program is that logic
                  implemented using a programming language.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <HelpCircle className="h-5 w-5 text-primary" />
                <h2 className="mt-3 text-lg font-bold text-slate-100">Think about it</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  If you can explain the steps before writing code, you are already thinking
                  like a programmer.
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">Python example</h2>
                  <p className="text-sm text-slate-500">Read it. Copy it if useful. Do not execute it here.</p>
                </div>
                <Code2 className="h-5 w-5 text-primary" />
              </div>
              <CodeExample />
            </section>
          </div>
        )}

        {/* Video Tab Content */}
        {activeTab === 'video' && lesson.video && (
          <div className="space-y-4">
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-start gap-3">
                <PlaySquare className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h2 className="text-xl font-bold text-slate-100">What is Programming?</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Watch this lesson video (at least 1 minute) to satisfy the completion requirement.
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-4">
                <h3 className="text-sm font-bold text-slate-100">What to watch for</h3>
                <ul className="mt-3 grid gap-2 text-sm text-slate-400 sm:grid-cols-2">
                  {[
                    'What programming means',
                    'How instructions become programs',
                    'What programming languages do',
                    'Difference between algorithm and program',
                  ].map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="mx-auto max-w-[850px]">
                <LessonVideo video={lesson.video} watchedSeconds={watchedSeconds} />
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Source: {lesson.video.channel}. Recommended starting timestamp:{' '}
                {lesson.video.recommendedTimestamp}.
              </p>
            </section>
          </div>
        )}

        {/* Notes Tab Content */}
        {activeTab === 'notes' && (
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ['What is Programming?', 'Creating organized instructions that tell a computer or software system what to do.'],
              ['Program', 'A collection of instructions designed to perform a task, such as a calculator, website, app, or game.'],
              ['Algorithm', 'A step-by-step method for solving a problem before or while writing code.'],
              ['Programming Language', 'A structured way for humans to express instructions computers can process through language tools.'],
              ['Key Difference', 'Algorithm = logic. Program = implementation of that logic in code.'],
              ['CODEPATH Tip', 'Understand the problem, the steps, and why the code works before trying to memorize syntax.'],
            ].map(([title, description]) => (
              <article key={title} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <h2 className="text-base font-bold text-slate-100">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
              </article>
            ))}
            <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 md:col-span-2">
              <h2 className="text-base font-bold text-slate-100">Sources used</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                These notes summarize MDN Web Docs, Python Documentation, and the linked
                freeCodeCamp video in original CODEPATH wording. Open the Resources drawer
                for the official links.
              </p>
            </article>
          </div>
        )}

        {/* Practice Tab Content */}
        {activeTab === 'practice' && (
          <div className="space-y-4">
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-100">Knowledge Check</h2>
                    {isQuizCompleted ? (
                      <span className="rounded-full bg-success/20 px-2.5 py-0.5 text-xs font-mono font-bold text-success border border-success/30">
                        ✓ Completed (3/3)
                      </span>
                    ) : (
                      <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-mono font-semibold text-primary border border-primary/30">
                        {correctQuizQuestionsCount} of {knowledgeChecks.length} Passed
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 mt-1">
                    Answer all 3 questions correctly to satisfy the Knowledge Check requirement.
                  </p>
                </div>
                <ListChecks className="h-5 w-5 text-primary shrink-0" />
              </div>

              {/* Question Navigation Tabs */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800 overflow-x-auto">
                {knowledgeChecks.map((q, idx) => {
                  const isAnswered = Boolean(quizAnswers[idx]);
                  const isCorrect = quizAnswers[idx] === q.correctOptionId;
                  const isCurrent = activeQuestionIndex === idx;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveQuestionIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        isCurrent
                          ? 'bg-primary text-surface font-bold shadow-sm'
                          : isCorrect
                            ? 'bg-success/15 border border-success/30 text-success'
                            : isAnswered
                              ? 'bg-error/15 border border-error/30 text-error'
                              : 'bg-slate-950 border border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span>Question {idx + 1}</span>
                      {isCorrect && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>

              <KnowledgeCheck
                key={activeQuestion.question}
                question={activeQuestion.question}
                options={activeQuestion.options}
                correctOptionId={activeQuestion.correctOptionId}
                correctFeedback={activeQuestion.correctFeedback}
                incorrectFeedback={activeQuestion.incorrectFeedback}
                selectedOptionId={quizAnswers[activeQuestionIndex] || null}
                onSelectOption={handleSelectQuizOption}
              />

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveQuestionIndex((current) => Math.max(0, current - 1))}
                  disabled={activeQuestionIndex === 0}
                  className="rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 disabled:cursor-not-allowed disabled:text-slate-600 cursor-pointer"
                >
                  Previous question
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveQuestionIndex((current) =>
                      Math.min(knowledgeChecks.length - 1, current + 1)
                    )
                  }
                  disabled={activeQuestionIndex === knowledgeChecks.length - 1}
                  className="rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-900 disabled:cursor-not-allowed disabled:text-slate-600 cursor-pointer"
                >
                  Next question
                </button>
              </div>
            </section>

            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-xl font-bold text-slate-100">Mini Exercise</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {practiceExercises.map((exercise, index) => (
                  <div key={exercise} className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                    <p className="font-mono text-xs text-primary">Exercise {index + 1}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{exercise}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Step 7 Completion Section: Always Accessible at bottom */}
        <section
          aria-label="Lesson completion action"
          className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
        >
          {isLessonCompleted ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-success/30 bg-success/10 text-success">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">✓ Lesson Completed</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Your learning progress is saved and synced across devices.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-success/30 bg-slate-950 px-3 py-2 text-xs font-mono font-bold text-success">
                  <CheckCircle2 className="h-4 w-4" />
                  Completed
                </span>
                <button
                  type="button"
                  onClick={() => navigate(`/courses/${course.id}/modules/${moduleData.id}`)}
                  className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-900 hover:text-slate-100 cursor-pointer"
                >
                  Module overview
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Lesson Completion Requirements
                  </p>
                  <h3 className="text-base font-bold text-slate-100 mt-0.5">
                    Complete Lesson: {lesson.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl">
                    To mark this lesson complete, watch the video lesson for at least 1 minute and pass the Knowledge Check quiz.
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleMarkComplete}
                    disabled={!isRequirementsMet || isSaving}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all ${
                      isRequirementsMet
                        ? 'bg-success text-surface hover:bg-success/90 cursor-pointer shadow-[0_4px_20px_rgba(101,122,75,0.3)] animate-pulse'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/60'
                    }`}
                    aria-busy={isSaving}
                  >
                    {isSaving ? (
                      <>
                        <span className="h-4 w-4 rounded-full border-2 border-surface border-t-transparent animate-spin" />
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
                        <span>Locked • Complete Prerequisites</span>
                      </>
                    )}
                  </button>
                  {!isRequirementsMet && (
                    <span className="text-[11px] font-mono text-slate-500">
                      2 of 2 prerequisites required
                    </span>
                  )}
                </div>
              </div>

              {/* Requirement Checkpoints List */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
                {/* Prerequisite 1: 1-Minute Video Watch */}
                <div
                  className={`rounded-xl border p-3.5 flex items-start justify-between gap-3 ${
                    isVideoCompleted
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-slate-800 bg-slate-950/80 text-slate-400'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {isVideoCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    ) : (
                      <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5 animate-pulse" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-200">
                          1. Watch Video Lesson
                        </span>
                        {isVideoCompleted ? (
                          <span className="text-[10px] font-mono text-success font-bold">
                            ✓ 60s / 60s
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-primary font-semibold">
                            {Math.min(watchedSeconds, 60)}s / 60s
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                        {isVideoCompleted
                          ? '1 minute video requirement completed.'
                          : 'Watch video for at least 1 min in the Video tab.'}
                      </p>
                    </div>
                  </div>

                  {!isVideoCompleted && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('video')}
                      className="shrink-0 px-2.5 py-1 rounded-md bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 text-[11px] font-mono font-bold cursor-pointer"
                    >
                      Watch Video
                    </button>
                  )}
                </div>

                {/* Prerequisite 2: Knowledge Check */}
                <div
                  className={`rounded-xl border p-3.5 flex items-start justify-between gap-3 ${
                    isQuizCompleted
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-slate-800 bg-slate-950/80 text-slate-400'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {isQuizCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    ) : (
                      <ListChecks className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-200">
                          2. Knowledge Check
                        </span>
                        {isQuizCompleted ? (
                          <span className="text-[10px] font-mono text-success font-bold">
                            ✓ {knowledgeChecks.length}/{knowledgeChecks.length} Passed
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-primary font-semibold">
                            {correctQuizQuestionsCount}/{knowledgeChecks.length} Passed
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                        {isQuizCompleted
                          ? 'All 3 quiz questions answered correctly.'
                          : 'Answer all 3 questions in the Practice tab.'}
                      </p>
                    </div>
                  </div>

                  {!isQuizCompleted && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('practice')}
                      className="shrink-0 px-2.5 py-1 rounded-md bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 text-[11px] font-mono font-bold cursor-pointer"
                    >
                      Take Quiz
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {completionError && (
            <div className="mt-4 rounded-lg border border-error/40 bg-error/10 p-3 text-xs text-error flex items-center justify-between gap-2">
              <span>{completionError}</span>
              <button
                type="button"
                onClick={handleMarkComplete}
                className="underline font-bold hover:text-slate-100 cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}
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

export default LessonPage;
