import React from 'react';
import {
  BookOpen,
  Lock,
  Clock,
  Play,
  Sparkles,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import type { Topic } from '../../types/course';

interface TopicListProps {
  topics: Topic[];
  onStartLesson: (topic: Topic) => void;
  onLockedLesson: (topic: Topic) => void;
}

export const TopicList: React.FC<TopicListProps> = ({
  topics,
  onStartLesson,
  onLockedLesson,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <BookOpen className="w-4 h-4" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
            Curriculum Topics ({topics.length})
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Module Lessons
        </span>
      </div>

      <div className="space-y-3">
        {topics.map((topic, index) => {
          const isAvailable = topic.status === 'available';
          const formattedOrder = String(topic.order).padStart(2, '0');

          return (
            <div
              key={topic.id}
              onClick={() => {
                if (isAvailable) {
                  onStartLesson(topic);
                } else {
                  onLockedLesson(topic);
                }
              }}
              className={`p-5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group ${
                isAvailable
                  ? 'bg-slate-900/90 border-primary/30 hover:border-primary hover:bg-slate-900 shadow-sm'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
              }`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isAvailable) onStartLesson(topic);
                  else onLockedLesson(topic);
                }
              }}
            >
              {/* Left: Number + Title + Description */}
              <div className="flex items-start space-x-4 min-w-0">
                {/* Numeric Pill */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                    isAvailable
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-slate-900 text-slate-500 border border-slate-800'
                  }`}
                >
                  {formattedOrder}
                </div>

                {/* Info */}
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center space-x-2.5">
                    <h3
                      className={`text-base font-bold transition-colors ${
                        isAvailable
                          ? 'text-slate-100 group-hover:text-primaryHover'
                          : 'text-slate-300 group-hover:text-slate-200'
                      }`}
                    >
                      {topic.title}
                    </h3>
                    {isAvailable && (
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-success/20 text-success border border-success/40">
                        Available
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              </div>

              {/* Right: Est Time + Action */}
              <div className="flex items-center justify-between sm:justify-end space-x-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/60">
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{topic.estimatedTime}</span>
                </span>

                {isAvailable ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onStartLesson(topic);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-100 bg-primary hover:bg-primaryHover shadow-md shadow-black/25 flex items-center space-x-1.5 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Start Lesson</span>
                  </button>
                ) : (
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                    <Lock className="w-3 h-3 text-slate-400" />
                    <span>Upcoming</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
