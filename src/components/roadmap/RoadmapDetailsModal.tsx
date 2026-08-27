import React from 'react';
import {
  X,
  Lock,
  CheckCircle2,
  BookOpen,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Terminal,
  Layers,
  Binary,
  Database,
  Cpu,
  BarChart3,
  Cloud,
  FolderGit2,
  Briefcase,
  Target,
} from 'lucide-react';
import type { RoadmapStage } from '../../types/roadmap';

interface RoadmapDetailsModalProps {
  stage: RoadmapStage | null;
  isOpen: boolean;
  onClose: () => void;
  onStartLearning: (stage: RoadmapStage) => void;
  forceAvailable?: boolean;
}

export const RoadmapDetailsModal: React.FC<RoadmapDetailsModalProps> = ({
  stage,
  isOpen,
  onClose,
  onStartLearning,
  forceAvailable = false,
}) => {
  if (!isOpen || !stage) return null;

  const isAvailable = forceAvailable || stage.status === 'available';

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal':
        return Terminal;
      case 'Layers':
        return Layers;
      case 'Binary':
        return Binary;
      case 'Database':
        return Database;
      case 'Cpu':
        return Cpu;
      case 'BarChart3':
        return BarChart3;
      case 'Sparkles':
        return Sparkles;
      case 'Cloud':
        return Cloud;
      case 'FolderGit2':
        return FolderGit2;
      case 'Briefcase':
        return Briefcase;
      default:
        return BookOpen;
    }
  };

  const Icon = getIcon(stage.iconName);
  const formattedOrder = String(stage.order).padStart(2, '0');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur animate-fade-in">
      <div
        className="relative w-full max-w-xl max-h-[90vh] bg-slate-900 border border-slate-700/80 rounded-xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.25)] text-slate-100 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="stage-modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-100 p-2 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800 transition-colors"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            {/* Stage Icon */}
            <div
              className={`w-12 h-12 rounded-xl p-[1px] ${
                isAvailable
                  ? `bg-primary`
                  : 'bg-slate-800'
              }`}
            >
              <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center">
                <Icon
                  className={`w-6 h-6 ${
                    isAvailable ? 'text-primary' : 'text-slate-400'
                  }`}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-primary">
                  STAGE {formattedOrder}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs font-mono text-slate-400">
                  {stage.level}
                </span>
              </div>
              <h2
                id="stage-modal-title"
                className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight"
              >
                {stage.title}
              </h2>
            </div>
          </div>

          {/* Subtitle / Description */}
          <p className="text-sm text-slate-300 leading-relaxed font-sans">
            {stage.description}
          </p>
        </div>

        {/* Status Callout / Lock Alert */}
        <div className="my-5">
          {isAvailable ? (
            <div className="p-4 rounded-xl bg-success/30 border border-success/30 flex items-start space-x-3">
              <div className="w-8 h-8 rounded-xl bg-success/20 flex items-center justify-center text-success shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono space-y-1">
                <div className="text-success font-bold flex items-center gap-1.5">
                  <span>Status: Ready & Available</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-ping"></span>
                </div>
                <div className="text-slate-300 font-sans">
                  This is the foundational entry point of the CODEPATH curriculum. No prerequisites required.
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-warning/25 border border-warning/30 flex items-start space-x-3">
              <div className="w-8 h-8 rounded-xl bg-warning/20 flex items-center justify-center text-warning shrink-0 mt-0.5">
                <Lock className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono space-y-1">
                <div className="text-warning font-bold">
                  🔒 This stage is locked
                </div>
                <div className="text-slate-300 font-sans leading-relaxed">
                  {stage.lockReason || 'Complete the previous learning stage to unlock this path.'}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Prerequisites Info */}
        {stage.prerequisites && stage.prerequisites.length > 0 && (
          <div className="mb-5 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono space-y-1.5">
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
              Prerequisites
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              {stage.prerequisites.map((req, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs flex items-center space-x-1.5"
                >
                  <Target className="w-3 h-3 text-primary" />
                  <span>{req}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Topics Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              <span>Curriculum Topics ({stage.topics.length})</span>
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{stage.estimatedHours}</span>
            </span>
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {stage.topics.map((topic, index) => (
              <div
                key={index}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs font-mono hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center text-[10px] font-bold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-slate-200 font-medium font-sans text-sm">
                    {topic}
                  </span>
                </div>
                {isAvailable ? (
                  <span className="text-[10px] font-mono text-success/90 bg-success/10 px-2 py-0.5 rounded border border-success/20">
                    Included
                  </span>
                ) : (
                  <Lock className="w-3 h-3 text-slate-600" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action CTA */}
        <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
          {isAvailable ? (
            <button
              onClick={() => onStartLearning(stage)}
              className="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-primaryHover text-surface font-bold shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all flex items-center justify-center space-x-2 hover:scale-[1.01]"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Start Learning — {stage.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-all flex items-center justify-center space-x-2"
            >
              <span>Close Stage Preview</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
