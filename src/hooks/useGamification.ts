// ==============================================================================
// CODEPATH Phase 1: useGamification Hook
// Manages reactive gamification state: streak, XP, level, milestones.
// ==============================================================================

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from './useAuth';
import { fetchGameProfile, devRecordActivity } from '../services/gamificationService';
import type { UserGameProfile, MilestoneEvent } from '../types/gamification';

const STREAK_MILESTONES = [7, 14, 30, 60, 100];

export interface UseGamificationReturn {
  /** Current streak in days */
  streakCount: number;
  /** Whether the user has been active today */
  isActiveToday: boolean;
  /** Total XP points accumulated */
  xpPoints: number;
  /** Current level (1–99) */
  level: number;
  /** XP progress within the current level (0–99) */
  xpProgress: number;
  /** XP required to reach the next level */
  xpToNextLevel: number;
  /** Active milestone to display (null if none) */
  milestone: MilestoneEvent | null;
  /** Call this to dismiss the milestone modal */
  dismissMilestone: () => void;
  /** Trigger a dev-mode activity record (no-op for real users) */
  devSimulateActivity: (xpGain?: number) => void;
}

export const useGamification = (): UseGamificationReturn => {
  const { user } = useAuth();
  const prevLevelRef = useRef<number | null>(null);
  const prevStreakRef = useRef<number | null>(null);

  const [profile, setProfile] = useState<UserGameProfile>({
    streakCount: 0,
    lastActiveDate: null,
    xpPoints: 0,
    level: 1,
  });
  const [milestone, setMilestone] = useState<MilestoneEvent | null>(null);

  const checkMilestones = useCallback(
    (incoming: UserGameProfile) => {
      const prevLevel = prevLevelRef.current;
      const prevStreak = prevStreakRef.current;

      // Level-up milestone
      if (prevLevel !== null && incoming.level > prevLevel) {
        setMilestone({
          type: 'level_up',
          title: `Level ${incoming.level} Reached! 🚀`,
          message: `You've earned ${incoming.xpPoints} XP and reached Level ${incoming.level}. Keep building!`,
        });
      }
      // Streak milestone
      else if (prevStreak !== null && STREAK_MILESTONES.includes(incoming.streakCount)) {
        const prev = prevStreak < incoming.streakCount;
        if (prev) {
          setMilestone({
            type: 'streak',
            title: `${incoming.streakCount}-Day Streak! 🔥`,
            message:
              incoming.streakCount === 7
                ? 'One full week of consistent coding. That compounds.'
                : `${incoming.streakCount} days straight. Remarkable consistency.`,
          });
        }
      }

      prevLevelRef.current = incoming.level;
      prevStreakRef.current = incoming.streakCount;
    },
    []
  );

  const loadProfile = useCallback(async () => {
    if (!user) return;
    const { data } = await fetchGameProfile(user.id);
    if (data) {
      checkMilestones(data);
      setProfile(data);
    }
  }, [user, checkMilestones]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const dismissMilestone = useCallback(() => {
    setMilestone(null);
  }, []);

  // Dev-mode simulation (no-op for real Supabase users; triggers handle real updates)
  const devSimulateActivity = useCallback(
    (xpGain = 20) => {
      if (user?.id !== '00000000-0000-0000-0000-000000000001') return;
      const updated = devRecordActivity(xpGain);
      checkMilestones(updated);
      setProfile(updated);
    },
    [user, checkMilestones]
  );

  // Derived values
  const isActiveToday =
    profile.lastActiveDate === new Date().toISOString().split('T')[0];
  const xpProgress = profile.xpPoints % 100;
  const xpToNextLevel = 100 - xpProgress;

  return {
    streakCount: profile.streakCount,
    isActiveToday,
    xpPoints: profile.xpPoints,
    level: profile.level,
    xpProgress,
    xpToNextLevel,
    milestone,
    dismissMilestone,
    devSimulateActivity,
  };
};
