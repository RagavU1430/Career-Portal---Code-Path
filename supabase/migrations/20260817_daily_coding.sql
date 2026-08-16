-- ==============================================================================
-- CODEPATH STEP 8: Daily Coding Challenge / LeetCode Practice System
-- Creates daily coding problem catalog and user daily progress tracking.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Daily Coding Problems Catalog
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

-- 2. Daily Coding User Progress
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

-- 3. Seed Curated Official LeetCode Challenges
INSERT INTO public.daily_coding_problems (
  id,
  problem_slug,
  title,
  leetcode_url,
  difficulty,
  topics,
  short_description,
  primary_topic,
  order_index,
  is_active
) VALUES
(
  'two-sum',
  'two-sum',
  'Two Sum',
  'https://leetcode.com/problems/two-sum/',
  'easy',
  ARRAY['Arrays', 'Hashing'],
  'Find two numbers in an array that add up to a specific target value.',
  'arrays',
  1,
  true
),
(
  'contains-duplicate',
  'contains-duplicate',
  'Contains Duplicate',
  'https://leetcode.com/problems/contains-duplicate/',
  'easy',
  ARRAY['Arrays', 'Hashing', 'Basic Programming'],
  'Determine if any value appears at least twice in an integer array.',
  'arrays',
  2,
  true
),
(
  'best-time-to-buy-and-sell-stock',
  'best-time-to-buy-and-sell-stock',
  'Best Time to Buy and Sell Stock',
  'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
  'easy',
  ARRAY['Arrays', 'Basic Programming'],
  'Maximize your profit by choosing a single day to buy and a later day to sell.',
  'arrays',
  3,
  true
),
(
  'maximum-subarray',
  'maximum-subarray',
  'Maximum Subarray',
  'https://leetcode.com/problems/maximum-subarray/',
  'medium',
  ARRAY['Arrays', 'Dynamic Programming'],
  'Find the contiguous subarray with the largest sum and return its sum.',
  'arrays',
  4,
  true
),
(
  'valid-anagram',
  'valid-anagram',
  'Valid Anagram',
  'https://leetcode.com/problems/valid-anagram/',
  'easy',
  ARRAY['Strings', 'Hashing'],
  'Given two strings s and t, determine if t is an anagram of s.',
  'strings',
  5,
  true
),
(
  'valid-palindrome',
  'valid-palindrome',
  'Valid Palindrome',
  'https://leetcode.com/problems/valid-palindrome/',
  'easy',
  ARRAY['Strings', 'Two Pointers'],
  'Determine if a phrase reads the same backward after removing non-alphanumeric characters.',
  'strings',
  6,
  true
),
(
  'longest-common-prefix',
  'longest-common-prefix',
  'Longest Common Prefix',
  'https://leetcode.com/problems/longest-common-prefix/',
  'easy',
  ARRAY['Strings'],
  'Find the longest common prefix string among an array of strings.',
  'strings',
  7,
  true
),
(
  'reverse-linked-list',
  'reverse-linked-list',
  'Reverse Linked List',
  'https://leetcode.com/problems/reverse-linked-list/',
  'easy',
  ARRAY['Linked Lists', 'Recursion'],
  'Reverse a singly linked list and return its new head node.',
  'linked-lists',
  8,
  true
),
(
  'merge-two-sorted-lists',
  'merge-two-sorted-lists',
  'Merge Two Sorted Lists',
  'https://leetcode.com/problems/merge-two-sorted-lists/',
  'easy',
  ARRAY['Linked Lists', 'Recursion'],
  'Merge two sorted linked lists into one sorted list and return its head.',
  'linked-lists',
  9,
  true
),
(
  'valid-parentheses',
  'valid-parentheses',
  'Valid Parentheses',
  'https://leetcode.com/problems/valid-parentheses/',
  'easy',
  ARRAY['Stacks', 'Strings'],
  'Determine if the input string with bracket pairs is closed in the valid order.',
  'stacks',
  10,
  true
),
(
  'min-stack',
  'min-stack',
  'Min Stack',
  'https://leetcode.com/problems/min-stack/',
  'medium',
  ARRAY['Stacks', 'Design'],
  'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.',
  'stacks',
  11,
  true
),
(
  'number-of-recent-calls',
  'number-of-recent-calls',
  'Number of Recent Calls',
  'https://leetcode.com/problems/number-of-recent-calls/',
  'easy',
  ARRAY['Queues', 'Design'],
  'Count the number of recent requests within a 3000 millisecond time window using a queue.',
  'queues',
  12,
  true
),
(
  'binary-search',
  'binary-search',
  'Binary Search',
  'https://leetcode.com/problems/binary-search/',
  'easy',
  ARRAY['Binary Search', 'Searching', 'Arrays'],
  'Search for a target value in a sorted array in O(log n) runtime complexity.',
  'binary-search',
  13,
  true
),
(
  'search-insert-position',
  'search-insert-position',
  'Search Insert Position',
  'https://leetcode.com/problems/search-insert-position/',
  'easy',
  ARRAY['Binary Search', 'Searching', 'Arrays'],
  'Find the index of target in a sorted array, or where it would be inserted.',
  'binary-search',
  14,
  true
),
(
  'sort-an-array',
  'sort-an-array',
  'Sort an Array',
  'https://leetcode.com/problems/sort-an-array/',
  'medium',
  ARRAY['Sorting', 'Arrays'],
  'Given an array of integers, sort the array in ascending order.',
  'sorting',
  15,
  true
),
(
  'maximum-depth-of-binary-tree',
  'maximum-depth-of-binary-tree',
  'Maximum Depth of Binary Tree',
  'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
  'easy',
  ARRAY['Trees', 'Recursion'],
  'Find the maximum depth along the longest path from the root node to a leaf.',
  'trees',
  16,
  true
),
(
  'invert-binary-tree',
  'invert-binary-tree',
  'Invert Binary Tree',
  'https://leetcode.com/problems/invert-binary-tree/',
  'easy',
  ARRAY['Trees', 'Recursion'],
  'Invert a binary tree so that all left and right children are swapped.',
  'trees',
  17,
  true
),
(
  'number-of-islands',
  'number-of-islands',
  'Number of Islands',
  'https://leetcode.com/problems/number-of-islands/',
  'medium',
  ARRAY['Graphs', 'Breadth-First Search', 'Depth-First Search'],
  'Count the number of connected islands in a 2D binary grid.',
  'graphs',
  18,
  true
),
(
  'flood-fill',
  'flood-fill',
  'Flood Fill',
  'https://leetcode.com/problems/flood-fill/',
  'easy',
  ARRAY['Graphs', 'Recursion'],
  'Perform a flood fill algorithm on an image starting from pixel (sr, sc).',
  'graphs',
  19,
  true
),
(
  'fibonacci-number',
  'fibonacci-number',
  'Fibonacci Number',
  'https://leetcode.com/problems/fibonacci-number/',
  'easy',
  ARRAY['Recursion', 'Dynamic Programming', 'Math'],
  'Calculate the nth Fibonacci number where F(n) = F(n-1) + F(n-2).',
  'recursion',
  20,
  true
),
(
  'climbing-stairs',
  'climbing-stairs',
  'Climbing Stairs',
  'https://leetcode.com/problems/climbing-stairs/',
  'easy',
  ARRAY['Dynamic Programming', 'Math'],
  'Count how many distinct ways you can climb to the top of n steps taking 1 or 2 steps.',
  'dynamic-programming',
  21,
  true
),
(
  'house-robber',
  'house-robber',
  'House Robber',
  'https://leetcode.com/problems/house-robber/',
  'medium',
  ARRAY['Dynamic Programming', 'Arrays'],
  'Determine the maximum amount of money you can rob along a street without triggering alarms.',
  'dynamic-programming',
  22,
  true
),
(
  'fizz-buzz',
  'fizz-buzz',
  'Fizz Buzz',
  'https://leetcode.com/problems/fizz-buzz/',
  'easy',
  ARRAY['Basic Programming', 'Math', 'Strings'],
  'Return a string array from 1 to n with Fizz for multiples of 3, Buzz for 5, and FizzBuzz for both.',
  'basic-programming',
  23,
  true
)
ON CONFLICT (id) DO UPDATE SET
  problem_slug = EXCLUDED.problem_slug,
  title = EXCLUDED.title,
  leetcode_url = EXCLUDED.leetcode_url,
  difficulty = EXCLUDED.difficulty,
  topics = EXCLUDED.topics,
  short_description = EXCLUDED.short_description,
  primary_topic = EXCLUDED.primary_topic,
  order_index = EXCLUDED.order_index,
  is_active = EXCLUDED.is_active,
  updated_at = now();
