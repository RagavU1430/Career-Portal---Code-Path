# CODEPATH Content Coverage

Updated: 2026-08-21

## Curriculum Coverage

| Course | Modules | Lessons | English videos | Tamil videos | Practice sets | Status |
|---|---:|---:|---:|---:|---:|---|
| Programming Fundamentals | 4 | 24 | 24 | 24 | 24 | Complete |
| Object-Oriented Programming | 4 | 15 | 15 | 15 | 15 | Complete |
| Data Structures & Algorithms | 5 | 17 | 17 | 17 | 17 | Complete |
| SQL & Databases | 5 | 10 | 10 | 10 | 10 | Complete |
| Computer Science Fundamentals | 4 | 6 | 6 | 6 | 6 | Complete |
| Data Science | 4 | 5 | 5 | 5 | 5 | Complete |
| AI & Machine Learning | 4 | 7 | 7 | 7 | 7 | Complete |
| Cloud & Deployment | 3 | 3 | 3 | 3 | 3 | Complete |
| Portfolio Projects | 4 | 4 | 4 | 4 | 4 | Complete |
| Job Ready | 4 | 4 | 4 | 4 | 4 | Complete |
| **Total** | **41** | **95** | **95** | **95** | **95** | **Complete** |

Each lesson includes objectives, concept notes, theory, a working example, common mistakes, two practice challenges, three knowledge checks, takeaways, sources, and separate English/Tamil video metadata.

## Source of Truth

- Course and module catalogs: `src/data/courseData.ts` and `src/data/courses/*.ts`
- Programming Fundamentals lessons: `src/data/lessonData.ts`
- Advanced course lessons: the matching files in `src/data/courses/*.ts`
- Curated video catalog: `src/data/videoCatalog.ts`
- Video search and selection: `scripts/curate-lesson-videos.mjs`
- Coverage validation: `scripts/audit-course-content.mjs`
- Progress storage: Supabase progress tables; curriculum content remains static TypeScript data

## Video Policy

- Every lesson has a distinct English video and a distinct Tamil video.
- No YouTube video ID is reused anywhere in the 190-video catalog.
- Selection favors focused lessons under 30 minutes and penalizes full-course videos.
- Reviewed overrides are documented in the curator when a broad automated search is not sufficiently relevant.
- The website uses YouTube embed URLs with a direct YouTube fallback if embedding is unavailable.

## Validation

- Content audit: 95 topics, 95 detailed lessons, 190 language videos, 0 duplicate video IDs, 0 missing lessons, and 0 missing video entries.
- Production build: `npm.cmd run build` passes.
- The build currently reports only Vite's bundle-size advisory; it has no TypeScript or compilation errors.
