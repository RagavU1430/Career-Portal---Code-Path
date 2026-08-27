// ==============================================================================
// CODEPATH Phase 1: Gamification Service
// Reads streak/XP/level from profiles via Supabase RPC.
// Includes dev-mode localStorage bypass matching the existing pattern.
// ==============================================================================

import { supabase } from '../lib/supabase';
import type { UserGameProfile } from '../types/gamification';

const DEV_USER_ID = '00000000-0000-0000-0000-000000000001';
const DEV_GAME_KEY = 'codepath_dev_game_profile';

/** Default game profile for new / unauthenticated users */
const DEFAULT_PROFILE: UserGameProfile = {
  streakCount: 0,
  lastActiveDate: null,
  xpPoints: 0,
  level: 1,
};

// ─── Dev-mode helpers ─────────────────────────────────────────────────────────

function getDevGameProfile(): UserGameProfile {
  try {
    const raw = localStorage.getItem(DEV_GAME_KEY);
    return raw ? (JSON.parse(raw) as UserGameProfile) : { ...DEFAULT_PROFILE };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

function saveDevGameProfile(profile: UserGameProfile): void {
  try {
    localStorage.setItem(DEV_GAME_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Simulate a streak/XP update in dev mode (called client-side on lesson complete).
 * The real implementation uses Postgres triggers; this mirrors the logic locally.
 */
export function devRecordActivity(xpGain: number): UserGameProfile {
  const profile = getDevGameProfile();
  const today = new Date().toISOString().split('T')[0];

  let newStreak = profile.streakCount;
  if (!profile.lastActiveDate) {
    newStreak = 1;
  } else if (profile.lastActiveDate === today) {
    // Already active today — keep streak, still award XP
  } else {
    const last = new Date(profile.lastActiveDate);
    const diff = (new Date(today).getTime() - last.getTime()) / 86_400_000;
    newStreak = diff <= 1 ? profile.streakCount + 1 : 1;
  }

  const newXp = profile.xpPoints + xpGain;
  const newLevel = Math.min(Math.floor(newXp / 100) + 1, 99);

  const updated: UserGameProfile = {
    streakCount: newStreak,
    lastActiveDate: today,
    xpPoints: newXp,
    level: newLevel,
  };
  saveDevGameProfile(updated);
  return updated;
}

// ─── Public API ────────────────────────────────────────────────────────────────

/**
 * Fetch the current user's gamification profile.
 * Returns the dev-mode profile for the developer bypass user.
 */
export async function fetchGameProfile(
  userId: string
): Promise<{ data: UserGameProfile | null; error: string | null }> {
  if (!userId) return { data: { ...DEFAULT_PROFILE }, error: null };

  // Developer mode: read from localStorage
  if (userId === DEV_USER_ID) {
    return { data: getDevGameProfile(), error: null };
  }

  try {
    const { data, error } = await supabase.rpc('rpc_get_game_profile', {
      p_user_id: userId,
    });

    if (error || !data || (Array.isArray(data) && data.length === 0)) {
      // Profile might not have gamification columns yet (pre-migration)
      return { data: { ...DEFAULT_PROFILE }, error: null };
    }

    const row = Array.isArray(data) ? data[0] : data;
    return {
      data: {
        streakCount: row.streak_count ?? 0,
        lastActiveDate: row.last_active_date ?? null,
        xpPoints: row.xp_points ?? 0,
        level: row.level ?? 1,
      },
      error: null,
    };
  } catch (err) {
    console.warn('[gamificationService] fetchGameProfile error:', err);
    return { data: { ...DEFAULT_PROFILE }, error: null };
  }
}
