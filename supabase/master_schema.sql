-- ==============================================================================
-- CODEPATH MASTER DATABASE SCHEMA (Steps 1 through 8)
-- Includes:
-- 1. Automatic Timestamp Updated Trigger
-- 2. User Profiles Table (public.profiles) + Auto-Creation Trigger on Auth Signup
-- 3. Lesson Progress Table (public.lesson_progress) + Constraints + Indexes
-- 4. Complete Row Level Security (RLS) Policies
-- 5. Practice Problems + Problem Progress (Step 8)
-- ==============================================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ==============================================================================
-- 1. UTILITY: AUTOMATIC UPDATED_AT TRIGGER FUNCTION
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- ==============================================================================
-- 2. USER PROFILES TABLE (public.profiles)
-- Synchronized with Supabase auth.users (Email, Google, GitHub)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'learner',
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable RLS for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles RLS Policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Auto-sync new users from auth.users to public.profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', '')
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
    avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
    updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ==============================================================================
-- 3. LEARNING PROGRESS TABLE (public.lesson_progress)
-- Stores real progress state per user per lesson
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  course_id TEXT NOT NULL,
  module_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('not_started', 'in_progress', 'completed')),
  started_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  CONSTRAINT lesson_progress_completed_at_required CHECK (status <> 'completed' OR completed_at IS NOT NULL),
  CONSTRAINT lesson_progress_not_started_completed_at_null CHECK (status <> 'not_started' OR completed_at IS NULL),
  CONSTRAINT lesson_progress_user_lesson_unique UNIQUE (user_id, lesson_id)
);

-- Performance Query Indexes
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_id ON public.lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_course ON public.lesson_progress(user_id, course_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_module ON public.lesson_progress(user_id, module_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_lesson ON public.lesson_progress(user_id, lesson_id);

-- Enable RLS for Lesson Progress
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- Lesson Progress RLS Policies
DROP POLICY IF EXISTS "Users can select own lesson progress" ON public.lesson_progress;
CREATE POLICY "Users can select own lesson progress"
  ON public.lesson_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own lesson progress" ON public.lesson_progress;
CREATE POLICY "Users can insert own lesson progress"
  ON public.lesson_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own lesson progress" ON public.lesson_progress;
CREATE POLICY "Users can update own lesson progress"
  ON public.lesson_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own lesson progress" ON public.lesson_progress;
CREATE POLICY "Users can delete own lesson progress"
  ON public.lesson_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Automatic updated_at trigger for lesson_progress
DROP TRIGGER IF EXISTS trg_lesson_progress_updated_at ON public.lesson_progress;
CREATE TRIGGER trg_lesson_progress_updated_at
  BEFORE UPDATE ON public.lesson_progress
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();


-- ==============================================================================
-- 4. PRACTICE PROBLEMS (public.problems)
-- Published coding-practice content for Step 8
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.problems (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  topics TEXT[] NOT NULL DEFAULT '{}',
  examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  constraints TEXT[] NOT NULL DEFAULT '{}',
  hints TEXT[] NOT NULL DEFAULT '{}',
  solution_explanation TEXT NOT NULL DEFAULT '',
  language_support TEXT[] NOT NULL DEFAULT '{}',
  is_published BOOLEAN NOT NULL DEFAULT false,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_problems_published_order ON public.problems(is_published, order_index);
CREATE INDEX IF NOT EXISTS idx_problems_difficulty ON public.problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_problems_topics ON public.problems USING GIN(topics);

ALTER TABLE public.problems ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read published problems" ON public.problems;
CREATE POLICY "Authenticated users can read published problems"
  ON public.problems FOR SELECT
  TO authenticated
  USING (is_published = true);

DROP TRIGGER IF EXISTS trg_problems_updated_at ON public.problems;
CREATE TRIGGER trg_problems_updated_at
  BEFORE UPDATE ON public.problems
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();


-- ==============================================================================
-- 5. PRACTICE PROGRESS (public.problem_progress)
-- User-owned status for coding-practice problems
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.problem_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  problem_id TEXT NOT NULL REFERENCES public.problems(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('not_started', 'attempted', 'solved')),
  started_at TIMESTAMPTZ,
  solved_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  CONSTRAINT problem_progress_solved_at_required CHECK (status <> 'solved' OR solved_at IS NOT NULL),
  CONSTRAINT problem_progress_not_started_solved_at_null CHECK (status <> 'not_started' OR solved_at IS NULL),
  CONSTRAINT problem_progress_user_problem_unique UNIQUE (user_id, problem_id)
);

CREATE INDEX IF NOT EXISTS idx_problem_progress_user_id ON public.problem_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_problem_progress_user_problem ON public.problem_progress(user_id, problem_id);
CREATE INDEX IF NOT EXISTS idx_problem_progress_user_status ON public.problem_progress(user_id, status);

ALTER TABLE public.problem_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can select own problem progress" ON public.problem_progress;
CREATE POLICY "Users can select own problem progress"
  ON public.problem_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own problem progress" ON public.problem_progress;
CREATE POLICY "Users can insert own problem progress"
  ON public.problem_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own problem progress" ON public.problem_progress;
CREATE POLICY "Users can update own problem progress"
  ON public.problem_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own problem progress" ON public.problem_progress;
CREATE POLICY "Users can delete own problem progress"
  ON public.problem_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

DROP TRIGGER IF EXISTS trg_problem_progress_updated_at ON public.problem_progress;
CREATE TRIGGER trg_problem_progress_updated_at
  BEFORE UPDATE ON public.problem_progress
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();


-- ==============================================================================
-- 6. DAILY CODING CHALLENGE (public.daily_coding_problems & daily_coding_progress)
-- Step 8: Topic-connected LeetCode daily coding practice with self-reported completion
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.daily_coding_problems (
  id TEXT PRIMARY KEY,
  problem_slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  leetcode_url TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  topics TEXT[] NOT NULL DEFAULT '{}',
  short_description TEXT NOT NULL,
  primary_topic TEXT NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_daily_coding_problems_topic ON public.daily_coding_problems(primary_topic);
CREATE INDEX IF NOT EXISTS idx_daily_coding_problems_active ON public.daily_coding_problems(is_active);

ALTER TABLE public.daily_coding_problems ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active daily coding problems" ON public.daily_coding_problems;
CREATE POLICY "Public can read active daily coding problems"
  ON public.daily_coding_problems FOR SELECT
  TO authenticated, anon
  USING (is_active = true);

CREATE TABLE IF NOT EXISTS public.daily_coding_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  problem_id TEXT NOT NULL REFERENCES public.daily_coding_problems(id) ON DELETE CASCADE,
  challenge_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status TEXT NOT NULL CHECK (status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
  completion_source TEXT NOT NULL DEFAULT 'self_reported',
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  CONSTRAINT daily_coding_user_date_unique UNIQUE (user_id, challenge_date)
);

CREATE INDEX IF NOT EXISTS idx_daily_coding_progress_user_id ON public.daily_coding_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_coding_progress_user_date ON public.daily_coding_progress(user_id, challenge_date);

ALTER TABLE public.daily_coding_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can select own daily coding progress" ON public.daily_coding_progress;
CREATE POLICY "Users can select own daily coding progress"
  ON public.daily_coding_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own daily coding progress" ON public.daily_coding_progress;
CREATE POLICY "Users can insert own daily coding progress"
  ON public.daily_coding_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own daily coding progress" ON public.daily_coding_progress;
CREATE POLICY "Users can update own daily coding progress"
  ON public.daily_coding_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own daily coding progress" ON public.daily_coding_progress;
CREATE POLICY "Users can delete own daily coding progress"
  ON public.daily_coding_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

DROP TRIGGER IF EXISTS trg_daily_coding_problems_updated_at ON public.daily_coding_problems;
CREATE TRIGGER trg_daily_coding_problems_updated_at
  BEFORE UPDATE ON public.daily_coding_problems
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_daily_coding_progress_updated_at ON public.daily_coding_progress;
CREATE TRIGGER trg_daily_coding_progress_updated_at
  BEFORE UPDATE ON public.daily_coding_progress
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();


