import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Compass, BookOpen, ChevronRight, Layers } from 'lucide-react';

interface CourseBreadcrumbProps {
  courseTitle: string;
  courseId: string;
  moduleTitle?: string;
}

export const CourseBreadcrumb: React.FC<CourseBreadcrumbProps> = ({
  courseTitle,
  courseId,
  moduleTitle,
}) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs sm:text-sm font-mono text-slate-400 flex-wrap gap-y-1">
      {/* Dashboard */}
      <Link
        to="/app"
        className="hover:text-primaryHover transition-colors flex items-center gap-1.5 text-slate-300"
      >
        <LayoutDashboard className="w-3.5 h-3.5" />
        <span>Dashboard</span>
      </Link>

      <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />

      {/* Roadmap */}
      <Link
        to="/roadmap"
        className="hover:text-primaryHover transition-colors flex items-center gap-1.5 text-slate-300"
      >
        <Compass className="w-3.5 h-3.5" />
        <span>Roadmap</span>
      </Link>

      <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />

      {/* Course */}
      {moduleTitle ? (
        <Link
          to={`/courses/${courseId}`}
          className="hover:text-primaryHover transition-colors flex items-center gap-1.5 text-slate-300 truncate max-w-[180px] sm:max-w-none"
        >
          <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="truncate">{courseTitle}</span>
        </Link>
      ) : (
        <span className="text-primary font-semibold flex items-center gap-1.5 truncate max-w-[220px] sm:max-w-none">
          <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="truncate">{courseTitle}</span>
        </span>
      )}

      {/* Module (if on module page) */}
      {moduleTitle && (
        <>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
          <span className="text-primary font-semibold flex items-center gap-1.5 truncate max-w-[220px] sm:max-w-none">
            <Layers className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">{moduleTitle}</span>
          </span>
        </>
      )}
    </nav>
  );
};
