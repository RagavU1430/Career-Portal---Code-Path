// ==============================================================================
// CODEPATH Step 8: Daily Coding Data Catalog & Topic Normalization
// ==============================================================================

import type { DailyCodingProblem } from '../types/dailyCoding';

/**
 * 23 Official, Verified LeetCode Problems Seed Catalog
 */
export const curatedDailyCodingProblems: DailyCodingProblem[] = [
  // ─── BASIC PROGRAMMING ───
  {
    id: 'fizz-buzz',
    problemSlug: 'fizz-buzz',
    title: 'Fizz Buzz',
    leetcodeUrl: 'https://leetcode.com/problems/fizz-buzz/',
    difficulty: 'easy',
    topics: ['Basic Programming', 'Math', 'Strings'],
    shortDescription: 'Return a string array from 1 to n with Fizz for multiples of 3, Buzz for 5, and FizzBuzz for both.',
    primaryTopic: 'basic-programming',
    orderIndex: 1,
    isActive: true,
  },
  {
    id: 'contains-duplicate',
    problemSlug: 'contains-duplicate',
    title: 'Contains Duplicate',
    leetcodeUrl: 'https://leetcode.com/problems/contains-duplicate/',
    difficulty: 'easy',
    topics: ['Arrays', 'Hashing', 'Basic Programming'],
    shortDescription: 'Determine if any value appears at least twice in an integer array.',
    primaryTopic: 'basic-programming',
    orderIndex: 2,
    isActive: true,
  },

  // ─── ARRAYS ───
  {
    id: 'two-sum',
    problemSlug: 'two-sum',
    title: 'Two Sum',
    leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
    difficulty: 'easy',
    topics: ['Arrays', 'Hashing'],
    shortDescription: 'Find two numbers in an array that add up to a specific target value.',
    primaryTopic: 'arrays',
    orderIndex: 3,
    isActive: true,
  },
  {
    id: 'best-time-to-buy-and-sell-stock',
    problemSlug: 'best-time-to-buy-and-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    difficulty: 'easy',
    topics: ['Arrays', 'Basic Programming'],
    shortDescription: 'Maximize your profit by choosing a single day to buy and a later day to sell.',
    primaryTopic: 'arrays',
    orderIndex: 4,
    isActive: true,
  },
  {
    id: 'maximum-subarray',
    problemSlug: 'maximum-subarray',
    title: 'Maximum Subarray',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
    difficulty: 'medium',
    topics: ['Arrays', 'Dynamic Programming'],
    shortDescription: 'Find the contiguous subarray with the largest sum and return its sum.',
    primaryTopic: 'arrays',
    orderIndex: 5,
    isActive: true,
  },

  // ─── STRINGS ───
  {
    id: 'valid-anagram',
    problemSlug: 'valid-anagram',
    title: 'Valid Anagram',
    leetcodeUrl: 'https://leetcode.com/problems/valid-anagram/',
    difficulty: 'easy',
    topics: ['Strings', 'Hashing'],
    shortDescription: 'Given two strings s and t, determine if t is an anagram of s.',
    primaryTopic: 'strings',
    orderIndex: 6,
    isActive: true,
  },
  {
    id: 'valid-palindrome',
    problemSlug: 'valid-palindrome',
    title: 'Valid Palindrome',
    leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/',
    difficulty: 'easy',
    topics: ['Strings', 'Two Pointers'],
    shortDescription: 'Determine if a phrase reads the same backward after removing non-alphanumeric characters.',
    primaryTopic: 'strings',
    orderIndex: 7,
    isActive: true,
  },
  {
    id: 'longest-common-prefix',
    problemSlug: 'longest-common-prefix',
    title: 'Longest Common Prefix',
    leetcodeUrl: 'https://leetcode.com/problems/longest-common-prefix/',
    difficulty: 'easy',
    topics: ['Strings'],
    shortDescription: 'Find the longest common prefix string among an array of strings.',
    primaryTopic: 'strings',
    orderIndex: 8,
    isActive: true,
  },

  // ─── LINKED LISTS ───
  {
    id: 'reverse-linked-list',
    problemSlug: 'reverse-linked-list',
    title: 'Reverse Linked List',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
    difficulty: 'easy',
    topics: ['Linked Lists', 'Recursion'],
    shortDescription: 'Reverse a singly linked list and return its new head node.',
    primaryTopic: 'linked-lists',
    orderIndex: 9,
    isActive: true,
  },
  {
    id: 'merge-two-sorted-lists',
    problemSlug: 'merge-two-sorted-lists',
    title: 'Merge Two Sorted Lists',
    leetcodeUrl: 'https://leetcode.com/problems/merge-two-sorted-lists/',
    difficulty: 'easy',
    topics: ['Linked Lists', 'Recursion'],
    shortDescription: 'Merge two sorted linked lists into one sorted list and return its head.',
    primaryTopic: 'linked-lists',
    orderIndex: 10,
    isActive: true,
  },

  // ─── STACKS ───
  {
    id: 'valid-parentheses',
    problemSlug: 'valid-parentheses',
    title: 'Valid Parentheses',
    leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
    difficulty: 'easy',
    topics: ['Stacks', 'Strings'],
    shortDescription: 'Determine if the input string with bracket pairs is closed in the valid order.',
    primaryTopic: 'stacks',
    orderIndex: 11,
    isActive: true,
  },
  {
    id: 'min-stack',
    problemSlug: 'min-stack',
    title: 'Min Stack',
    leetcodeUrl: 'https://leetcode.com/problems/min-stack/',
    difficulty: 'medium',
    topics: ['Stacks', 'Design'],
    shortDescription: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.',
    primaryTopic: 'stacks',
    orderIndex: 12,
    isActive: true,
  },

  // ─── QUEUES ───
  {
    id: 'number-of-recent-calls',
    problemSlug: 'number-of-recent-calls',
    title: 'Number of Recent Calls',
    leetcodeUrl: 'https://leetcode.com/problems/number-of-recent-calls/',
    difficulty: 'easy',
    topics: ['Queues', 'Design'],
    shortDescription: 'Count the number of recent requests within a 3000 millisecond time window using a queue.',
    primaryTopic: 'queues',
    orderIndex: 13,
    isActive: true,
  },

  // ─── BINARY SEARCH & SEARCHING ───
  {
    id: 'binary-search',
    problemSlug: 'binary-search',
    title: 'Binary Search',
    leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
    difficulty: 'easy',
    topics: ['Binary Search', 'Searching', 'Arrays'],
    shortDescription: 'Search for a target value in a sorted array in O(log n) runtime complexity.',
    primaryTopic: 'binary-search',
    orderIndex: 14,
    isActive: true,
  },
  {
    id: 'search-insert-position',
    problemSlug: 'search-insert-position',
    title: 'Search Insert Position',
    leetcodeUrl: 'https://leetcode.com/problems/search-insert-position/',
    difficulty: 'easy',
    topics: ['Binary Search', 'Searching', 'Arrays'],
    shortDescription: 'Find the index of target in a sorted array, or where it would be inserted.',
    primaryTopic: 'binary-search',
    orderIndex: 15,
    isActive: true,
  },

  // ─── SORTING ───
  {
    id: 'sort-an-array',
    problemSlug: 'sort-an-array',
    title: 'Sort an Array',
    leetcodeUrl: 'https://leetcode.com/problems/sort-an-array/',
    difficulty: 'medium',
    topics: ['Sorting', 'Arrays'],
    shortDescription: 'Given an array of integers, sort the array in ascending order.',
    primaryTopic: 'sorting',
    orderIndex: 16,
    isActive: true,
  },

  // ─── TREES ───
  {
    id: 'maximum-depth-of-binary-tree',
    problemSlug: 'maximum-depth-of-binary-tree',
    title: 'Maximum Depth of Binary Tree',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
    difficulty: 'easy',
    topics: ['Trees', 'Recursion'],
    shortDescription: 'Find the maximum depth along the longest path from the root node to a leaf.',
    primaryTopic: 'trees',
    orderIndex: 17,
    isActive: true,
  },
  {
    id: 'invert-binary-tree',
    problemSlug: 'invert-binary-tree',
    title: 'Invert Binary Tree',
    leetcodeUrl: 'https://leetcode.com/problems/invert-binary-tree/',
    difficulty: 'easy',
    topics: ['Trees', 'Recursion'],
    shortDescription: 'Invert a binary tree so that all left and right children are swapped.',
    primaryTopic: 'trees',
    orderIndex: 18,
    isActive: true,
  },

  // ─── GRAPHS ───
  {
    id: 'number-of-islands',
    problemSlug: 'number-of-islands',
    title: 'Number of Islands',
    leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
    difficulty: 'medium',
    topics: ['Graphs', 'Breadth-First Search', 'Depth-First Search'],
    shortDescription: 'Count the number of connected islands in a 2D binary grid.',
    primaryTopic: 'graphs',
    orderIndex: 19,
    isActive: true,
  },
  {
    id: 'flood-fill',
    problemSlug: 'flood-fill',
    title: 'Flood Fill',
    leetcodeUrl: 'https://leetcode.com/problems/flood-fill/',
    difficulty: 'easy',
    topics: ['Graphs', 'Recursion'],
    shortDescription: 'Perform a flood fill algorithm on an image starting from pixel (sr, sc).',
    primaryTopic: 'graphs',
    orderIndex: 20,
    isActive: true,
  },

  // ─── RECURSION ───
  {
    id: 'fibonacci-number',
    problemSlug: 'fibonacci-number',
    title: 'Fibonacci Number',
    leetcodeUrl: 'https://leetcode.com/problems/fibonacci-number/',
    difficulty: 'easy',
    topics: ['Recursion', 'Dynamic Programming', 'Math'],
    shortDescription: 'Calculate the nth Fibonacci number where F(n) = F(n-1) + F(n-2).',
    primaryTopic: 'recursion',
    orderIndex: 21,
    isActive: true,
  },

  // ─── DYNAMIC PROGRAMMING ───
  {
    id: 'climbing-stairs',
    problemSlug: 'climbing-stairs',
    title: 'Climbing Stairs',
    leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
    difficulty: 'easy',
    topics: ['Dynamic Programming', 'Math'],
    shortDescription: 'Count how many distinct ways you can climb to the top of n steps taking 1 or 2 steps.',
    primaryTopic: 'dynamic-programming',
    orderIndex: 22,
    isActive: true,
  },
  {
    id: 'house-robber',
    problemSlug: 'house-robber',
    title: 'House Robber',
    leetcodeUrl: 'https://leetcode.com/problems/house-robber/',
    difficulty: 'medium',
    topics: ['Dynamic Programming', 'Arrays'],
    shortDescription: 'Determine the maximum amount of money you can rob along a street without triggering alarms.',
    primaryTopic: 'dynamic-programming',
    orderIndex: 23,
    isActive: true,
  },
];

/**
 * Topic normalization mapping
 */
const topicAliases: Record<string, string[]> = {
  arrays: [
    'array',
    'arrays',
    'array basics',
    'array manipulation',
    'arrays & lists',
    'two-pointer',
    'sliding window',
    'basic patterns',
    'beginner coding problems',
    'matrices',
    'nested loops',
  ],
  strings: [
    'string',
    'strings',
    'string basics',
    'string manipulation',
    'character',
    'text',
  ],
  'basic-programming': [
    'programming foundations',
    'what is programming',
    'how programs work',
    'programming languages',
    'variables',
    'data types',
    'operators & decision making',
    'operators',
    'arithmetic operators',
    'comparison operators',
    'logical operators',
    'if statements',
    'if/else',
    'nested conditions',
    'loops & functions',
    'for loop',
    'while loop',
    'break & continue',
    'functions',
    'parameters',
    'return values',
    'problem solving',
    'understanding problems',
    'breaking problems down',
    'algorithms',
    'pseudocode',
    'programming basics',
    'basic programming',
  ],
  'linked-lists': [
    'linked list',
    'linked lists',
    'singly linked list',
    'doubly linked list',
    'nodes',
    'pointers',
  ],
  stacks: [
    'stack',
    'stacks',
    'min stack',
    'parentheses',
    'lifo',
  ],
  queues: [
    'queue',
    'queues',
    'fifo',
    'deque',
  ],
  'binary-search': [
    'binary search',
    'searching',
    'search',
    'bsearch',
  ],
  sorting: [
    'sorting',
    'sort',
    'merge sort',
    'quick sort',
    'insertion sort',
  ],
  trees: [
    'tree',
    'trees',
    'binary tree',
    'binary search tree',
    'bst',
    'tree traversal',
  ],
  graphs: [
    'graph',
    'graphs',
    'bfs',
    'dfs',
    'breadth-first search',
    'depth-first search',
    'flood fill',
  ],
  recursion: [
    'recursion',
    'recursive',
    'call stack',
    'backtracking',
  ],
  'dynamic-programming': [
    'dynamic programming',
    'dp',
    'memoization',
    'tabulation',
  ],
};

const topicDisplayLabels: Record<string, string> = {
  arrays: 'Arrays',
  strings: 'Strings',
  'basic-programming': 'Programming Foundations',
  'linked-lists': 'Linked Lists',
  stacks: 'Stacks',
  queues: 'Queues',
  'binary-search': 'Binary Search',
  sorting: 'Sorting',
  trees: 'Trees',
  graphs: 'Graphs',
  recursion: 'Recursion',
  'dynamic-programming': 'Dynamic Programming',
};

/**
 * Normalizes any freeform learning topic, lesson name, or module name to a standard topic key.
 */
export function normalizeLearningTopic(rawTopic: string): string {
  if (!rawTopic) return 'basic-programming';
  const clean = rawTopic.trim().toLowerCase();

  for (const [canonicalKey, aliases] of Object.entries(topicAliases)) {
    if (canonicalKey === clean || aliases.some((alias) => clean.includes(alias) || alias.includes(clean))) {
      return canonicalKey;
    }
  }

  return 'basic-programming';
}

/**
 * Returns human-readable display label for a normalized topic key.
 */
export function getTopicDisplayLabel(normalizedKey: string): string {
  return topicDisplayLabels[normalizedKey] || 'Programming Foundations';
}

/**
 * Calm, realistic developer motivating messages for completion.
 */
export const calmMotivatingMessages: string[] = [
  'Nice work. One problem solved.',
  'Good job. Keep the momentum.',
  'Done for today. See you tomorrow.',
  'Small progress adds up.',
  'One more problem off the list.',
  'Clean execution. Keep building daily consistency.',
  'Good practice. One concept reinforced.',
];

export function getMotivatingMessage(dateStr: string, problemId: string): string {
  let hash = 0;
  const combined = `${dateStr}-${problemId}`;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % calmMotivatingMessages.length;
  return calmMotivatingMessages[index];
}
