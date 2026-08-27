// ==============================================================================
// CODEPATH Phase 2: ProgressCharts
// Recharts-powered analytics: radar chart of course progress + 14-day bar chart.
// ==============================================================================

import React, { useMemo } from 'react';
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { useProgress } from '../../hooks/useProgress';

// ─── Radar: course completion breakdown ───────────────────────────────────────

const COURSE_LABELS: Record<string, string> = {
  'programming-fundamentals': 'Prog Fund.',
  oop: 'OOP',
  dsa: 'DSA',
  'sql-databases': 'SQL',
  'data-science': 'Data Sci.',
  'ai-ml': 'AI & ML',
  'cs-fundamentals': 'CS Fund.',
  'cloud-deployment': 'Cloud',
  projects: 'Projects',
  'job-ready': 'Job Ready',
};

const CustomRadarTooltip: React.FC<{ active?: boolean; payload?: Array<{ payload: { fullName: string; value: number } }> }> = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { fullName, value } = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs shadow-xl">
      <p className="font-semibold text-slate-100">{fullName}</p>
      <p className="text-primary font-mono">{value}% complete</p>
    </div>
  );
};

// ─── Bar: last 14 days of completions ─────────────────────────────────────────

function getLast14Days(): string[] {
  const days: string[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
}

function formatDayLabel(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1);
}

const CustomBarTooltip: React.FC<{ active?: boolean; payload?: Array<{ value: number }>; label?: string }> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = new Date((label ?? '') + 'T00:00:00');
  const displayDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs shadow-xl">
      <p className="text-slate-400">{displayDate}</p>
      <p className="font-mono font-semibold text-primary">{payload[0].value} lesson{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
};

// ─── Main component ────────────────────────────────────────────────────────────

export const ProgressCharts: React.FC = () => {
  const { progressMap, getCourseProgressById } = useProgress();

  // Radar data
  const radarData = useMemo(() =>
    Object.entries(COURSE_LABELS).map(([id, shortName]) => {
      const p = getCourseProgressById(id);
      return {
        subject: shortName,
        fullName: shortName,
        value: p.percentage,
        fullMark: 100,
      };
    }),
    [getCourseProgressById]
  );

  // Bar chart data — completions per day over last 14 days
  const barData = useMemo(() => {
    const days = getLast14Days();
    const countPerDay: Record<string, number> = {};
    days.forEach((d) => { countPerDay[d] = 0; });
    Object.values(progressMap).forEach((p) => {
      if (p.status === 'completed' && p.completedAt) {
        const day = p.completedAt.split('T')[0];
        if (day in countPerDay) {
          countPerDay[day]++;
        }
      }
    });
    return days.map((d) => ({
      date: d,
      label: formatDayLabel(d),
      count: countPerDay[d],
    }));
  }, [progressMap]);

  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="grid gap-4 md:grid-cols-2">
      {/* Radar: module coverage */}
      <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
        <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
          Course Coverage
        </p>
        <h2 className="mt-0.5 mb-4 text-lg font-bold text-slate-100">Progress Radar</h2>
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={radarData} margin={{ top: 0, right: 20, bottom: 0, left: 20 }}>
            <PolarGrid stroke="#3f3a34" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: '#8A847B', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}
            />
            <Radar
              name="Progress"
              dataKey="value"
              stroke="#C65D3A"
              fill="#C65D3A"
              fillOpacity={0.18}
              strokeWidth={2}
            />
            <Tooltip content={<CustomRadarTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </article>

      {/* Bar chart: 14-day activity */}
      <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
        <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
          Recent Activity
        </p>
        <h2 className="mt-0.5 mb-4 text-lg font-bold text-slate-100">Last 14 Days</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
            <XAxis
              dataKey="date"
              tickFormatter={formatDayLabel}
              tick={{ fill: '#8A847B', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#8A847B', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(198,93,58,0.07)' }} />
            <Bar dataKey="count" radius={[3, 3, 0, 0]} maxBarSize={24}>
              {barData.map((entry) => (
                <Cell
                  key={entry.date}
                  fill={entry.date === today ? '#C65D3A' : '#C65D3A80'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </article>
    </section>
  );
};
