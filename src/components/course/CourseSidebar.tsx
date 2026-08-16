import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Layers,
  Lock,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Sparkles,
} from 'lucide-react';
import type { Course, Module } from '../../types/course';

interface CourseSidebarProps {
  course: Course;
  activeModuleId?: string;
  onSelectOverview?: () => void;
  onSelectModule?: (module: Module) => void;
  onLockedClick?: (module: Module) => void;
  isMobile?: boolean;
}

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  course,
  activeModuleId,
  onSelectOverview,
  onSelectModule,
  onLockedClick,
  isMobile = false,
}) => {
  const navigate = useNavigate();
  // State for mobile accordion collapse/expand
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  // Keep active module expanded by default
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'programming-foundations': true,
  });

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const handleModuleClick = (module: Module) => {
    if (module.status === 'available') {
      if (onSelectModule) {
        onSelectModule(module);
      } else {
        navigate(`/courses/${course.id}/modules/${module.id}`);
      }
    } else {
      if (onLockedClick) {
        onLockedClick(module);
      }
    }
  };

  if (isMobile) {
    return (
      <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-3">
        {/* Mobile Accordion Header */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="w-full flex items-center justify-between text-left cursor-pointer p-1"
          aria-expanded={isMobileOpen}
          aria-label="Toggle Course Navigation Menu"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold block">
                Course Navigation (Menu)
              </span>
              <span className="text-xs font-bold text-slate-100">
                {course.title} • {course.modules.length} Modules
              </span>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-slate-800/80 text-slate-300 border border-slate-700">
            {isMobileOpen ? (
              <ChevronDown className="w-4 h-4 text-primary" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </button>

        {/* Collapsible Mobile Navigation Tree */}
        {isMobileOpen && (
          <div className="pt-3 border-t border-slate-800/80 space-y-2 animate-fade-in">
            {/* Overview Item */}
            <button
              onClick={() => {
                if (onSelectOverview) {
                  onSelectOverview();
                } else {
                  navigate(`/courses/${course.id}`);
                }
              }}
              className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between group cursor-pointer ${
                !activeModuleId
                  ? 'bg-primary/10 text-primary border border-primary/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <BookOpen
                  className={`w-4 h-4 shrink-0 ${
                    !activeModuleId ? 'text-primary' : 'text-slate-500 group-hover:text-slate-400'
                  }`}
                />
                <span className="font-semibold">Course Overview</span>
              </div>
              {!activeModuleId && (
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </button>

            {/* Modules Tree */}
            <div className="space-y-2">
              {course.modules.map((module) => {
                const isAvailable = module.status === 'available';
                const isCurrentActive = activeModuleId === module.id;
                const isExpanded = !!expandedModules[module.id];
                const formattedOrder = String(module.order).padStart(2, '0');

                return (
                  <div key={module.id} className="space-y-1">
                    <div
                      className={`flex items-center justify-between p-2 rounded-xl transition-colors ${
                        isCurrentActive
                          ? 'bg-primary/40 text-primary border border-slate-800'
                          : 'text-slate-300 hover:bg-slate-850'
                      }`}
                    >
                      <button
                        onClick={() => handleModuleClick(module)}
                        className="flex items-center space-x-2 min-w-0 text-left flex-1 cursor-pointer"
                      >
                        {isAvailable ? (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary shrink-0">
                            {formattedOrder}
                          </span>
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        )}
                        <span
                          className={`text-xs font-medium truncate ${
                            isAvailable ? 'text-slate-200' : 'text-slate-400'
                          }`}
                        >
                          {module.title}
                        </span>
                      </button>

                      <button
                        onClick={() => toggleModule(module.id)}
                        className="p-1 text-slate-400 hover:text-slate-200 rounded cursor-pointer"
                        aria-label={`Toggle topics for ${module.title}`}
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="pl-6 pr-1 py-1 space-y-1 border-l border-slate-800 ml-3">
                        {module.topics.map((topic, index) => {
                          const isTopicAvailable = topic.status === 'available';

                          return (
                            <div
                              key={topic.id}
                              className="flex items-center justify-between py-1 px-2 rounded text-[11px] font-mono text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors"
                            >
                              <div className="flex items-center space-x-2 truncate">
                                <span className="text-slate-600 text-[10px]">
                                  {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="truncate">{topic.title}</span>
                              </div>
                              {isTopicAvailable ? (
                                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                              ) : (
                                <Lock className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="sticky top-28 rounded-xl bg-slate-900/80 border border-slate-800/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-4">
      {/* Course Title Header */}
      <div className="pb-3 border-b border-slate-800 space-y-1">
        <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
          Course Navigation
        </span>
        <h2 className="text-sm font-bold text-slate-100 tracking-tight truncate">
          {course.title}
        </h2>
      </div>

      {/* Navigation Tree */}
      <div className="space-y-1.5 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
        {/* Overview Item */}
        <button
          onClick={() => {
            if (onSelectOverview) {
              onSelectOverview();
            } else {
              navigate(`/courses/${course.id}`);
            }
          }}
          className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between group cursor-pointer ${
            !activeModuleId
              ? 'bg-primary/10 text-primary border border-primary/30 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850 border border-transparent'
          }`}
        >
          <div className="flex items-center space-x-2.5">
            <BookOpen
              className={`w-4 h-4 shrink-0 ${
                !activeModuleId ? 'text-primary' : 'text-slate-500 group-hover:text-slate-400'
              }`}
            />
            <span className="font-semibold">Course Overview</span>
          </div>
          {!activeModuleId && (
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          )}
        </button>

        {/* Modules Tree */}
        <div className="pt-2 space-y-2">
          {course.modules.map((module) => {
            const isAvailable = module.status === 'available';
            const isCurrentActive = activeModuleId === module.id;
            const isExpanded = !!expandedModules[module.id];
            const formattedOrder = String(module.order).padStart(2, '0');

            return (
              <div key={module.id} className="space-y-1">
                {/* Module Header Row */}
                <div
                  className={`flex items-center justify-between p-2 rounded-xl transition-colors ${
                    isCurrentActive
                      ? 'bg-primary/40 text-primary border border-slate-800'
                      : 'text-slate-300 hover:bg-slate-850'
                  }`}
                >
                  <button
                    onClick={() => handleModuleClick(module)}
                    className="flex items-center space-x-2 min-w-0 text-left flex-1 cursor-pointer"
                  >
                    {isAvailable ? (
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary shrink-0">
                        {formattedOrder}
                      </span>
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                    <span
                      className={`text-xs font-medium truncate ${
                        isAvailable ? 'text-slate-200' : 'text-slate-400'
                      }`}
                    >
                      {module.title}
                    </span>
                  </button>

                  {/* Expand/Collapse Toggle */}
                  <button
                    onClick={() => toggleModule(module.id)}
                    className="p-1 text-slate-400 hover:text-slate-200 rounded cursor-pointer"
                    aria-label={`Toggle topics for ${module.title}`}
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Sub-topics list */}
                {isExpanded && (
                  <div className="pl-6 pr-1 py-1 space-y-1 border-l border-slate-800 ml-3">
                    {module.topics.map((topic, index) => {
                      const isTopicAvailable = topic.status === 'available';

                      return (
                        <div
                          key={topic.id}
                          className="flex items-center justify-between py-1 px-2 rounded text-[11px] font-mono text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors"
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <span className="text-slate-600 text-[10px]">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="truncate">{topic.title}</span>
                          </div>
                          {isTopicAvailable ? (
                            <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                          ) : (
                            <Lock className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer stats */}
      <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
        <div className="flex justify-between">
          <span>Active Module:</span>
          <span className="text-success font-semibold">Module 01</span>
        </div>
        <div className="flex justify-between">
          <span>Total Topics:</span>
          <span className="text-slate-300">24 Topics</span>
        </div>
      </div>
    </div>
  );
};
