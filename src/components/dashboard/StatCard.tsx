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
      color: 'text-amber-400',
      bgGradient: 'from-amber-500/10 to-orange-500/5',
      borderColor: 'border-amber-500/20',
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    },
    {
      id: 'lessons',
      title: 'Lessons Completed',
      value: `${stats.lessonsCompleted}`,
      subtitle: 'Structured modules',
      icon: BookOpen,
      color: 'text-cyan-400',
      bgGradient: 'from-cyan-500/10 to-blue-500/5',
      borderColor: 'border-cyan-500/20',
      iconBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    },
    {
      id: 'problems',
      title: 'Problems Solved',
      value: `${stats.problemsSolved}`,
      subtitle: 'Algorithms & SQL',
      icon: Code2,
      color: 'text-indigo-400',
      bgGradient: 'from-indigo-500/10 to-purple-500/5',
      borderColor: 'border-indigo-500/20',
      iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    },
    {
      id: 'xp',
      title: 'XP Earned',
      value: `${stats.xp} XP`,
      subtitle: 'Platform progression',
      icon: Trophy,
      color: 'text-emerald-400',
      bgGradient: 'from-emerald-500/10 to-teal-500/5',
      borderColor: 'border-emerald-500/20',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${item.bgGradient} bg-slate-900/80 border ${item.borderColor} p-5 sm:p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:border-slate-700`}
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
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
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
