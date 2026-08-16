import React from 'react';
import { CheckCircle2, BookOpen, Lightbulb, ShieldCheck } from 'lucide-react';
import type { Course } from '../../types/course';

interface CourseOverviewProps {
  course: Course;
}

export const CourseOverview: React.FC<CourseOverviewProps> = ({ course }) => {
  return (
    <div className="space-y-6">
      {/* Description Box */}
      <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 backdrop-blur space-y-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <BookOpen className="w-4 h-4" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
            About this Course
          </h2>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
          {course.description}
        </p>

        {/* Prerequisites note */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-start space-x-3 text-xs font-mono text-slate-400">
          <Lightbulb className="w-4 h-4 text-warning shrink-0 mt-0.5" />
          <div>
            <span className="text-slate-200 font-bold">Prerequisites: </span>
            <span>No prior programming experience required. This course begins from fundamental computational intuition and builds toward structured algorithmic problem solving.</span>
          </div>
        </div>
      </div>

      {/* What You'll Learn Grid */}
      <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 backdrop-blur space-y-5">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-success/10 border border-success/30 flex items-center justify-center text-success">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
            What You'll Learn
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {course.whatYoullLearn.map((item, index) => (
            <div
              key={index}
              className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start space-x-3 hover:border-slate-700 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
