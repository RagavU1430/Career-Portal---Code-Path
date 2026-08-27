import React from 'react';
import { CheckCircle2, Circle, Lock, PlayCircle, X } from 'lucide-react';
import { useProgress } from '../../hooks/useProgress';
import { useAuth } from '../../hooks/useAuth';
import { canAccessModule, canAccessTopic } from '../../utils/courseAccess';
import type { Course, Module, Topic } from '../../types/course';

interface MobileCourseDrawerProps {
  course: Course;
  isOpen: boolean;
  activeModuleId?: string;
  activeLessonId?: string;
  onClose: () => void;
  onOpenModule: (module: Module) => void;
  onOpenLesson: (module: Module, topic: Topic) => void;
  onLockedItem: (title: string) => void;
}

export const MobileCourseDrawer: React.FC<MobileCourseDrawerProps> = ({
  course,
  isOpen,
  activeModuleId,
  activeLessonId,
  onClose,
  onOpenModule,
  onOpenLesson,
  onLockedItem,
}) => {
  const { isAdmin } = useAuth();
  const { progressMap, getCourseProgressById, isLoading } = useProgress();
  if (!isOpen) return null;

  const courseProgress = getCourseProgressById(course.id);

  const getTopicIconAndStatus = (topic: Topic, isActive: boolean) => {
    if (!canAccessTopic(course, topic.id, progressMap, isAdmin)) {
      return {
        icon: <Lock className="h-3.5 w-3.5 text-slate-600 shrink-0" aria-hidden="true" />,
        isAvailable: false,
        isCompleted: false,
      };
    }

    const record = progressMap[topic.id];
    const isCompleted = record?.status === 'completed';
    const isInProgress = record?.status === 'in_progress';

    if (isCompleted) {
      return {
        icon: <CheckCircle2 className="h-4 w-4 text-success shrink-0" aria-hidden="true" />,
        isAvailable: true,
        isCompleted: true,
      };
    }

    if (isActive || isInProgress) {
      return {
        icon: <PlayCircle className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />,
        isAvailable: true,
        isCompleted: false,
      };
    }

    return {
      icon: <Circle className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />,
      isAvailable: true,
      isCompleted: false,
    };
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Course contents">
      <button
        type="button"
        className="absolute inset-0 bg-slate-950/80 backdrop-blur"
        onClick={onClose}
        aria-label="Close course contents"
      />
      <div className="absolute inset-x-0 bottom-0 max-h-[82vh] overflow-hidden rounded-t-2xl border border-slate-800 bg-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Course Contents
            </p>
            <h2 className="text-sm font-bold text-slate-100">{course.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Close course contents"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(82vh-120px)] overflow-y-auto px-4 py-3">
          <div className="space-y-4">
            {course.modules.map((module) => {
              const isActiveModule = module.id === activeModuleId;
              const isModuleAvailable = canAccessModule(course, module.id, progressMap, isAdmin);

              return (
                <section key={module.id} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (isModuleAvailable) {
                        onOpenModule(module);
                        onClose();
                      } else {
                        onLockedItem(module.title);
                      }
                    }}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm ${
                      isActiveModule ? 'bg-slate-900 text-primary' : 'text-slate-200'
                    }`}
                  >
                    {isModuleAvailable ? (
                      <span className="font-mono text-xs text-primary">
                        {String(module.order).padStart(2, '0')}
                      </span>
                    ) : (
                      <Lock className="h-4 w-4 text-slate-600" />
                    )}
                    <span className="font-semibold">{module.title}</span>
                  </button>

                  {(isActiveModule || module.order === 1) && (
                    <div className="ml-4 border-l border-slate-800 pl-2 space-y-1">
                      {module.topics.map((topic) => {
                        const isActiveTopic = topic.id === activeLessonId;
                        const { icon, isAvailable, isCompleted } = getTopicIconAndStatus(
                          topic,
                          isActiveTopic
                        );

                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => {
                              if (isAvailable) {
                                onOpenLesson(module, topic);
                                onClose();
                              } else {
                                onLockedItem(topic.title);
                              }
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left text-sm ${
                              isActiveTopic
                                ? 'bg-primary/10 text-primary font-semibold'
                                : isCompleted
                                  ? 'text-slate-200'
                                  : isAvailable
                                    ? 'text-slate-300'
                                    : 'text-slate-500'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {icon}
                              <span className="truncate">{topic.title}</span>
                            </div>
                            {isCompleted && (
                              <span className="text-[10px] font-mono text-success font-semibold shrink-0">
                                Completed
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>

        {/* Progress Footer in Mobile Drawer */}
        <div className="border-t border-slate-800 px-4 py-3 bg-slate-950 text-xs">
          {!isLoading && (
            <div className="flex items-center justify-between text-slate-400">
              <span>Progress:</span>
              <span className="font-mono text-primary font-semibold">
                {courseProgress.completedLessons} of {courseProgress.totalLessons} lessons ({courseProgress.percentage}%)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
