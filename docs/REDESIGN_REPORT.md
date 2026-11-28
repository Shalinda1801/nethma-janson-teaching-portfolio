# ED4023 redesign report

The existing React, TypeScript and Vite application now presents Nethma Sewmini Janson’s ED4023 teaching portfolio in navy, cream and white. Seven direct destinations organize her narrative and supporting evidence. The homepage combines her teaching philosophy and approach, reserves the teaching journey for Professional Identity, and places a compact acknowledgement near the footer. The profile photograph stays fixed while three academic images crossfade behind it.

## Seven-page structure

| Page | Content and evidence |
| --- | --- |
| Home | Full name and academic cover, professional headshot, redacted CV download, academic highlights, About Me saree portrait, philosophy and practice, six portfolio shortcuts and acknowledgements |
| Learning Goals | Three-page internship report, two internship priorities, three related portfolio goals, review milestones and direct evidence links |
| Teaching Artefacts | Eight numbered visual cards, deep-linked detail views, four visible reflection sections, grouped teaching aids, and previous/next navigation |
| Feedback & Peer Review | Mentor and lecturer observations linked to teaching materials, feedback given on two distinct topics, and received feedback paired with the response |
| Self-Assessment | Read-only proposed 93/100, programmatic weighting, criterion-level justifications and links, and optional official descriptors |
| Future & PDP | Concluding reflection and three-stage professional development roadmap |
| Professional Identity | In-page links to qualifications, teaching experience, credentials, school community, university life, leadership and integrity, plus a compact CV link and five curriculum/tool cards |

Legacy routes and artefact aliases remain usable.

## Files and technology

| Files | Changes |
| --- | --- |
| `src/App.tsx`, `src/content.ts`, `src/Redesign.css`, `src/Portfolio.css`, `src/RubricRing.tsx`, `index.html` | Page architecture, academic narrative, responsive layout, metadata and assessment display |
| `src/HeroAtmosphere.tsx` | Scoped GSAP crossfades, pause control, visibility and viewport handling, and reduced-motion support |
| `src/DocumentPreview.tsx`, `src/PhotoViewer.tsx` | Lazy PDF.js rendering with page, zoom and rotation controls, and photo galleries with caption, keyboard, fullscreen and zoom controls |
| `src/resourceMedia.ts`, `src/publicEvidence.ts`, `src/videoDurations.ts`, `src/resourceMedia.test.ts` | Typed classification, release boundary, measured durations and production regression test |
| `vite.config.ts`, `.gitignore`, `.vercelignore`, `eslint.config.js` | Loopback-only review media, source exclusions and build separation |

Added React-PDF and Yet Another React Lightbox. The existing React Router, Tailwind CSS, GSAP, Radix Dialog, Lucide, Recharts and Vitest stack was retained. Classroom video uses native playback. The PDF renderer, worker and photo viewer load on demand.

## Media audit

The ZIP and the extracted directory contain 88 byte-matched source files. Both original CV variants are retained privately and one redacted derivative serves both CV links. The review site includes 87 integrated media items.

| Media | Local review | Production build |
| --- | ---: | ---: |
| Photographs and image evidence | 62 | 17 |
| Videos | 13 | 3 |
| PDFs, including the redacted CV | 11 | 9 |
| PowerPoint | 1 | 1 |
| Total | 87 | 30 |

Production includes the two profile photographs, visual teaching materials, four Dean’s List certificate excerpts, three silent teaching-aid demonstrations, the SMART goals report, six lesson plans, and the redacted CV and research documents. Local review adds classroom and community photographs, original teaching recordings, the weekly marks register and the workshop certificate. Thirty production items are staged as publication candidates. The other 57 integrated items remain in loopback review.

The Teachers’ Day plant, wrapped gift card and mug captions were corrected from the photographs. The video gallery distinguishes university board work, a university cohort presentation and school whole-class teaching. The written proposal is labelled DBUG for Grade 10/Class 9 and the presentation TIMSS for Grade 10/Class 10. Neither contains established findings. The public PowerPoint removes the registration detail and the pupil from the embedded board image. The CV, research PDF and certificate excerpts remove identifiers or contact information as appropriate.

The private media inventory and ED4023 checklist are `reference-materials/MEDIA_INVENTORY.md` and `reference-materials/ED4023_COMPLETION.md`.

## Academic and publication status

The seven routes cover the ED4023 portfolio structure and retain the eight artefact topics. Confirmation is still needed for the authorized student ID, final self-scores, original mentor and peer feedback, the final research scope, permission for identifiable media, and signed-out access to a deployed submission. The source materials document the teaching appointment in the narrative, with the appointment letter still outstanding. The weekly register is available for local review. No individual marks or inferred trends appear in production.

## Start and build

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run test
npm run build
npm run preview
```

The Vite build outputs `dist/`. The existing Vercel SPA routing remains in place and original resources, the ZIP, and local review files are excluded from upload. The measured build is 29.4 MB, with a largest file of 3.3 MB. The project has not been deployed. Release approval and signed-out checks remain open. [Vercel limits](https://vercel.com/docs/limits) · [GitHub large-file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)

## Verification

- TypeScript, ESLint, Vitest and the production build passed. Vitest ran six tests, including a production privacy regression check. Vite reported a non-blocking bundle-size warning for the main and lazy PDF viewer chunks.
- Playwright checked the seven page routes at 360, 390, 768, 1024, 1280, 1440 and 1920 px, with direct loading of all eight artefacts. It checked the slideshow crossfade, fixed portrait position, pause control, reduced motion, CV download, PDF page navigation and zoom, photo keyboard navigation and focus restoration, native video playback, and the localhost production preview.
- The browser suite checked all 87 registered media URLs, their thumbnails where present, byte ranges and metadata for all 13 videos, and the absence of the 57 local-review URLs from the production preview. The file audit parsed all 14 retained PDF variants and rendered all 48 production PDF pages. The presentation ZIP passed structural and identifier checks.
- The 21 review screenshots are stored privately in `reference-materials/browser-review/`.
