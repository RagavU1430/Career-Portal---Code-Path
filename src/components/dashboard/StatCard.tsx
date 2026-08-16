import React from 'react';
import { Flame, BookOpen, Code2, Trophy } from 'lucide-react';
import type { DashboardStats } from '../../types/dashboard';

interface StatCardProps {
  stats: DashboardStats;
}

export const StatCard: React.FC<StatCardProps> = ({ stats }) => {
  const statItems = [
    {
      id: 'streak',
      title: 'Learning Streak',
      value: `${stats.streak} Days`,
      subtitle: 'Daily consistency',
      icon: Flame,
      color: 'text-warning',
      bgAccentClass: 'bg-warning/10',
      borderColor: 'border-warning/20',
      iconBg: 'bg-warning/10 text-warning border-warning/30',
    },
    {
      id: 'lessons',
      title: 'Lessons Completed',
      value: `${stats.lessonsCompleted}`,
      subtitle: 'Structured modules',
      icon: BookOpen,
      color: 'text-primary',
      bgAccentClass: 'bg-primary/10',
      borderColor: 'border-primary/20',
      iconBg: 'bg-primary/10 text-primary border-primary/30',
    },
    {
      id: 'problems',
      title: 'Problems Solved',
      value: `${stats.problemsSolved}`,
      subtitle: 'Algorithms & SQL',
      icon: Code2,
      color: 'text-primary',
      bgAccentClass: 'bg-secondary/10',
      borderColor: 'border-primary/20',
      iconBg: 'bg-primary/10 text-primary border-primary/30',
    },
    {
      id: 'xp',
      title: 'XP Earned',
      value: `${stats.xp} XP`,
      subtitle: 'Platform progression',
      icon: Trophy,
      color: 'text-success',
      bgAccentClass: 'bg-success/10',
      borderColor: 'border-success/20',
      iconBg: 'bg-success/10 text-success border-success/30',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className={`relative overflow-hidden rounded-xl bg-slate-900 border ${item.borderColor} p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-700`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                {item.title}
              </span>
              <div className={`w-9 h-9 rounded-xl border ${item.iconBg} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight font-mono">
                {item.value}
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                {item.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
