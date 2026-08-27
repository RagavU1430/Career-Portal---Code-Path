import type { Course } from '../types/course';
import { oopCourse } from './courses/oop';
import { dsaCourse } from './courses/dsa';
import { sqlDatabasesCourse } from './courses/sqlDatabases';
import { csFundamentalsCourse } from './courses/csFundamentals';
import { dataScienceCourse } from './courses/dataScience';
import { aiMlCourse } from './courses/aiMl';
import { cloudDeploymentCourse } from './courses/cloudDeployment';
import { projectsCourse } from './courses/projects';
import { jobReadyCourse } from './courses/jobReady';

const programmingFundamentalsCourse: Course = {
  id: 'programming-fundamentals',
  title: 'Programming Fundamentals',
  subtitle: 'Build the foundation you need to become a confident programmer.',
  description:
    "Programming Fundamentals is the starting point of the CODEPATH learning journey. You'll learn how programs work, how to use variables and data types, how to make decisions, repeat operations, write functions, and solve basic programming problems.",
  level: 'Beginner',
  category: 'Programming',
  estimatedTime: '10-15 Hours',
  skills: ['Python', 'Java', 'C', 'Problem Solving'],
  status: 'available',
  whatYoullLearn: [
    'Understand programming fundamentals',
    'Work with variables and data types',
    'Use operators',
    'Write conditional statements',
    'Use loops',
    'Create functions',
    'Understand basic problem solving',
    'Build a strong foundation for OOP and DSA',
  ],
  modules: [
    {
      id: 'programming-foundations',
      courseId: 'programming-fundamentals',
      order: 1,
      title: 'Programming Foundations',
      subtitle: 'Learn the basic concepts required to start programming',
      description:
        'Understand what programming is, how programs execute, how languages differ, and how variables store data.',
      estimatedTime: '2 Hours',
      status: 'available',
      objectives: [
        'Explain what programming is.',
        'Understand how programs execute.',
        'Identify common programming languages.',
        'Explain variables.',
        'Identify common data types.',
        'Understand the purpose of variables in programs.',
      ],
      topics: [
        {
          id: 'what-is-programming',
          moduleId: 'programming-foundations',
          order: 1,
          title: 'What is Programming?',
          description:
            'Understand what computer programs are and how code is used to solve real-world problems.',
          estimatedTime: '10-15 mins',
          status: 'available',
        },
        {
          id: 'how-programs-work',
          moduleId: 'programming-foundations',
          order: 2,
          title: 'How Programs Work',
          description:
            'Learn about source code, language tools, memory, and how instructions are executed.',
          estimatedTime: '25 mins',
          status: 'available',
        },
        {
          id: 'programming-languages',
          moduleId: 'programming-foundations',
          order: 3,
          title: 'Programming Languages',
          description:
            'Explore low-level vs high-level languages, syntax, and interpreted vs compiled environments.',
          estimatedTime: '25 mins',
          status: 'available',
        },
        {
          id: 'variables',
          moduleId: 'programming-foundations',
          order: 4,
          title: 'Variables',
          description: 'Understand how data is named, stored, reassigned, and read in programs.',
          estimatedTime: '25 mins',
          status: 'available',
        },
        {
          id: 'data-types',
          moduleId: 'programming-foundations',
          order: 5,
          title: 'Data Types',
          description: 'Discover integers, floats, strings, booleans, and type systems.',
          estimatedTime: '25 mins',
          status: 'available',
        },
      ],
    },
    {
      id: 'operators-decision-making',
      courseId: 'programming-fundamentals',
      order: 2,
      title: 'Operators & Decision Making',
      subtitle: 'Build decision-making skills and branching logic',
      description:
        'Build conditional logic using arithmetic calculations, relational comparisons, boolean operators, and nested if/else control flow.',
      estimatedTime: '3 Hours',
      status: 'available',
      objectives: [
        'Understand arithmetic expressions and operator precedence.',
        'Compare numerical and string values using relational operators.',
        'Chain boolean logic with AND, OR, and NOT.',
        'Write clean if, if/else, and nested decision branches.',
      ],
      topics: [
        {
          id: 'arithmetic-operators',
          moduleId: 'operators-decision-making',
          order: 1,
          title: 'Arithmetic Operators',
          description: 'Master addition, subtraction, multiplication, division, modulo, and precedence.',
          estimatedTime: '30 mins',
          status: 'available',
        },
        {
          id: 'comparison-operators',
          moduleId: 'operators-decision-making',
          order: 2,
          title: 'Comparison Operators',
          description: 'Evaluate equal, not equal, greater than, and less than relationships.',
          estimatedTime: '30 mins',
          status: 'available',
        },
        {
          id: 'logical-operators',
          moduleId: 'operators-decision-making',
          order: 3,
          title: 'Logical Operators',
          description: 'Combine multiple conditions with boolean logic.',
          estimatedTime: '30 mins',
          status: 'available',
        },
        {
          id: 'if-statements',
          moduleId: 'operators-decision-making',
          order: 4,
          title: 'If Statements',
          description: 'Execute blocks of code conditionally based on true expressions.',
          estimatedTime: '30 mins',
          status: 'available',
        },
        {
          id: 'if-else',
          moduleId: 'operators-decision-making',
          order: 5,
          title: 'If/Else',
          description: 'Provide alternative execution paths when conditions are false.',
          estimatedTime: '30 mins',
          status: 'available',
        },
        {
          id: 'nested-conditions',
          moduleId: 'operators-decision-making',
          order: 6,
          title: 'Nested Conditions',
          description: 'Structure multi-layered decision trees safely.',
          estimatedTime: '30 mins',
          status: 'available',
        },
      ],
    },
    {
      id: 'loops-functions',
      courseId: 'programming-fundamentals',
      order: 3,
      title: 'Loops & Functions',
      subtitle: 'Automate repetition and organize reusable code',
      description:
        'Automate repetitive tasks with loops and structure reusable code into parameterized functions with return values.',
      estimatedTime: '4 Hours',
      status: 'available',
      objectives: [
        'Iterate collections and number ranges with for and while loops.',
        'Prevent infinite loops and control execution with break and continue.',
        'Define modular functions with parameters and return values.',
        'Understand variable scope and argument passing.',
      ],
      topics: [
        {
          id: 'for-loop',
          moduleId: 'loops-functions',
          order: 1,
          title: 'For Loop',
          description: 'Repeat actions over known sequences and numeric ranges.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'while-loop',
          moduleId: 'loops-functions',
          order: 2,
          title: 'While Loop',
          description: 'Execute loops while an ongoing condition remains true.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'nested-loops',
          moduleId: 'loops-functions',
          order: 3,
          title: 'Nested Loops',
          description: 'Traverse 2D grids, matrices, and paired data.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'break-continue',
          moduleId: 'loops-functions',
          order: 4,
          title: 'Break & Continue',
          description: 'Stop a loop early or skip directly to the next iteration.',
          estimatedTime: '30 mins',
          status: 'available',
        },
        {
          id: 'functions',
          moduleId: 'loops-functions',
          order: 5,
          title: 'Functions',
          description: 'Encapsulate reusable blocks of code under descriptive names.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'parameters',
          moduleId: 'loops-functions',
          order: 6,
          title: 'Parameters',
          description: 'Pass dynamic input values into function definitions.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'return-values',
          moduleId: 'loops-functions',
          order: 7,
          title: 'Return Values',
          description: 'Send computed results back to the calling code.',
          estimatedTime: '35 mins',
          status: 'available',
        },
      ],
    },
    {
      id: 'problem-solving',
      courseId: 'programming-fundamentals',
      order: 4,
      title: 'Problem Solving',
      subtitle: 'Synthesize fundamentals into algorithmic thinking',
      description:
        'Synthesize core fundamentals into problem decomposition, algorithm design, pseudocode, and foundational coding challenges.',
      estimatedTime: '3.5 Hours',
      status: 'available',
      objectives: [
        'Break requirements down into step-by-step logic.',
        'Write pseudocode before translating ideas into syntax.',
        'Recognize common computational problem-solving patterns.',
        'Solve introductory algorithmic challenges with confidence.',
      ],
      topics: [
        {
          id: 'understanding-problems',
          moduleId: 'problem-solving',
          order: 1,
          title: 'Understanding Problems',
          description: 'Analyze inputs, constraints, edge cases, and expected outputs.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'breaking-problems-down',
          moduleId: 'problem-solving',
          order: 2,
          title: 'Breaking Problems Down',
          description: 'Decompose large challenges into small, testable sub-problems.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'algorithms',
          moduleId: 'problem-solving',
          order: 3,
          title: 'Algorithms',
          description: 'Understand precise step-by-step procedures for solving problems.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'pseudocode',
          moduleId: 'problem-solving',
          order: 4,
          title: 'Pseudocode',
          description: 'Express algorithmic ideas in human-readable structured steps.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'basic-patterns',
          moduleId: 'problem-solving',
          order: 5,
          title: 'Basic Patterns',
          description: 'Master counters, accumulators, flags, and linear scanning.',
          estimatedTime: '35 mins',
          status: 'available',
        },
        {
          id: 'beginner-coding-problems',
          moduleId: 'problem-solving',
          order: 6,
          title: 'Beginner Coding Problems',
          description: 'Apply all concepts to solve real beginner programming challenges.',
          estimatedTime: '35 mins',
          status: 'available',
        },
      ],
    },
  ],
};

export const coursesCatalog: Record<string, Course> = {
  'programming-fundamentals': programmingFundamentalsCourse,
  'oop': oopCourse,
  'dsa': dsaCourse,
  'sql-databases': sqlDatabasesCourse,
  'cs-fundamentals': csFundamentalsCourse,
  'data-science': dataScienceCourse,
  'ai-ml': aiMlCourse,
  'cloud-deployment': cloudDeploymentCourse,
  'projects': projectsCourse,
  'job-ready': jobReadyCourse,
};

export const getCourseById = (courseId: string): Course | undefined => {
  return coursesCatalog[courseId];
};

export const getModuleById = (courseId: string, moduleId: string) => {
  const course = getCourseById(courseId);
  if (!course) return undefined;
  return course.modules.find((m) => m.id === moduleId);
};

