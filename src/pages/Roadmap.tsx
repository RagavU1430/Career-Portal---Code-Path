import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Lock,
  PlayCircle,
  Route,
} from 'lucide-react';
import { LearningTopBar } from '../components/learning/LearningTopBar';
import { RoadmapDetailsModal } from '../components/roadmap/RoadmapDetailsModal';
import { NoticeModal } from '../components/ui/NoticeModal';
import { coursesCatalog } from '../data/courseData';
import { roadmapFilters, roadmapStages } from '../data/roadmapData';
import { useProgress } from '../hooks/useProgress';
import { useAuth } from '../hooks/useAuth';
import { PageMeta } from '../components/seo/PageMeta';
import type { RoadmapCategory, RoadmapStage } from '../types/roadmap';

const stageIcons = [Code2, Route, BarChart3, Database, Code2, BarChart3, Route, Cloud, Code2, Briefcase];

export const Roadmap: React.FC = () => {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { getCourseProgressById, continueLearning, isLoading } = useProgress();
  const course = coursesCatalog['programming-fundamentals'];
  const courseProgress = getCourseProgressById('programming-fundamentals');

  const [activeFilter, setActiveFilter] = useState<RoadmapCategory>('all');
  const [selectedStage, setSelectedStage] = useState<RoadmapStage | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    targetStep: '',
    description: '',
  });

  const handleOpenNotice = (title: string, targetStep: string, description: string) => {
    setModalState({ isOpen: true, title, targetStep, description });
  };

  const handleCloseNotice = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const openDetails = (stage: RoadmapStage) => {
    setSelectedStage(stage);
    setIsDetailsOpen(true);
  };

  const startStage = (stage: RoadmapStage) => {
    setIsDetailsOpen(false);
    if (isAdmin || stage.id === 'programming-fundamentals') {
      navigate(`/courses/${stage.id}`);
      return;
    }

    handleOpenNotice(
      `${stage.title} is locked`,
      'Upcoming roadmap stage',
      'Complete Programming Fundamentals to unlock this track.'
    );
  };

  const filteredStages =
    activeFilter === 'all'
      ? roadmapStages
      : roadmapStages.filter((stage) => stage.category === activeFilter);

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <LearningTopBar course={course} title="Learning Roadmap" onOpenNotice={handleOpenNotice} />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        <PageMeta
          title="Learning Roadmap"
          description="Explore the full CODEPATH developer roadmap. From programming basics to advanced AI/ML, Cloud, and job readiness — each stage mapped with real progress tracking."
        />
        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Learning Path
              </p>
              <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-100">
                CODEPATH Roadmap
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                A structured, practical journey from programming foundations to job readiness.
                Progress is tracked in real-time as you complete lessons.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(continueLearning.route)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-surface hover:bg-primaryHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Continue Learning
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex gap-2 overflow-x-auto" role="tablist" aria-label="Roadmap filters">
            {roadmapFilters.map((filter) => {
              const isActive = filter.id === activeFilter;

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-w-fit rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'border-primary/40 bg-primary/10 text-primary'
                      : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </section>

        <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {filteredStages.map((stage, index) => {
            const Icon = stageIcons[(stage.order - 1) % stageIcons.length];
            const isPrimary = stage.id === 'programming-fundamentals';
            const isCompleted = isPrimary && courseProgress.status === 'completed';
            const isInProgress = isPrimary && courseProgress.status === 'in_progress';
            const isAvailable = isPrimary || isAdmin;

            return (
              <article
                key={stage.id}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                        isCompleted
                          ? 'border-success/30 bg-success/10 text-success'
                          : isInProgress
                            ? 'border-primary/30 bg-primary/10 text-primary'
                            : isAvailable
                              ? 'border-primary/30 bg-primary/10 text-primary'
                              : 'border-slate-800 bg-slate-950 text-slate-500'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-600">
                      {String(stage.order).padStart(2, '0')}
                    </span>
                  </div>

                  <h2 className="mt-4 text-base font-bold text-slate-100">{stage.title}</h2>
                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-slate-500">
                    {stage.subtitle}
                  </p>

                  {isPrimary && !isLoading && (
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-[11px] font-mono text-slate-400">
                        <span>Progress</span>
                        <span className="text-primary font-semibold">
                          {courseProgress.completedLessons}/{courseProgress.totalLessons} ({courseProgress.percentage}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-950 border border-slate-800">
                        <div
                          className="h-full bg-primary transition-all duration-500 rounded-full"
                          style={{ width: `${courseProgress.percentage}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-semibold ${
                      isCompleted
                        ? 'border-success/30 bg-success/10 text-success'
                        : isInProgress
                          ? 'border-primary/30 bg-primary/10 text-primary'
                          : isAvailable
                            ? 'border-slate-700 bg-slate-950 text-slate-300'
                            : 'border-slate-800 bg-slate-950 text-slate-500'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Completed
                      </>
                    ) : isInProgress ? (
                      <>
                        <PlayCircle className="h-3.5 w-3.5" />
                        In Progress
                      </>
                    ) : isAvailable ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Available
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        Locked
                      </>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => openDetails(stage)}
                    className="rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-950 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Details
                  </button>
                </div>

                {index < filteredStages.length - 1 && (
                  <div className="mt-4 hidden h-px bg-slate-800 xl:block" aria-hidden="true" />
                )}
              </article>
            );
          })}
        </section>
      </main>

      <RoadmapDetailsModal
        stage={selectedStage}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        onStartLearning={startStage}
        forceAvailable={isAdmin}
      />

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

export default Roadmap;
