// ==============================================================================
// CODEPATH Phase 1: Gamification Types
// ==============================================================================

export interface UserGameProfile {
  streakCount: number;
  lastActiveDate: string | null; // ISO date string YYYY-MM-DD
  xpPoints: number;
  level: number;
}

export interface StreakInfo {
  count: number;
  isActiveToday: boolean;
}

/** Fired when the user crosses a notable milestone */
export interface MilestoneEvent {
  type: 'streak' | 'level_up';
  /** Human-readable title, e.g. "7-Day Streak!" or "Level 3!" */
  title: string;
  /** Short motivating message */
  message: string;
}
