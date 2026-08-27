import { readFile, readdir } from 'node:fs/promises';

const courseDirectory = new URL('../src/data/courses/', import.meta.url);
const topicIds = [];
const lessonIds = [];

for (const filename of await readdir(courseDirectory)) {
  if (!filename.endsWith('.ts') || filename === 'courseBuilder.ts') continue;
  const source = await readFile(new URL(filename, courseDirectory), 'utf8');
  const lessonExportIndex = source.search(/export const \w+Lessons/);
  const courseDefinition = lessonExportIndex >= 0 ? source.slice(0, lessonExportIndex) : source;
  const lessonDefinition = lessonExportIndex >= 0 ? source.slice(lessonExportIndex) : '';

  topicIds.push(...[...courseDefinition.matchAll(/\{\s*id:\s*'([^']+)',\s*moduleId:\s*'[^']+',\s*order:\s*\d+,\s*title:/g)].map((match) => match[1]));
  lessonIds.push(...[...lessonDefinition.matchAll(/'([^']+)'\s*:\s*create(?:Supplemental)?Lesson\(/g)].map((match) => match[1]));
}

const fundamentalsSource = await readFile(new URL('../src/data/lessonData.ts', import.meta.url), 'utf8');
const specsSource = fundamentalsSource.slice(fundamentalsSource.indexOf('const specs: LessonSpec[] = ['));
const fundamentalsIds = [...specsSource.matchAll(/\{\s*id:\s*'([^']+)',\s*moduleId:/g)].map((match) => match[1]);

const catalogSource = await readFile(new URL('../src/data/videoCatalog.ts', import.meta.url), 'utf8');
const catalogIds = [...catalogSource.matchAll(/^  "([^"]+)": \{$/gm)].map((match) => match[1]);
const videoIds = [...catalogSource.matchAll(/"videoId": "([^"]+)"/g)].map((match) => match[1]);
const allTopicIds = [...fundamentalsIds, ...topicIds];

const report = {
  totalTopics: allTopicIds.length,
  fundamentalsLessons: fundamentalsIds.length,
  advancedTopics: topicIds.length,
  advancedLessons: lessonIds.length,
  catalogLessons: catalogIds.length,
  languageVideos: videoIds.length,
  duplicateVideoIds: videoIds.length - new Set(videoIds).size,
  missingLessonContent: topicIds.filter((id) => !lessonIds.includes(id)),
  missingVideoContent: allTopicIds.filter((id) => !catalogIds.includes(id)),
};

console.log(JSON.stringify(report, null, 2));
if (report.missingLessonContent.length || report.missingVideoContent.length || report.duplicateVideoIds) {
  process.exitCode = 1;
}
