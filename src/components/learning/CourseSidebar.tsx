import React from 'react';
import { CheckCircle2, Circle, Lock, PlayCircle, Trophy } from 'lucide-react';
import { useProgress } from '../../hooks/useProgress';
import { useAuth } from '../../hooks/useAuth';
import { canAccessModule, canAccessTopic } from '../../utils/courseAccess';
import type { Course, Module, Topic } from '../../types/course';

interface CourseSidebarProps {
  course: Course;
  activeModuleId?: string;
  activeLessonId?: string;
  onOpenModule: (module: Module) => void;
  onOpenLesson: (module: Module, topic: Topic) => void;
  onLockedItem: (title: string) => void;
}

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  course,
  activeModuleId,
  activeLessonId,
  onOpenModule,
  onOpenLesson,
  onLockedItem,
}) => {
  const { isAdmin } = useAuth();
  const { progressMap, getCourseProgressById, isLoading } = useProgress();
  const courseProgress = getCourseProgressById(course.id);

  const getTopicIconAndStatus = (topic: Topic, isActive: boolean) => {
    if (!canAccessTopic(course, topic.id, progressMap, isAdmin)) {
      return {
        icon: <Lock className="h-3 w-3 text-slate-600" aria-hidden="true" />,
        statusLabel: 'Locked',
        isAvailable: false,
      };
    }

    const record = progressMap[topic.id];
    const isCompleted = record?.status === 'completed';
    const isInProgress = record?.status === 'in_progress';

    if (isCompleted) {
      return {
        icon: <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />,
        statusLabel: 'Completed',
        isAvailable: true,
      };
    }

    if (isActive || isInProgress) {
      return {
        icon: <PlayCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />,
        statusLabel: 'In Progress',
        isAvailable: true,
      };
    }

    return {
      icon: <Circle className="h-3 w-3 text-slate-400" aria-hidden="true" />,
      statusLabel: 'Available',
      isAvailable: true,
    };
  };

  return (
    <aside
      className="hidden lg:flex lg:w-[280px] lg:shrink-0 lg:flex-col border-r border-slate-800 bg-slate-950"
      aria-label="Course navigation sidebar"
    >
      <div className="border-b border-slate-800 px-4 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Course</p>
        <h2 className="mt-1 text-sm font-bold text-slate-100">{course.title}</h2>
        <p className="mt-1 text-xs text-slate-500">{course.modules.length} modules</p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        <div className="space-y-3">
          {course.modules.map((module) => {
            const isActiveModule = activeModuleId === module.id;
            const isModuleAvailable = canAccessModule(course, module.id, progressMap, isAdmin);

            return (
              <section key={module.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    if (isModuleAvailable) onOpenModule(module);
                    else onLockedItem(module.title);
                  }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActiveModule
                      ? 'bg-slate-900 text-primary'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-slate-100'
                  }`}
                >
                  {isModuleAvailable ? (
                    <span className="font-mono text-[11px] text-primary">
                      {String(module.order).padStart(2, '0')}
                    </span>
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-slate-600" />
                  )}
                  <span className="min-w-0 flex-1 truncate font-semibold">{module.title}</span>
                </button>

                {isActiveModule && (
                  <div className="ml-4 border-l border-slate-800 pl-2">
                    {module.topics.map((topic) => {
                      const isActiveTopic = topic.id === activeLessonId;
                      const { icon, isAvailable } = getTopicIconAndStatus(topic, isActiveTopic);
                      const isCompleted = progressMap[topic.id]?.status === 'completed';

                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => {
                            if (isAvailable) onOpenLesson(module, topic);
                            else onLockedItem(topic.title);
                          }}
                          className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                            isActiveTopic
                              ? 'bg-primary/10 text-primary font-semibold'
                              : isCompleted
                                ? 'text-slate-200 hover:bg-slate-900 hover:text-slate-100'
                                : isAvailable
                                  ? 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                                  : 'text-slate-600 hover:bg-slate-900'
                          }`}
                        >
                          {icon}
                          <span className="min-w-0 flex-1 truncate">{topic.title}</span>
                          {isCompleted && (
                            <span className="text-[10px] font-mono text-success font-semibold shrink-0">
                              Done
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

      <div className="border-t border-slate-800 px-4 py-3 text-xs">
        {isLoading ? (
          <div className="flex items-center gap-2 text-slate-500">
            <span className="h-2 w-2 rounded-full bg-slate-600 animate-pulse" />
            <span>Loading progress...</span>
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-semibold text-slate-300">Course Progress</span>
              <span className="font-mono text-[11px] text-primary">
                {courseProgress.completedLessons} of {courseProgress.totalLessons} ({courseProgress.percentage}%)
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800">
              <div
                className="h-full bg-primary transition-all duration-500 rounded-full"
                style={{ width: `${courseProgress.percentage}%` }}
              />
            </div>
            {courseProgress.status === 'completed' && (
              <p className="flex items-center gap-1 text-[11px] text-success font-semibold pt-1">
                <Trophy className="h-3 w-3" /> All available lessons completed!
              </p>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
