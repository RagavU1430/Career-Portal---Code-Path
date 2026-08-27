-- ==============================================================================
-- CODEPATH MIGRATION: Gamification (Phase 1)
-- Adds streak tracking, XP points, and level to user profiles.
-- Apply this in the Supabase SQL editor (Database -> SQL editor -> New query).
-- ==============================================================================

-- 1. Add gamification columns to profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS streak_count    INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS last_active_date DATE,
  ADD COLUMN IF NOT EXISTS xp_points       INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS level           INTEGER NOT NULL DEFAULT 1;

-- 2. Core streak + XP update function
CREATE OR REPLACE FUNCTION public.update_user_gamification(p_user_id UUID, p_xp_gain INTEGER)
RETURNS void AS $$
DECLARE
  v_last_date DATE;
  v_streak    INTEGER;
  v_today     DATE := CURRENT_DATE;
  v_new_xp    INTEGER;
  v_new_level INTEGER;
BEGIN
  SELECT last_active_date, streak_count, xp_points
    INTO v_last_date, v_streak, v_new_xp
    FROM public.profiles
   WHERE id = p_user_id
     FOR UPDATE;

  IF v_last_date IS NULL THEN
    v_streak := 1;
  ELSIF v_last_date = v_today THEN
    NULL;
  ELSIF v_last_date = v_today - INTERVAL '1 day' THEN
    v_streak := v_streak + 1;
  ELSE
    v_streak := 1;
  END IF;

  v_new_xp := COALESCE(v_new_xp, 0) + p_xp_gain;
  v_new_level := LEAST(FLOOR(v_new_xp / 100)::INTEGER + 1, 99);

  UPDATE public.profiles
     SET streak_count     = v_streak,
         last_active_date = v_today,
         xp_points        = v_new_xp,
         level            = v_new_level,
         updated_at       = now()
   WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Trigger: lesson completions
CREATE OR REPLACE FUNCTION public.trg_lesson_completed_gamification()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' AND (OLD.status IS DISTINCT FROM 'completed') THEN
    PERFORM public.update_user_gamification(NEW.user_id, 20);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_lesson_gamification ON public.lesson_progress;
CREATE TRIGGER trg_lesson_gamification
  AFTER INSERT OR UPDATE ON public.lesson_progress
  FOR EACH ROW EXECUTE FUNCTION public.trg_lesson_completed_gamification();

-- 4. Trigger: daily coding completions
CREATE OR REPLACE FUNCTION public.trg_daily_coding_completed_gamification()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' AND (OLD.status IS DISTINCT FROM 'completed') THEN
    PERFORM public.update_user_gamification(NEW.user_id, 15);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_daily_coding_gamification ON public.daily_coding_progress;
CREATE TRIGGER trg_daily_coding_gamification
  AFTER INSERT OR UPDATE ON public.daily_coding_progress
  FOR EACH ROW EXECUTE FUNCTION public.trg_daily_coding_completed_gamification();

-- 5. Safe RPC for client-side reads
CREATE OR REPLACE FUNCTION public.rpc_get_game_profile(p_user_id UUID)
RETURNS TABLE (
  streak_count     INTEGER,
  last_active_date DATE,
  xp_points        INTEGER,
  level            INTEGER
) AS $$
  SELECT streak_count, last_active_date, xp_points, level
    FROM public.profiles
   WHERE id = p_user_id;
$$ LANGUAGE sql SECURITY DEFINER;

GRANT EXECUTE ON FUNCTION public.rpc_get_game_profile(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_user_gamification(UUID, INTEGER) TO authenticated;
