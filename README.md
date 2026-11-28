# Nethma Sewmini Janson · Teaching e-Portfolio

An ED4023 teaching portfolio for Mathematics and Physical Sciences education. Phase 1 provides the site structure, interactive globes, portfolio content and evidence placeholders. The proposed 93/100 is a draft self-assessment.

## Run locally

```sh
npm install
npm run dev
npm run typecheck
npm run lint
npm run test
npm run build
npm run preview
```

Use Node.js 22.12 or newer. Vite builds the application into `dist/`.

## Technology and files

- `src/main.tsx` mounts the React application. `src/App.tsx` contains the React Router layout, pages, filters, Embla carousel, Radix preview and portfolio navigation.
- `src/content.ts` contains the profile, media registry, learning goals, artefact metadata, rubric and score calculation. `src/RubricRing.tsx` renders the weighted score visualization with Recharts. `src/content.test.ts` covers the scoring and media rules.
- `src/Globe.tsx` manages the static fallback, viewport visibility and reduced motion. `src/EarthScene.tsx` contains the lazy React Three Fiber canvas, Natural Earth map, atmospheric rim shader, orbit geometry, particles and pointer response. The Earth takes approximately 56 seconds to rotate.
- `src/index.css` declares Tailwind design tokens. `src/App.css` contains layout and component styles. `src/assets/` contains bundled visual assets.
- GSAP and ScrollTrigger animate page entrances, filter results, section reveals, timelines and teaching principle reveals. Motion is configured in `src/usePortfolioMotion.ts`. CSS supplies pointer spotlights and dropdown and dialog transitions. Effects respect the system reduced-motion preference.
- `public/media/` is reserved for approved public evidence. `reference-materials/` is private and Git-ignored. `vercel.json` configures SPA routes for Vercel.

## Routes

| Area | Paths |
| --- | --- |
| Home and introduction | `/`, `/about-me` (alias `/about`), `/teaching-philosophy`, `/learning-goals` |
| Teaching | `/teaching-experience`, `/teaching-artefacts`, `/recorded-lessons`, `/teaching-resources` |
| Professional identity | `/professional-identity`, `/certificates`, `/leadership`, `/swot-analysis` |
| Feedback and research | `/feedback` (alias `/feedback-peer-review`), `/peer-evaluation`, `/research` |
| Assessment | `/self-assessment`, `/concluding-reflection`, `/professional-development-plan` (alias `/professional-development`) |
| Portfolio information | `/academic-integrity`, `/references`, `/acknowledgements`, `/contact` |

Artefact detail pages use `/teaching-artefacts/` followed by `clil-lesson-plans`, `classroom-progression`, `past-paper-program`, `visual-teaching-aids`, `inclusive-sen-collaboration`, `classroom-teaching-videos`, `academic-excellence` or `geometry-textbook-analysis`. Unknown paths display a custom 404 page.

## Content and deployment

- [Content update guide](docs/CONTENT_UPDATE_GUIDE.md)
- [Media checklist](docs/MEDIA_CHECKLIST.md)
- [ED4023 rubric mapping](docs/RUBRIC_MAPPING.md)
- [Source verification](docs/SOURCE_VERIFICATION.md)
- [Asset attribution](docs/ASSET_ATTRIBUTION.md)
- [Vercel deployment](docs/DEPLOYMENT_GUIDE.md)

The homepage returns to the original cinematic desk hero, paired About Me and Teaching Philosophy previews, and three featured academic links. The lamp and globe occupy separate portions of the study image and canvas. The composition lives in `src/Classic.css`. Approved teaching evidence is configured in the central media registry.
