# AI and ML Learning Hub

A static Next.js learning platform with two tracks: AI Engineering (built from `content/roadmap.md`) and Machine Learning (`src/data/ml/`).

## Machine Learning content

- `src/data/ml/videos.ts`: video IDs and playlist. Add a new video here.
- `src/data/ml/modules.ts`: modules and lessons. Each lesson row ends with the video key and start time.
- `src/data/ml/extras.ts`: coding lab, projects and resources.

The playlist has 9 videos. Lessons are mapped to Parts 1 to 4 of the series using each video's chapter list. Their membership in this exact playlist is inferred from the series title and not confirmed; the other videos are not mapped yet.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
npm start
```

The build writes a static site to `out/`.

## Deploy to GitHub Pages

1. Create an empty repository on GitHub.
2. In the repository, open Settings, then Pages, and set Source to GitHub Actions.
3. In this folder, run:

```bash
git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. It reads the base path from GitHub, so a repository sub-path needs no code change.

`NEXT_PUBLIC_SITE_URL` sets the absolute address used for social preview images.

## Content

| What | Where | Origin |
| --- | --- | --- |
| Steps, durations, bullets, resources, links | `content/roadmap.md` | Original roadmap, unchanged |
| Topic explanations, concepts, objectives | `src/data/notes-*.ts` | Added |
| Step summaries, technologies, tasks | `src/data/steps.ts` | Added |
| Provider, type and technology tags, link notes | `src/data/resources.ts` | Added |
| Projects | `src/data/projects.ts` | Two named in the roadmap, twelve suggested |

`npm run generate` rebuilds `src/data/source.generated.ts` from the Markdown. Topic ids follow bullet order, so reordering bullets moves saved progress and notes with them.

## Progress

Saved in the browser's `localStorage`: `ai-roadmap-progress-v1` for AI Engineering; `ml-roadmap-progress-v1`, `ml-roadmap-last-lesson` and `ml-roadmap-notes-v1` for Machine Learning; `roadmap-theme` for the theme. It does not sync between devices.
