import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  Clock,
  Layers,
  ArrowRight,
  Target,
  CheckCircle2,
  Code2,
  Compass,
} from 'lucide-react';
import type { Course } from '../../types/course';

interface CourseHeaderProps {
  course: Course;
  onStartCourse: () => void;
}

export const CourseHeader: React.FC<CourseHeaderProps> = ({
  course,
  onStartCourse,
}) => {
  const navigate = useNavigate();
  const totalTopics = course.modules.reduce((acc, m) => acc + m.topics.length, 0);

  return (
    <div className="relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800/80 p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur space-y-8">
      {/* Background glow effects */}

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        {/* Left: Title, Badges, Subtitle & CTAs */}
        <div className="max-w-2xl space-y-4">
          {/* Badge line */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>PRIMARY TRACK • STAGE 01</span>
            </span>

            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
              {course.level}
            </span>

            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
              {course.category}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            {course.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
            {course.subtitle}
          </p>

          {/* Skills tags */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400 font-semibold mr-1 flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5 text-primary" /> Skills:
            </span>
            {course.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-primary/40 text-primary border border-primary/20"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="pt-3 flex flex-wrap items-center gap-4">
            <button
              onClick={onStartCourse}
              className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primaryHover text-surface font-bold shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all flex items-center space-x-2 hover:-translate-y-0.5 cursor-pointer text-sm sm:text-base"
            >
              <span>Start Course — Module 1</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/roadmap')}
              className="px-4 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 text-sm font-medium transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-primary" />
              <span>View Full Roadmap</span>
            </button>
          </div>
        </div>

        {/* Right: Course Summary & Progress Card */}
        <div className="w-full lg:w-80 p-5 sm:p-6 rounded-xl bg-slate-950/80 border border-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.25)] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
              <Target className="w-4 h-4 text-primary" />
              <span>Course Summary</span>
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 text-slate-400 border border-slate-800">
              Not Started
            </span>
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-2.5">
              <Layers className="w-4 h-4 text-primary shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-400">Modules</span>
                <span className="text-xs font-bold text-slate-100 font-mono">
                  {course.modules.length} Modules
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-2.5">
              <BookOpen className="w-4 h-4 text-primary shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-400">Curriculum</span>
                <span className="text-xs font-bold text-slate-100 font-mono">
                  {totalTopics} Topics
                </span>
              </div>
            </div>

            <div className="col-span-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-success shrink-0" />
                <span className="text-xs font-mono text-slate-300">Estimated Duration:</span>
              </div>
              <span className="text-xs font-bold text-slate-100 font-mono">
                {course.estimatedTime}
              </span>
            </div>
          </div>

          {/* Honest Progress (0% initial state) */}
          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Completion</span>
              <span className="text-slate-300 font-semibold">0% (0 / {course.modules.length} Modules)</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: '0%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
