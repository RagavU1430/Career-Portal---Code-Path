// ==============================================================================
// CODEPATH Phase 1: MilestoneCelebrationModal
// CSS-only confetti + modal for streak milestones and level-ups.
// ==============================================================================

import React, { useEffect, useRef } from 'react';
import { X, Flame, Zap } from 'lucide-react';
import type { MilestoneEvent } from '../../types/gamification';

interface MilestoneCelebrationModalProps {
  milestone: MilestoneEvent;
  onDismiss: () => void;
}

/** A single CSS-animated confetti particle */
const ConfettiParticle: React.FC<{
  style: React.CSSProperties;
  color: string;
}> = ({ style, color }) => (
  <span
    aria-hidden="true"
    style={{
      position: 'absolute',
      width: 8,
      height: 8,
      borderRadius: 2,
      backgroundColor: color,
      animation: `confetti-fall 2.4s ease-in forwards`,
      ...style,
    }}
  />
);

const CONFETTI_COLORS = [
  '#C65D3A', // primary terracotta
  '#657A4B', // success green
  '#C28A3D', // warning amber
  '#78856A', // info sage
  '#8A847B', // muted
];

// Generate a stable set of confetti particles
const PARTICLES = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: `${Math.floor((i / 36) * 100)}%`,
  delay: `${(i * 0.065).toFixed(2)}s`,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: 6 + (i % 5),
}));

export const MilestoneCelebrationModal: React.FC<MilestoneCelebrationModalProps> = ({
  milestone,
  onDismiss,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onDismiss]);

  // Auto-dismiss after 6 seconds
  useEffect(() => {
    const t = setTimeout(onDismiss, 6000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const isStreak = milestone.type === 'streak';
  const Icon = isStreak ? Flame : Zap;
  const iconColor = isStreak ? '#C65D3A' : '#C28A3D';
  const borderColor = isStreak ? 'border-primary/40' : 'border-warning/40';
  const bgAccent = isStreak ? 'bg-primary/10' : 'bg-warning/10';

  return (
    <>
      {/* Keyframe injection (once per app lifetime) */}
      <style>{`
        @keyframes confetti-fall {
          0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
          100% { transform: translateY(320px) rotate(720deg); opacity: 0; }
        }
        @keyframes milestone-pop {
          0%   { transform: scale(0.85) translateY(12px); opacity: 0; }
          60%  { transform: scale(1.04) translateY(-2px); opacity: 1; }
          100% { transform: scale(1)   translateY(0);    opacity: 1; }
        }
      `}</style>

      {/* Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="milestone-title"
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        style={{ background: 'rgba(41,39,34,0.72)', backdropFilter: 'blur(4px)' }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onDismiss();
        }}
      >
        {/* Confetti layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {PARTICLES.map((p) => (
            <ConfettiParticle
              key={p.id}
              color={p.color}
              style={{
                left: p.left,
                top: '-10px',
                width: p.size,
                height: p.size,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>

        {/* Modal Card */}
        <div
          ref={dialogRef}
          className={`relative w-full max-w-sm rounded-2xl border ${borderColor} bg-slate-900 p-7 shadow-2xl text-center space-y-4`}
          style={{ animation: 'milestone-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}
        >
          {/* Dismiss */}
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss milestone"
            className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Icon badge */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800">
            <Icon className="h-8 w-8" style={{ color: iconColor }} />
          </div>

          {/* Text */}
          <div id="milestone-title" className="text-2xl font-black text-slate-100 tracking-tight">
            {milestone.title}
          </div>
          <p className="text-sm leading-relaxed text-slate-400">{milestone.message}</p>

          {/* Subtle accent bar */}
          <div className={`mx-auto h-1.5 w-24 rounded-full ${bgAccent}`} />

          {/* Dismiss CTA */}
          <button
            type="button"
            onClick={onDismiss}
            className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-slate-800 border border-slate-700 px-5 py-2.5 text-sm font-bold text-slate-100 hover:bg-slate-700 transition-colors"
          >
            Keep Going →
          </button>
        </div>
      </div>
    </>
  );
};
