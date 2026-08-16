-- ==============================================================================
-- CODEPATH Migration: Remove Avatar System from Supabase
-- Execute this script in your Supabase SQL Editor to drop all avatar objects.
-- ==============================================================================

-- 1. Drop trigger on avatars table if it exists
DROP TRIGGER IF EXISTS trg_avatars_updated_at ON public.avatars;

-- 2. Drop all RLS policies on public.avatars
DROP POLICY IF EXISTS "Users can select own avatar" ON public.avatars;
DROP POLICY IF EXISTS "Users can insert own avatar" ON public.avatars;
DROP POLICY IF EXISTS "Users can update own avatar" ON public.avatars;
DROP POLICY IF EXISTS "Users can delete own avatar" ON public.avatars;

-- 3. Drop avatars table (and any associated indexes/constraints)
DROP TABLE IF EXISTS public.avatars CASCADE;
