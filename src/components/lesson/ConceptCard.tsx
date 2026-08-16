import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface ConceptCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: 'primary' | 'success' | 'secondary' | 'warning' | 'error';
}

const accentClasses: Record<NonNullable<ConceptCardProps['accent']>, string> = {
  primary: 'bg-primary/10 border-primary/30 text-primary',
  success: 'bg-success/10 border-success/30 text-success',
  secondary: 'bg-primary/10 border-primary/30 text-primary',
  warning: 'bg-warning/10 border-warning/30 text-warning',
  error: 'bg-error/10 border-error/30 text-error',
};

export const ConceptCard: React.FC<ConceptCardProps> = ({
  icon: Icon,
  title,
  description,
  accent = 'primary',
}) => {
  return (
    <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-3">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${accentClasses[accent]}`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-slate-100">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};
