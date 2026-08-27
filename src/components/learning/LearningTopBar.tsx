import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Code2, LogOut, Menu, Search, UserCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useProgress } from '../../hooks/useProgress';
import { canAccessModule, canAccessTopic } from '../../utils/courseAccess';
import type { Course, Module, Topic } from '../../types/course';

interface LearningTopBarProps {
  course?: Course;
  title?: string;
  onOpenMenu?: () => void;
  onOpenResources?: () => void;
  onOpenNotice: (title: string, targetStep: string, description: string) => void;
}

interface SearchItem {
  label: string;
  description: string;
  path?: string;
  locked?: boolean;
}

export const LearningTopBar: React.FC<LearningTopBarProps> = ({
  course,
  title,
  onOpenMenu,
  onOpenResources,
  onOpenNotice,
}) => {
  const { user, signOut, isAdmin } = useAuth();
  const { progressMap } = useProgress();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const displayName =
    user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Learner';

  const searchItems = useMemo<SearchItem[]>(() => {
    if (!course) return [];

    const moduleItems: SearchItem[] = course.modules.map((module: Module) => ({
      label: module.title,
      description: `Module ${module.order}`,
      path: canAccessModule(course, module.id, progressMap, isAdmin)
        ? `/courses/${course.id}/modules/${module.id}`
        : undefined,
      locked: !canAccessModule(course, module.id, progressMap, isAdmin),
    }));

    const topicItems: SearchItem[] = course.modules.flatMap((module: Module) =>
      module.topics.map((topic: Topic) => ({
        label: topic.title,
        description: `${module.title} lesson`,
        path:
          canAccessTopic(course, topic.id, progressMap, isAdmin)
            ? `/courses/${course.id}/modules/${module.id}/lessons/${topic.id}`
            : undefined,
        locked: !canAccessTopic(course, topic.id, progressMap, isAdmin),
      }))
    );

    return [{ label: course.title, description: 'Course', path: `/courses/${course.id}` }, ...moduleItems, ...topicItems];
  }, [course, progressMap, isAdmin]);

  const filteredItems =
    query.trim().length === 0
      ? []
      : searchItems
          .filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))
          .slice(0, 6);

  const handleLogout = async () => {
    try {
      await signOut();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="flex h-14 items-center gap-3 px-3 sm:px-4">
        {onOpenMenu && (
          <button
            type="button"
            onClick={onOpenMenu}
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            aria-label="Open course contents"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <Link to="/app" className="flex shrink-0 items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/30">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="hidden font-mono text-base font-black tracking-tight text-slate-100 sm:inline">
            CODE<span className="text-primary">PATH</span>
          </span>
        </Link>

        <div className="hidden min-w-0 flex-1 items-center gap-2 md:flex">
          <span className="h-5 w-px bg-slate-800" />
          <BookOpen className="h-4 w-4 text-slate-500" />
          <span className="truncate text-sm font-medium text-slate-300">
            {title || course?.title || 'Learning Workspace'}
          </span>
        </div>

        <div className="relative ml-auto hidden w-full max-w-xs lg:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search lessons"
            className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900 pl-9 pr-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-primary focus:outline-none"
          />
          {filteredItems.length > 0 && (
            <div className="absolute right-0 top-11 w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
              {filteredItems.map((item) => (
                <button
                  key={`${item.label}-${item.description}`}
                  type="button"
                  onClick={() => {
                    setQuery('');
                    if (item.path) navigate(item.path);
                    else onOpenNotice(item.label, 'Locked curriculum item', 'This item is not available in the current curriculum release.');
                  }}
                  className="block w-full border-b border-slate-900 px-3 py-2 text-left last:border-b-0 hover:bg-slate-900"
                >
                  <span className="block truncate text-sm font-medium text-slate-200">{item.label}</span>
                  <span className="block truncate text-xs text-slate-500">
                    {item.locked ? 'Locked - ' : ''}
                    {item.description}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {onOpenResources && (
          <button
            type="button"
            onClick={onOpenResources}
            className="hidden rounded-lg border border-slate-800 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-900 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
          >
            Resources
          </button>
        )}

        <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 md:flex">
          <UserCircle className="h-4 w-4 text-slate-500" />
          <span className="max-w-[120px] truncate">{displayName}</span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-error focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Logout"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
};
