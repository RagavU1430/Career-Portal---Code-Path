import { execFile } from 'node:child_process';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const COURSE_DIR = new URL('../src/data/courses/', import.meta.url);
const OUTPUT_FILE = new URL('../src/data/videoCatalog.ts', import.meta.url);
const REPORT_FILE = new URL('../tmp/video-curation-report.json', import.meta.url);
const CACHE_DIR = new URL('../tmp/video-search-cache/', import.meta.url);
const MAX_CONCURRENCY = 6;

const ignoredWords = new Set([
  'and', 'the', 'vs', 'with', 'for', 'from', 'into', 'overview', 'fundamentals',
  'mastery', 'project', 'real', 'world', 'advanced', 'basic', 'introduction',
]);

// Narrow searches for project-style lesson names can confuse YouTube search. Keep
// explicitly reviewed exceptions here so the generated catalog stays reproducible.
const reviewedOverrides = {
  'merge-sort-quick-sort:english': {
    videoId: 'Vtckgz38QHs', title: 'Learn Quick Sort in 13 minutes', channel: 'Bro Code',
    durationLabel: '13 min 49 sec', recommendationReason: 'A focused quick-sort implementation selected after verifying that the shorter divide-and-conquer candidate blocked website embedding.',
    durationSeconds: 829, score: 100, searchRank: 2,
  },
  'recursion-backtracking:tamil': {
    videoId: 'r-ZgQA5ssXs', title: 'Backtracking: Solving Complex Problems with Recursive Search in Tamil', channel: 'Algorithms in Tamil',
    durationLabel: '17 min 3 sec', recommendationReason: 'A focused Tamil recursive-search lesson selected to replace a video that explicitly blocked website embedding.',
    durationSeconds: 1023, score: 100, searchRank: 1,
  },
  'quadratic-sorting:tamil': {
    videoId: '1Kn2VPFJol8', title: 'Insertion Sort - Complete Explanation and Implementation | Algorithms in Tamil', channel: 'Logic First Tamil',
    durationLabel: '17 min 38 sec', recommendationReason: 'A focused Tamil walkthrough of insertion sort, one of the three elementary quadratic sorting methods in this lesson.',
    durationSeconds: 1058, score: 100, searchRank: 1,
  },
  'stacks-lifo:tamil': {
    videoId: 'CsWnk3mDD0U', title: 'Stacks Explained | Data Structures | Ep-2 | Code io', channel: 'code io - Tamil',
    durationLabel: '21 min 57 sec', recommendationReason: 'A dedicated Tamil stack lesson selected so the shorter FIFO/LIFO overview remains available for the queue lesson.',
    durationSeconds: 1317, score: 100, searchRank: 1,
  },
  'break-continue:tamil': {
    videoId: '7Sy9JmjZqSk', title: 'Break & Continue Statements in Python - Tamil', channel: 'Man-Iron',
    durationLabel: '13 min 17 sec', recommendationReason: 'A focused Tamil lesson covering both break and continue with Python examples; verified for website embedding.',
    durationSeconds: 797, score: 100, searchRank: 1,
  },
  'pandas-dataframes:english': {
    videoId: 'iGFdh6_FePU', title: 'Learn Pandas in About 10 Minutes', channel: 'Python Programmer',
    durationLabel: '13 min 31 sec', recommendationReason: 'A focused 13 min 31 sec Pandas introduction selected instead of a long full-course video.',
    durationSeconds: 811, score: 100, searchRank: 1,
  },
  'pandas-dataframes:tamil': {
    videoId: 'snrDQgt_bgk', title: 'Python Pandas Tutorial in Tamil', channel: 'Sivanu Jan',
    durationLabel: '7 min 58 sec', recommendationReason: 'A focused 7 min 58 sec Tamil Pandas lesson selected instead of a long full-course video.',
    durationSeconds: 478, score: 100, searchRank: 1,
  },
  'graphs-bfs-dfs:english': {
    videoId: 'xtwj_8rJcKY', title: 'Depth First Search vs Breadth First Search', channel: 'Micro Learning',
    durationLabel: '6 min 23 sec', recommendationReason: 'A focused 6 min 23 sec comparison of BFS and DFS selected instead of a long lecture.',
    durationSeconds: 383, score: 100, searchRank: 1,
  },
  'parameters:tamil': {
    videoId: 'uXC8iujvnoc', title: 'Python Function Parameters - Tamil Tutorial', channel: 'MaanavaN Learn Code',
    durationLabel: '4 min 46 sec', recommendationReason: 'A focused 4 min 46 sec Tamil explanation of Python function parameters.',
    durationSeconds: 286, score: 100, searchRank: 1,
  },
  'algorithms:tamil': {
    videoId: '9xj5mZmwJmc', title: 'Algorithm Basics in Tamil', channel: 'pycodedigi',
    durationLabel: '4 min 34 sec', recommendationReason: 'A focused 4 min 34 sec Tamil introduction to algorithms.',
    durationSeconds: 274, score: 100, searchRank: 1,
  },
  'pseudocode:tamil': {
    videoId: '5i8tSwQPXOU', title: 'Algorithm, Pseudocode and Flowchart - Tamil', channel: 'Smart C Science',
    durationLabel: '13 min 10 sec', recommendationReason: 'A focused Tamil pseudocode lesson verified for website embedding.',
    durationSeconds: 790, score: 100, searchRank: 1,
  },
  'logistic-regression-trees:tamil': {
    videoId: 'bDWQF4BsdRk', title: 'Logistic Regression Using Python - Tamil', channel: 'We & Data',
    durationLabel: '10 min 6 sec', recommendationReason: 'A focused 10 min 6 sec Tamil logistic-regression walkthrough for this classification lesson.',
    durationSeconds: 606, score: 100, searchRank: 1,
  },
  'ml-pipeline-metrics:tamil': {
    videoId: 'SZlFeL2WhLY', title: 'Deep Learning Pipeline Explained in Tamil', channel: 'Learn With Mahalakshmi',
    durationLabel: '10 min 1 sec', recommendationReason: 'A focused 10 min 1 sec Tamil pipeline explanation selected for this model workflow lesson.',
    durationSeconds: 601, score: 100, searchRank: 1,
  },
  'software-sdlc-apis:tamil': {
    videoId: 'v6otTOrmO9k', title: 'Software Development Life Cycle Explained in Tamil', channel: "Arun's Automation Academy",
    durationLabel: '5 min 58 sec', recommendationReason: 'A focused 5 min 58 sec Tamil SDLC explanation selected instead of an unrelated CRUD lesson.',
    durationSeconds: 358, score: 100, searchRank: 1,
  },
  'prompt-engineering-behavioral:tamil': {
    videoId: 'wNKTBCuuMUU', title: 'Prompt Engineering Basics to Advanced - Tamil', channel: 'AI Coach John (Tamil)',
    durationLabel: '5 min 13 sec', recommendationReason: 'A focused 5 min 13 sec Tamil prompt-engineering guide for the AI portion of this job-readiness lesson.',
    durationSeconds: 313, score: 100, searchRank: 1,
  },
  'polymorphism-dispatch:tamil': {
    videoId: 'YsZjKCBwIj4', title: 'Polymorphism and Method Overloading - Tamil', channel: 'code io - Tamil',
    durationLabel: '8 min 58 sec', recommendationReason: 'A focused 8 min 58 sec Tamil OOP polymorphism lesson.',
    durationSeconds: 538, score: 100, searchRank: 1,
  },
  'project-cli-task-manager:tamil': {
    videoId: 'm2xIFRXHnJY', title: 'File Handling in Python - Tamil', channel: 'Error Makes Clever Academy',
    durationLabel: '13 min 29 sec', recommendationReason: 'A focused Tamil file-persistence lesson supporting the CLI task-manager project.',
    durationSeconds: 809, score: 100, searchRank: 1,
  },
  'project-sql-ecommerce-analytics:tamil': {
    videoId: '8YwiJK67RBo', title: 'Database Design Basics for a Web App - Tamil Guide', channel: 'Learn Smart Coding in Tamil',
    durationLabel: '24 min 28 sec', recommendationReason: 'A topic-specific Tamil database-design walkthrough; this is one of the few longer picks retained for project depth.',
    durationSeconds: 1468, score: 100, searchRank: 1,
  },
  'project-ml-churn-predictor:tamil': {
    videoId: '6quLYnt-A2A', title: 'Customer Churn Prediction', channel: 'Shilpa',
    durationLabel: '7 min 31 sec', recommendationReason: 'A focused 7 min 31 sec customer-churn prediction walkthrough selected instead of an unrelated NLP project.',
    durationSeconds: 451, score: 100, searchRank: 1,
  },
  'sql-joins-mastery:tamil': {
    videoId: 'xkezaLeOOBY', title: 'JOINS in SQL - Tamil', channel: 'Learn Everyday',
    durationLabel: '8 min 6 sec', recommendationReason: 'A focused 8 min 6 sec Tamil SQL joins lesson selected instead of a long lecture.',
    durationSeconds: 486, score: 100, searchRank: 1,
  },
  'sql-window-functions:tamil': {
    videoId: 'njMEZbq_wsI', title: 'SQL Window Functions - Tamil', channel: 'Tech with Hema Tamil',
    durationLabel: '12 min 42 sec', recommendationReason: 'A focused 12 min 42 sec Tamil guide to ROW_NUMBER, RANK, DENSE_RANK, and NTILE.',
    durationSeconds: 762, score: 100, searchRank: 1,
  },
  'project-portfolio-showcase:tamil': {
    videoId: 'qw27O771OGo',
    title: 'How to Host Websites in Github for Free | Tamil',
    channel: 'JustWriteCode Tamil',
    durationLabel: '2 min 59 sec',
    recommendationReason: 'A focused 2 min 59 sec Tamil walkthrough selected for this deployment lesson instead of a long full-course video.',
    durationSeconds: 179,
    score: 100,
    searchRank: 1,
  },
};

const cleanWords = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 1 && !ignoredWords.has(word));

const formatDuration = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.round(seconds % 60);
  return remainder ? `${minutes} min ${remainder} sec` : `${minutes} min`;
};

const extractLessons = async () => {
  const lessons = [];
  const baseSource = await readFile(new URL('../src/data/lessonData.ts', import.meta.url), 'utf8');
  const specsSource = baseSource.slice(baseSource.indexOf('const specs: LessonSpec[] = ['));
  const basePattern = /\{\s*id:\s*'([^']+)',\s*moduleId:[\s\S]*?\n\s*title:\s*'([^']+)'/g;

  for (const match of specsSource.matchAll(basePattern)) {
    lessons.push({ id: match[1], title: match[2], course: 'programming-fundamentals' });
  }

  for (const filename of await readdir(COURSE_DIR)) {
    if (!filename.endsWith('.ts') || filename === 'courseBuilder.ts') continue;
    const source = await readFile(new URL(filename, COURSE_DIR), 'utf8');
    const lessonExportIndex = source.search(/export const \w+Lessons/);
    const courseDefinition = lessonExportIndex >= 0 ? source.slice(0, lessonExportIndex) : source;
    const topicPattern = /\{\s*id:\s*'([^']+)',\s*moduleId:\s*'[^']+',\s*order:\s*\d+,\s*title:\s*'([^']+)'/g;
    for (const match of courseDefinition.matchAll(topicPattern)) {
      lessons.push({ id: match[1], title: match[2], course: filename.replace(/\.ts$/, '') });
    }
  }

  return lessons;
};

const searchYouTube = async (lesson, language) => {
  const cacheFile = new URL(`${lesson.id}-${language}.json`, CACHE_DIR);
  try {
    return JSON.parse(await readFile(cacheFile, 'utf8'));
  } catch {
    // A missing cache entry is expected on the first run.
  }

  const languageHint = language === 'tamil' ? 'in Tamil தமிழ்' : 'in English';
  const queries = [
    `${lesson.title} tutorial ${languageHint} short beginner`,
    `${lesson.title.split(/[&:()]/)[0]} explained ${languageHint}`,
  ];

  for (const query of queries) {
    try {
      const { stdout } = await execFileAsync(
        'yt-dlp',
        ['--no-update', '--flat-playlist', '--playlist-end', '6', '--dump-json', `ytsearch6:${query}`],
        { maxBuffer: 8 * 1024 * 1024, timeout: 120_000 },
      );
      const candidates = stdout
        .split(/\r?\n/)
        .filter(Boolean)
        .map((line) => JSON.parse(line))
        .filter((item) => item.id && item.title && Number.isFinite(item.duration));
      if (candidates.length) {
        await writeFile(cacheFile, JSON.stringify(candidates), 'utf8');
        return candidates;
      }
    } catch (error) {
      console.error(`Search retry for ${language}: ${lesson.title} (${error.signal || error.code || 'no results'})`);
    }
  }

  return [];
};

const scoreCandidate = (candidate, lesson, language, rank, usedIds) => {
  const duration = candidate.duration;
  if (duration < 75 || duration > 1_800 || usedIds.has(candidate.id)) return -Infinity;

  const searchable = `${candidate.title} ${candidate.description || ''} ${candidate.channel || ''}`.toLowerCase();
  const topicWords = cleanWords(lesson.title);
  const matches = topicWords.filter((word) => searchable.includes(word)).length;
  const isTamil = /tamil|தமிழ்|தமிழில்/i.test(searchable);
  const looksLikeFullCourse = /full course|complete course|full tutorial|one shot|crash course/i.test(candidate.title);

  let score = matches * 14 - rank * 2;
  score += duration <= 600 ? 24 : duration <= 900 ? 14 : duration <= 1_200 ? 2 : -18;
  score += language === 'tamil' ? (isTamil ? 35 : -45) : (isTamil ? -35 : 8);
  score += /tutorial|explained|introduction|basics|lesson/i.test(candidate.title) ? 5 : 0;
  score -= looksLikeFullCourse ? 35 : 0;
  return score;
};

const curate = (candidates, lesson, language, usedIds) => {
  const ranked = candidates
    .map((candidate, rank) => ({
      candidate,
      score: scoreCandidate(candidate, lesson, language, rank, usedIds),
    }))
    .sort((a, b) => b.score - a.score);

  const selected = ranked[0];
  if (!selected || !Number.isFinite(selected.score)) {
    throw new Error(`No suitable ${language} video found for ${lesson.title}`);
  }

  const item = selected.candidate;
  usedIds.add(item.id);
  return {
    videoId: item.id,
    title: item.title,
    channel: item.channel || item.uploader || 'YouTube educator',
    durationLabel: formatDuration(item.duration),
    recommendationReason: `A focused ${formatDuration(item.duration)} explanation selected for this lesson instead of a long full-course video.`,
    durationSeconds: item.duration,
    score: selected.score,
    searchRank: candidates.findIndex((candidate) => candidate.id === item.id) + 1,
  };
};

const mapConcurrent = async (items, mapper) => {
  const results = new Array(items.length);
  let cursor = 0;
  const workers = Array.from({ length: MAX_CONCURRENCY }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await mapper(items[index], index);
    }
  });
  await Promise.all(workers);
  return results;
};

const toTypeScript = (catalog) => {
  const data = Object.fromEntries(
    Object.entries(catalog).map(([id, languages]) => [
      id,
      Object.fromEntries(
        Object.entries(languages).map(([language, video]) => [
          language,
          {
            videoId: video.videoId,
            title: video.title,
            channel: video.channel,
            durationLabel: video.durationLabel,
            recommendationReason: video.recommendationReason,
          },
        ]),
      ),
    ]),
  );

  return `// Generated by scripts/curate-lesson-videos.mjs.\n// Re-run the curator to refresh links; do not hand-copy one video across lessons.\n\nexport interface CuratedVideo {\n  videoId: string;\n  title: string;\n  channel: string;\n  durationLabel: string;\n  recommendationReason: string;\n}\n\nexport const videoCatalog: Record<string, { english: CuratedVideo; tamil: CuratedVideo }> = ${JSON.stringify(data, null, 2)};\n`;
};

const lessons = await extractLessons();
const searches = lessons.flatMap((lesson) => [
  { lesson, language: 'english' },
  { lesson, language: 'tamil' },
]);

await mkdir(CACHE_DIR, { recursive: true });
console.error(`Searching videos for ${lessons.length} lessons (${searches.length} language choices)...`);
const searchResults = await mapConcurrent(searches, async ({ lesson, language }, index) => {
  console.error(`[${index + 1}/${searches.length}] ${language}: ${lesson.title}`);
  return { lesson, language, candidates: await searchYouTube(lesson, language) };
});

const usedIds = new Set();
const catalog = {};
const report = [];
for (const result of searchResults) {
  const overrideKey = `${result.lesson.id}:${result.language}`;
  const selected = reviewedOverrides[overrideKey] || curate(result.candidates, result.lesson, result.language, usedIds);
  if (reviewedOverrides[overrideKey]) usedIds.add(selected.videoId);
  catalog[result.lesson.id] ||= {};
  catalog[result.lesson.id][result.language] = selected;
  report.push({ ...result.lesson, language: result.language, ...selected });
}

await mkdir(new URL('../tmp/', import.meta.url), { recursive: true });
await writeFile(OUTPUT_FILE, toTypeScript(catalog), 'utf8');
await writeFile(REPORT_FILE, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.error(`Wrote ${OUTPUT_FILE.pathname} and ${REPORT_FILE.pathname}`);
