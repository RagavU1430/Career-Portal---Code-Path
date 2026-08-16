-- ==============================================================================
-- CODEPATH STEP 8: Coding Problems / Practice System
-- Creates published problem content and user-owned practice progress.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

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

CREATE INDEX IF NOT EXISTS idx_problems_published_order
  ON public.problems(is_published, order_index);
CREATE INDEX IF NOT EXISTS idx_problems_difficulty
  ON public.problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_problems_topics
  ON public.problems USING GIN(topics);

ALTER TABLE public.problems ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read published problems" ON public.problems;
CREATE POLICY "Authenticated users can read published problems"
  ON public.problems FOR SELECT
  TO authenticated
  USING (is_published = true);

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

CREATE INDEX IF NOT EXISTS idx_problem_progress_user_id
  ON public.problem_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_problem_progress_user_problem
  ON public.problem_progress(user_id, problem_id);
CREATE INDEX IF NOT EXISTS idx_problem_progress_user_status
  ON public.problem_progress(user_id, status);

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

DROP TRIGGER IF EXISTS trg_problems_updated_at ON public.problems;
CREATE TRIGGER trg_problems_updated_at
  BEFORE UPDATE ON public.problems
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

INSERT INTO public.problems (
  id,
  title,
  slug,
  description,
  difficulty,
  topics,
  examples,
  constraints,
  hints,
  solution_explanation,
  language_support,
  is_published,
  order_index
) VALUES
(
  'two-sum',
  'Two Sum',
  'two-sum',
  'Given a list of numbers and a target value, find the indexes of two different numbers that add up to the target.',
  'easy',
  ARRAY['Arrays', 'Hashing'],
  '[{"input":"nums = [2, 7, 11, 15], target = 9","output":"[0, 1]","explanation":"The values at indexes 0 and 1 are 2 and 7. They add up to 9."}]'::jsonb,
  ARRAY['2 <= nums.length <= 10,000', '-1,000,000 <= nums[i] <= 1,000,000', 'Exactly one valid pair exists in the starter version.'],
  ARRAY['Think about what number you need to pair with the current value.', 'Could you remember values you have already seen instead of checking every pair?'],
  'A direct approach compares every pair. A more efficient approach stores previously seen values so each new number can be matched against the value needed to reach the target.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  1
),
(
  'reverse-string',
  'Reverse a String',
  'reverse-string',
  'Return a new string with the characters of the input string in reverse order.',
  'easy',
  ARRAY['Strings'],
  '[{"input":"text = \"code\"","output":"\"edoc\"","explanation":"The first character becomes last, and the last character becomes first."}]'::jsonb,
  ARRAY['0 <= text.length <= 10,000', 'The string may contain letters, digits, spaces, or symbols.'],
  ARRAY['Look at the characters from the end toward the beginning.', 'A two-pointer idea can reverse characters by swapping from both ends.'],
  'The core idea is to process characters in the opposite order. Some languages provide built-in helpers, but practicing the manual logic builds stronger fundamentals.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  2
),
(
  'find-maximum',
  'Find Maximum Element',
  'find-maximum',
  'Given a list of numbers, find and return the largest value in the list.',
  'easy',
  ARRAY['Arrays', 'Basic Programming'],
  '[{"input":"numbers = [4, 9, 2, 12, 7]","output":"12","explanation":"12 is greater than every other value in the list."}]'::jsonb,
  ARRAY['1 <= numbers.length <= 10,000', '-1,000,000 <= numbers[i] <= 1,000,000'],
  ARRAY['Keep track of the best value seen so far.', 'Update your answer only when you find a larger number.'],
  'Start with the first number as the current maximum, scan the rest of the list, and replace the maximum whenever a larger value appears.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  3
),
(
  'merge-two-sorted-arrays',
  'Merge Two Sorted Arrays',
  'merge-two-sorted-arrays',
  'Combine two sorted arrays into one sorted array.',
  'easy',
  ARRAY['Arrays', 'Sorting'],
  '[{"input":"a = [1, 3, 5], b = [2, 4, 6]","output":"[1, 2, 3, 4, 5, 6]","explanation":"The output contains every value from both arrays in sorted order."}]'::jsonb,
  ARRAY['0 <= a.length, b.length <= 10,000', 'Both input arrays are already sorted in non-decreasing order.'],
  ARRAY['Compare the current smallest remaining value from each array.', 'Move forward in the array whose value you just used.'],
  'Use two indexes, one for each array. At each step, choose the smaller current value and advance only that array index.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  4
),
(
  'fibonacci-number',
  'Fibonacci Number',
  'fibonacci-number',
  'Find the nth Fibonacci number, where each number is the sum of the two numbers before it.',
  'easy',
  ARRAY['Recursion', 'Dynamic Programming', 'Math'],
  '[{"input":"n = 6","output":"8","explanation":"The sequence starts 0, 1, 1, 2, 3, 5, 8."}]'::jsonb,
  ARRAY['0 <= n <= 45', 'Use F(0) = 0 and F(1) = 1.'],
  ARRAY['Write down the first few values in the sequence.', 'Avoid recomputing the same smaller Fibonacci values repeatedly.'],
  'The mathematical definition is recursive, but an iterative or memoized approach avoids repeated work and is easier to scale.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  5
),
(
  'contains-duplicate',
  'Contains Duplicate',
  'contains-duplicate',
  'Determine whether a list contains the same value more than once.',
  'easy',
  ARRAY['Arrays', 'Hashing'],
  '[{"input":"numbers = [1, 2, 3, 2]","output":"true","explanation":"The value 2 appears twice."}]'::jsonb,
  ARRAY['0 <= numbers.length <= 100,000', '-1,000,000 <= numbers[i] <= 1,000,000'],
  ARRAY['What would you need to remember while scanning the list?', 'A set can tell you whether a value has already appeared.'],
  'Scan each number and store values you have already seen. If a value appears again, a duplicate exists.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  6
),
(
  'valid-parentheses',
  'Valid Parentheses',
  'valid-parentheses',
  'Given a string containing brackets, determine whether every opening bracket is closed in the correct order.',
  'medium',
  ARRAY['Strings', 'Stacks'],
  '[{"input":"s = \"({[]})\"","output":"true","explanation":"Every bracket closes in the reverse order it was opened."},{"input":"s = \"([)]\"","output":"false","explanation":"The closing order does not match the most recent opening bracket."}]'::jsonb,
  ARRAY['0 <= s.length <= 10,000', 's contains only parentheses, square brackets, and curly braces.'],
  ARRAY['The most recent opening bracket must be matched first.', 'A stack naturally stores items in last-in, first-out order.'],
  'Push opening brackets onto a stack. When a closing bracket appears, it must match the top of the stack. The string is valid only when all brackets match and the stack ends empty.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  7
),
(
  'binary-search',
  'Binary Search',
  'binary-search',
  'Find the index of a target value in a sorted array using repeated halving.',
  'medium',
  ARRAY['Searching', 'Arrays'],
  '[{"input":"numbers = [1, 3, 5, 7, 9], target = 7","output":"3","explanation":"The target value 7 appears at index 3."},{"input":"numbers = [1, 3, 5], target = 4","output":"-1","explanation":"4 is not present in the array."}]'::jsonb,
  ARRAY['0 <= numbers.length <= 100,000', 'The array is sorted in ascending order.', 'Return -1 if the target is not found.'],
  ARRAY['Compare the target with the middle value.', 'After each comparison, one half of the search space can be ignored.'],
  'Maintain left and right boundaries. Compare the middle value with the target, then keep only the half where the target could still exist.',
  ARRAY['Python', 'JavaScript', 'Java', 'C', 'C++'],
  true,
  8
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  difficulty = EXCLUDED.difficulty,
  topics = EXCLUDED.topics,
  examples = EXCLUDED.examples,
  constraints = EXCLUDED.constraints,
  hints = EXCLUDED.hints,
  solution_explanation = EXCLUDED.solution_explanation,
  language_support = EXCLUDED.language_support,
  is_published = EXCLUDED.is_published,
  order_index = EXCLUDED.order_index,
  updated_at = now();
