// ==============================================================================
// CODEPATH Phase 2: ActivityHeatmap
// GitHub-style contribution calendar derived from progressMap (no extra DB query).
// Shows the past 52 weeks (364 days) of lesson completions + daily coding activity.
// ==============================================================================

import React, { useMemo, useState } from 'react';
import { useProgress } from '../../hooks/useProgress';

/** Returns a YYYY-MM-DD string for a given Date */
function toDateStr(d: Date): string {
  return d.toISOString().split('T')[0];
}

/** Returns number of activity events per day string */
function buildActivityMap(
  progressMap: Record<string, { completedAt?: string | null; status: string }>
): Record<string, number> {
  const map: Record<string, number> = {};
  Object.values(progressMap).forEach((p) => {
    if (p.status === 'completed' && p.completedAt) {
      const day = p.completedAt.split('T')[0];
      map[day] = (map[day] ?? 0) + 1;
    }
  });
  return map;
}

/** Color intensity based on activity count (matches warm earth palette) */
function getColor(count: number): string {
  if (count === 0) return 'bg-slate-800';
  if (count === 1) return 'bg-primary/30';
  if (count === 2) return 'bg-primary/55';
  if (count <= 4) return 'bg-primary/75';
  return 'bg-primary';
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface HeatCell {
  dateStr: string;
  displayDate: string;
  count: number;
  weekIndex: number;
  dayOfWeek: number;
}

export const ActivityHeatmap: React.FC = () => {
  const { progressMap } = useProgress();
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);

  const { cells, monthLabels, totalActivity } = useMemo(() => {
    const actMap = buildActivityMap(progressMap);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Start exactly 52 weeks (364 days) ago from the most recent Sunday
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 363);
    // Align to Sunday
    startDate.setDate(startDate.getDate() - startDate.getDay());

    const cells: HeatCell[] = [];
    const monthLabels: { label: string; weekIndex: number }[] = [];
    let seenMonths = new Set<string>();
    let weekIndex = 0;
    let dayIndex = 0;

    const cursor = new Date(startDate);
    while (cursor <= today) {
      const dayOfWeek = cursor.getDay();
      if (dayOfWeek === 0 && dayIndex > 0) weekIndex++;

      const dateStr = toDateStr(cursor);
      const monthKey = `${cursor.getFullYear()}-${cursor.getMonth()}`;
      if (!seenMonths.has(monthKey) && dayOfWeek <= 2) {
        seenMonths.add(monthKey);
        monthLabels.push({ label: MONTHS[cursor.getMonth()], weekIndex });
      }

      cells.push({
        dateStr,
        displayDate: cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        count: actMap[dateStr] ?? 0,
        weekIndex,
        dayOfWeek,
      });

      cursor.setDate(cursor.getDate() + 1);
      dayIndex++;
    }

    const totalActivity = Object.values(actMap).reduce((a, b) => a + b, 0);
    return { cells, monthLabels, totalActivity };
  }, [progressMap]);

  // Organize cells into columns (weeks)
  const weeks = useMemo(() => {
    const map: Record<number, HeatCell[]> = {};
    cells.forEach((c) => {
      if (!map[c.weekIndex]) map[c.weekIndex] = [];
      map[c.weekIndex].push(c);
    });
    return Object.values(map);
  }, [cells]);

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
            Activity
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-slate-100">Learning Heatmap</h2>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {totalActivity} lesson{totalActivity !== 1 ? 's' : ''} completed
        </span>
      </div>

      {/* Grid */}
      <div className="relative overflow-x-auto">
        {/* Month labels */}
        <div className="flex ml-8 mb-1 gap-[2px] min-w-max">
          {(() => {
            let lastLabel = -1;
            return weeks.map((_, wi) => {
              const ml = monthLabels.find((m) => m.weekIndex === wi);
              if (ml && wi !== lastLabel) {
                lastLabel = wi;
                return (
                  <div key={wi} className="w-[10px] text-[9px] text-slate-500 font-mono" style={{ minWidth: 10 }}>
                    {ml.label}
                  </div>
                );
              }
              return <div key={wi} className="w-[10px]" style={{ minWidth: 10 }} />;
            });
          })()}
        </div>

        <div className="flex gap-[2px] min-w-max">
          {/* Day-of-week labels */}
          <div className="flex flex-col gap-[2px] mr-1">
            {DAYS_OF_WEEK.map((d, i) => (
              <div
                key={d}
                className="h-[10px] text-[9px] text-slate-600 font-mono leading-none flex items-center"
              >
                {i % 2 === 1 ? d.slice(0, 1) : ''}
              </div>
            ))}
          </div>

          {/* Week columns */}
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[2px]">
              {/* Fill empty slots at the start of the first week */}
              {week[0]?.dayOfWeek > 0 && wi === 0 &&
                Array.from({ length: week[0].dayOfWeek }).map((_, i) => (
                  <div key={`pad-${i}`} className="h-[10px] w-[10px]" />
                ))
              }
              {week.map((cell) => (
                <div
                  key={cell.dateStr}
                  className={`h-[10px] w-[10px] rounded-[2px] cursor-default transition-opacity hover:opacity-80 ${getColor(cell.count)}`}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setTooltip({
                      text: `${cell.displayDate}: ${cell.count} lesson${cell.count !== 1 ? 's' : ''}`,
                      x: rect.left,
                      y: rect.top - 28,
                    });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip (fixed position) */}
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-200 shadow-lg font-mono"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.text}
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-2 justify-end">
        <span className="text-[10px] text-slate-600">Less</span>
        {['bg-slate-800', 'bg-primary/30', 'bg-primary/55', 'bg-primary/75', 'bg-primary'].map((c, i) => (
          <div key={i} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />
        ))}
        <span className="text-[10px] text-slate-600">More</span>
      </div>
    </section>
  );
};
