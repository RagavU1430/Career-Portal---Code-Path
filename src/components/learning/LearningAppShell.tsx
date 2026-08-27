import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Course, Module, Topic } from '../../types/course';
import type { LessonSource, LessonVideo, VideoLanguage } from '../../types/lesson';
import { CourseSidebar } from './CourseSidebar';
import { LearningTopBar } from './LearningTopBar';
import { MobileCourseDrawer } from './MobileCourseDrawer';
import { ResourceDrawer } from './ResourceDrawer';

interface LearningAppShellProps {
  course: Course;
  activeModuleId?: string;
  activeLessonId?: string;
  title?: string;
  resources?: LessonSource[];
  video?: LessonVideo;
  videos?: Partial<Record<VideoLanguage, LessonVideo>>;
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const LearningAppShell: React.FC<LearningAppShellProps> = ({
  course,
  activeModuleId,
  activeLessonId,
  title,
  resources = [],
  video,
  videos,
  onOpenNotice,
  children,
  footer,
}) => {
  const navigate = useNavigate();
  const [isCourseDrawerOpen, setCourseDrawerOpen] = useState(false);
  const [isResourceDrawerOpen, setResourceDrawerOpen] = useState(false);

  const handleOpenModule = (module: Module) => {
    navigate(`/courses/${course.id}/modules/${module.id}`);
  };

  const handleOpenLesson = (module: Module, topic: Topic) => {
    navigate(`/courses/${course.id}/modules/${module.id}/lessons/${topic.id}`);
  };

  const handleLockedItem = (itemTitle: string) => {
    onOpenNotice(
      `${itemTitle} is locked`,
      'Locked curriculum item',
      'This item is not available in the current curriculum release.'
    );
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <LearningTopBar
        course={course}
        title={title}
        onOpenMenu={() => setCourseDrawerOpen(true)}
        onOpenResources={
          resources.length > 0 || video || videos?.english || videos?.tamil
            ? () => setResourceDrawerOpen(true)
            : undefined
        }
        onOpenNotice={onOpenNotice}
      />

      <div className="flex min-h-[calc(100vh-56px)]">
        <CourseSidebar
          course={course}
          activeModuleId={activeModuleId}
          activeLessonId={activeLessonId}
          onOpenModule={handleOpenModule}
          onOpenLesson={handleOpenLesson}
          onLockedItem={handleLockedItem}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <main className="min-w-0 flex-1 px-4 py-4 sm:px-6 lg:px-8">{children}</main>
          {footer}
        </div>
      </div>

      <MobileCourseDrawer
        course={course}
        isOpen={isCourseDrawerOpen}
        activeModuleId={activeModuleId}
        activeLessonId={activeLessonId}
        onClose={() => setCourseDrawerOpen(false)}
        onOpenModule={handleOpenModule}
        onOpenLesson={handleOpenLesson}
        onLockedItem={handleLockedItem}
      />

      <ResourceDrawer
        isOpen={isResourceDrawerOpen}
        sources={resources}
        video={video}
        videos={videos}
        onClose={() => setResourceDrawerOpen(false)}
      />
    </div>
  );
};
