import type { Lesson, LessonCodeExample, LessonDailyCodingLink, LessonVideo, LessonSource } from '../../types/lesson';
import { videoCatalog } from '../videoCatalog';

const VERIFIED_AT = '2026-08-21';

export interface LessonBuilderConfig {
  id: string;
  moduleId: string;
  courseId: string;
  order: number;
  title: string;
  description: string;
  estimatedTime: string;
  level?: string;
  moduleTitle: string;
  objectives: string[];
  concept: string;
  why: string;
  theory: string;
  codeExample: LessonCodeExample;
  commonMistakes: string[];
  takeaways: string[];
  practiceEasy: string;
  practiceMedium: string;
  quizQuestions: Array<{
    question: string;
    correctOptionId: string;
    options: Array<{ id: string; label: string }>;
    correctFeedback: string;
    incorrectFeedback: string;
  }>;
  videoEnglish?: {
    videoId: string;
    title: string;
    channel: string;
    durationLabel: string;
    recommendedTimestamp?: string;
    chapters?: Array<{ timestamp: string; label: string }>;
  };
  videoTamil?: {
    videoId: string;
    title: string;
    channel: string;
    durationLabel: string;
    recommendedTimestamp?: string;
    chapters?: Array<{ timestamp: string; label: string }>;
  };
  dailyCoding?: LessonDailyCodingLink;
  sources?: LessonSource[];
}

export const createLesson = (config: LessonBuilderConfig): Lesson => {
  const curated = videoCatalog[config.id];
  const englishConfig = curated?.english || config.videoEnglish;
  const tamilConfig = curated?.tamil || config.videoTamil;
  if (!englishConfig || !tamilConfig) {
    throw new Error(`Lesson ${config.id} is missing curated English or Tamil video metadata.`);
  }
  const englishChapters = curated ? [{ timestamp: '00:00', label: config.title }] : config.videoEnglish?.chapters || [
    { timestamp: config.videoEnglish?.recommendedTimestamp || '00:00', label: config.title },
    { timestamp: '01:30', label: 'Concept Explanation & Syntax' },
    { timestamp: '04:00', label: 'Practical Code Walkthrough' },
  ];

  const tamilChapters = curated ? [{ timestamp: '00:00', label: `${config.title} (Tamil)` }] : config.videoTamil?.chapters || [
    { timestamp: config.videoTamil?.recommendedTimestamp || '00:00', label: `${config.title} அறிமுகம்` },
    { timestamp: '01:30', label: 'விளக்கம் மற்றும் உதாரணம் (Explanation)' },
    { timestamp: '04:00', label: 'நடைமுறை பயிற்சி (Practice)' },
  ];

  const englishVideo: LessonVideo = {
    provider: 'youtube',
    language: 'english',
    videoId: englishConfig.videoId,
    title: englishConfig.title,
    channel: englishConfig.channel,
    durationLabel: englishConfig.durationLabel,
    youtubeUrl: `https://www.youtube.com/watch?v=${englishConfig.videoId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${englishConfig.videoId}`,
    topic: config.title,
    verifiedAt: VERIFIED_AT,
    recommendedTimestamp: 'recommendedTimestamp' in englishConfig ? englishConfig.recommendedTimestamp || '00:00' : '00:00',
    recommendedSeconds: 0,
    recommendationReason: 'recommendationReason' in englishConfig ? englishConfig.recommendationReason : undefined,
    chapters: englishChapters,
  };

  const tamilVideo: LessonVideo = {
    provider: 'youtube',
    language: 'tamil',
    videoId: tamilConfig.videoId,
    title: tamilConfig.title,
    channel: tamilConfig.channel,
    durationLabel: tamilConfig.durationLabel,
    youtubeUrl: `https://www.youtube.com/watch?v=${tamilConfig.videoId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${tamilConfig.videoId}`,
    topic: `${config.title} (Tamil)`,
    verifiedAt: VERIFIED_AT,
    recommendedTimestamp: 'recommendedTimestamp' in tamilConfig ? tamilConfig.recommendedTimestamp || '00:00' : '00:00',
    recommendedSeconds: 0,
    recommendationReason: 'recommendationReason' in tamilConfig ? tamilConfig.recommendationReason : undefined,
    chapters: tamilChapters,
  };

  const defaultSources: LessonSource[] = [
    {
      name: 'Official Documentation',
      title: `${config.title} Reference`,
      description: 'Official standard documentation, syntax guide, and comprehensive API reference.',
      url: 'https://docs.python.org/3/',
    },
    {
      name: 'Curated English Video',
      title: `${englishConfig.channel}: ${englishConfig.title}`,
      description: `Structured tutorial explaining ${config.title} with step-by-step examples.`,
      url: `https://www.youtube.com/watch?v=${englishConfig.videoId}`,
    },
    {
      name: 'Curated Tamil Video',
      title: `${tamilConfig.channel}: ${tamilConfig.title}`,
      description: `Beginner-friendly explanation of ${config.title} taught in Tamil.`,
      url: `https://www.youtube.com/watch?v=${tamilConfig.videoId}`,
    },
  ];

  return {
    id: config.id,
    moduleId: config.moduleId,
    courseId: config.courseId,
    order: config.order,
    title: config.title,
    description: config.description,
    estimatedTime: config.estimatedTime,
    level: config.level || 'Intermediate',
    moduleTitle: config.moduleTitle,
    status: 'available',
    video: englishVideo,
    videos: {
      english: englishVideo,
      tamil: tamilVideo,
    },
    objectives: config.objectives,
    sections: [
      {
        id: 'introduction',
        title: 'Introduction',
        summary: config.description,
        body: ['Understand the core concepts, syntax, execution patterns, and practical trade-offs before writing code.'],
      },
      {
        id: 'concept',
        title: 'Core Concept',
        summary: config.concept,
        body: [config.concept],
      },
      {
        id: 'why-it-matters',
        title: 'Why It Matters',
        summary: config.why,
        body: [config.why],
      },
      {
        id: 'syntax-theory',
        title: 'Syntax & Theory',
        summary: config.theory,
        body: [config.theory],
      },
      {
        id: 'code-example',
        title: 'Working Code Example',
        summary: config.codeExample.title,
        body: config.codeExample.explanation,
      },
      {
        id: 'common-mistakes',
        title: 'Common Mistakes & Gotchas',
        summary: config.commonMistakes[0] || 'Common pitfalls to avoid.',
        body: config.commonMistakes,
      },
      {
        id: 'practice',
        title: 'Practice Challenges',
        summary: config.practiceEasy,
        body: [config.practiceEasy, config.practiceMedium],
      },
      {
        id: 'key-takeaways',
        title: 'Key Takeaways',
        summary: config.takeaways.join(' '),
        body: config.takeaways,
      },
    ],
    codeExample: config.codeExample,
    commonMistakes: config.commonMistakes,
    practice: [
      {
        title: 'Easy Practice Challenge',
        difficulty: 'easy',
        prompt: config.practiceEasy,
        checklist: ['Identify input', 'Write the steps', 'Test with one small example'],
      },
      {
        title: 'Medium Practice Challenge',
        difficulty: 'medium',
        prompt: config.practiceMedium,
        checklist: ['Handle an edge case', 'Explain your code', 'Try one extra test'],
      },
    ],
    quiz: config.quizQuestions ? config.quizQuestions.map(q => ({
      question: q.question,
      options: q.options,
      correctOptionId: q.correctOptionId,
      explanation: q.correctFeedback || q.incorrectFeedback || '',
    })) : [],
    dailyCoding: config.dailyCoding,
    sources: config.sources || defaultSources,
    takeaways: config.takeaways,
  };
};

export interface SupplementalLessonConfig {
  id: string;
  moduleId: string;
  courseId: string;
  order: number;
  title: string;
  description: string;
  moduleTitle: string;
  concept: string;
  theory: string;
  codeExample: LessonCodeExample;
  estimatedTime?: string;
  level?: string;
  objectives?: string[];
  commonMistakes?: string[];
  takeaways?: string[];
  practiceEasy?: string;
  practiceMedium?: string;
}

/** Creates a complete lesson while keeping topic-specific course files concise. */
export const createSupplementalLesson = (config: SupplementalLessonConfig): Lesson => {
  const objectives = config.objectives || [
    `Explain the core ideas behind ${config.title}.`,
    `Apply ${config.title} in a working example.`,
    'Recognize common implementation and reasoning mistakes.',
  ];
  const takeaways = config.takeaways || [
    config.concept,
    `Choose ${config.title} when its trade-offs match the problem constraints.`,
    'Validate the result with small examples and edge cases before scaling up.',
  ];
  const commonMistakes = config.commonMistakes || [
    'Applying the technique without first checking assumptions and input constraints.',
    'Ignoring boundary cases, empty inputs, duplicates, or failure conditions.',
    'Optimizing implementation details before verifying correctness.',
  ];

  return createLesson({
    ...config,
    estimatedTime: config.estimatedTime || '35 min',
    level: config.level || 'Intermediate',
    objectives,
    why: `${config.title} is a practical building block used in real systems, technical interviews, and production problem solving. Understanding both the method and its trade-offs helps you choose a correct and maintainable solution.`,
    commonMistakes,
    takeaways,
    practiceEasy: config.practiceEasy || `Reproduce the lesson example for ${config.title}, then explain every important step in your own words.`,
    practiceMedium: config.practiceMedium || `Solve a new problem with ${config.title}, include edge cases, and compare its time and space costs with one alternative.`,
    quizQuestions: [
      {
        question: `What is the best first step when applying ${config.title}?`,
        correctOptionId: 'b',
        options: [
          { id: 'a', label: 'Skip the constraints and immediately optimize.' },
          { id: 'b', label: 'Identify the goal, assumptions, inputs, and relevant trade-offs.' },
          { id: 'c', label: 'Use the longest possible implementation.' },
          { id: 'd', label: 'Ignore edge cases until deployment.' },
        ],
        correctFeedback: 'Correct. Clear constraints and assumptions guide the right implementation.',
        incorrectFeedback: 'Start by understanding the goal, inputs, assumptions, and trade-offs.',
      },
      {
        question: `Which activity best demonstrates understanding of ${config.title}?`,
        correctOptionId: 'c',
        options: [
          { id: 'a', label: 'Memorizing syntax without running it.' },
          { id: 'b', label: 'Copying an answer without testing it.' },
          { id: 'c', label: 'Implementing it, testing edge cases, and explaining the trade-offs.' },
          { id: 'd', label: 'Avoiding examples that might fail.' },
        ],
        correctFeedback: 'Correct. Implementation, testing, and explanation show durable understanding.',
        incorrectFeedback: 'Durable understanding combines implementation, edge-case testing, and trade-off analysis.',
      },
      {
        question: 'Why test a small edge case before using a solution at scale?',
        correctOptionId: 'a',
        options: [
          { id: 'a', label: 'It exposes incorrect assumptions and boundary errors early.' },
          { id: 'b', label: 'It guarantees every future input is identical.' },
          { id: 'c', label: 'It removes the need to understand complexity.' },
          { id: 'd', label: 'It makes documentation unnecessary.' },
        ],
        correctFeedback: 'Correct. Small edge cases are fast ways to reveal flaws in reasoning.',
        incorrectFeedback: 'Edge cases help reveal boundary errors and incorrect assumptions early.',
      },
    ],
  });
};
