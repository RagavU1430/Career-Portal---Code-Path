import { readFile } from 'node:fs/promises';

const requestedIds = process.argv.slice(2);
const report = requestedIds.length
  ? requestedIds.map((videoId) => ({ id: 'candidate', language: 'unknown', videoId, title: videoId }))
  : JSON.parse(await readFile(new URL('../tmp/video-curation-report.json', import.meta.url), 'utf8'));
const concurrency = 8;

const inspectVideo = async (video) => {
  try {
    const response = await fetch(`https://www.youtube.com/watch?v=${video.videoId}`, {
      headers: {
        'accept-language': 'en-US,en;q=0.9',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140 Safari/537.36',
      },
      signal: AbortSignal.timeout(30_000),
    });
    const html = await response.text();
    const status = html.match(/"playabilityStatus":\{"status":"([^"]+)"/)?.[1];
    const playableInEmbed = html.match(/"playableInEmbed":(true|false)/)?.[1];
    const reason = html.match(/"reason":"([^"]+)"/)?.[1];
    return {
      ...video,
      httpStatus: response.status,
      status: status || 'UNKNOWN',
      playableInEmbed: playableInEmbed ? playableInEmbed === 'true' : null,
      embedFlagFound: Boolean(playableInEmbed),
      reason,
    };
  } catch (error) {
    return { ...video, status: 'REQUEST_FAILED', playableInEmbed: null, reason: error.message };
  }
};

const results = new Array(report.length);
let cursor = 0;
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    while (cursor < report.length) {
      const index = cursor++;
      results[index] = await inspectVideo(report[index]);
      process.stderr.write(`\rChecked ${index + 1}/${report.length}`);
    }
  }),
);
process.stderr.write('\n');

const blocked = results.filter(
  (video) => (video.status !== 'OK' && video.status !== 'UNKNOWN' && video.status !== 'REQUEST_FAILED')
    || video.playableInEmbed === false,
);
const unknown = results.filter((video) => video.playableInEmbed === null);

console.log(JSON.stringify({
  total: results.length,
  embeddable: results.filter((video) => video.status === 'OK' && video.playableInEmbed === true).length,
  blocked: blocked.map(({ id, language, videoId, title, httpStatus, status, playableInEmbed, reason }) => ({
    id, language, videoId, title, httpStatus, status, playableInEmbed, reason,
  })),
  unknown: unknown.length,
}, null, 2));

if (blocked.length) process.exitCode = 1;
else if (unknown.length) process.exitCode = 2;
