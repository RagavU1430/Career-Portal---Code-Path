import type { Lesson } from '../types/lesson';

export const whatIsProgrammingLesson: Lesson = {
  id: 'what-is-programming',
  moduleId: 'programming-foundations',
  courseId: 'programming-fundamentals',
  order: 1,
  title: 'What is Programming?',
  description:
    'Understand how instructions become programs and how computers use those instructions to perform tasks.',
  estimatedTime: '10-15 minutes',
  level: 'Beginner',
  moduleTitle: 'Programming Foundations',
  status: 'available',
  video: {
    provider: 'youtube',
    channel: 'freeCodeCamp.org',
    title: 'Introduction to Programming and Computer Science - Full Course',
    videoId: 'zOjov-2OZ0E',
    durationLabel: 'Approx. 2 hours',
    recommendedTimestamp: '01:37',
    recommendedSeconds: 97,
    chapters: [
      { timestamp: '06:19', label: 'How do we write Code?' },
      { timestamp: '20:43', label: 'What are Variables?' },
      { timestamp: '31:54', label: 'What are Conditional Statements?' },
      { timestamp: '44:26', label: 'What are Loops?' },
      { timestamp: '1:00:25', label: 'What are Functions?' },
      { timestamp: '1:43:42', label: 'What is Pseudocode?' },
      { timestamp: '1:50:40', label: 'Choosing the Right Language?' },
      { timestamp: '1:55:34', label: 'Applications of Programming' },
    ],
  },
  objectives: [
    'Explain what programming means.',
    'Explain what a program is.',
    'Understand how instructions are given to computers.',
    'Explain the basic relationship between source code and execution.',
    'Identify common programming languages.',
    'Understand the difference between an algorithm and a program.',
    'Explain why programming is important.',
  ],
  sections: [
    {
      id: 'watch-first',
      title: 'Watch First',
      summary: 'Start with the curated freeCodeCamp video chapter.',
    },
    {
      id: 'lesson-notes',
      title: 'Lesson Notes',
      summary: 'Read source-based notes and CODEPATH explanations.',
    },
    {
      id: 'what-is-programming',
      title: 'What is Programming?',
      summary: 'Learn how human problems become precise computer instructions.',
    },
    {
      id: 'what-is-a-program',
      title: 'What is a Program?',
      summary: 'Connect problems, algorithms, programs, execution, and output.',
    },
    {
      id: 'how-programming-works',
      title: 'How Programming Works',
      summary: 'Follow the beginner pipeline from source code to output.',
    },
    {
      id: 'languages',
      title: 'Programming Languages',
      summary: 'Compare Python, Java, C, C++, and JavaScript at a high level.',
    },
    {
      id: 'code-example',
      title: 'Python Code Example',
      summary: 'Inspect a small Python example without running code.',
    },
    {
      id: 'algorithm-vs-program',
      title: 'Algorithm vs Program',
      summary: 'Separate solution logic from coded implementation.',
    },
    {
      id: 'why-learn-programming',
      title: 'Why Learn Programming?',
      summary: 'Connect fundamentals to the CODEPATH roadmap.',
    },
    {
      id: 'beginner-mistakes',
      title: 'Common Beginner Mistakes',
      summary: 'Avoid early habits that slow learning.',
    },
    {
      id: 'knowledge-checks',
      title: 'Knowledge Checks',
      summary: 'Answer quick checks with immediate feedback.',
    },
    {
      id: 'practice',
      title: 'Practice Before You Continue',
      summary: 'Use thinking exercises before moving forward.',
    },
    {
      id: 'key-takeaways',
      title: 'Key Takeaways',
      summary: 'Review the essential ideas from Lesson 1.',
    },
    {
      id: 'sources',
      title: 'Sources & Further Reading',
      summary: 'Open the official references used for this lesson.',
    },
    {
      id: 'explore-more',
      title: 'Explore More',
      summary: 'Continue learning through the official resources.',
    },
  ],
  sources: [
    {
      name: 'MDN Web Docs',
      title: 'Computer programming',
      description:
        'A concise glossary entry describing programming as organizing instructions for computers and software.',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Computer_Programming',
    },
    {
      name: 'MDN Web Docs',
      title: 'Getting started with web development',
      description:
        'Beginner learning modules focused on setup, first websites, web standards, and practical fundamentals.',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started',
    },
    {
      name: 'Python Documentation',
      title: 'The Python Tutorial',
      description:
        'Official Python learning material introducing syntax, features, the interpreter, and standard terminology.',
      url: 'https://docs.python.org/3/tutorial/index.html',
    },
    {
      name: 'freeCodeCamp.org',
      title: 'Introduction to Programming and Computer Science - Full Course',
      description:
        'Free educational video introducing programming and core computer science concepts for beginners.',
      url: 'https://www.youtube.com/watch?v=zOjov-2OZ0E',
    },
  ],
  takeaways: [
    'Programming means creating instructions for computers.',
    'Programs are collections of instructions designed to perform tasks.',
    'Algorithms describe solution logic.',
    'Programs implement that logic using programming languages.',
    'Programming languages include Python, Java, C, C++, and JavaScript.',
    'Learning programming requires understanding and practice.',
  ],
};

export const lessonsCatalog: Record<string, Lesson> = {
  [whatIsProgrammingLesson.id]: whatIsProgrammingLesson,
};

export const getLessonById = (lessonId: string): Lesson | undefined => {
  return lessonsCatalog[lessonId];
};
