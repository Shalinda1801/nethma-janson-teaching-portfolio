# Content update guide

## Profile and contact

In `src/content.ts`, populate `profile.studentId` after confirming what the module requires on the public cover. Set `profile.email` and `profile.linkedIn` to owner-approved professional channels. Set `profile.showSwot` to `false` to hide the optional reflection.

## Media

Copy an approved, redacted file into the matching subfolder of `public/media/`. In the `media` registry in `src/content.ts`, add a record under the relevant key. For example, after approval:

```ts
portrait: [{
  id: 'about-portrait',
  title: 'About Me portrait',
  kind: 'image',
  localPath: '/media/profile/about-portrait.webp',
  alt: 'Nethma Sewmini Janson',
  status: 'approved',
  availability: 'available',
}],
```

Use `heroPortrait` for the transparent hero portrait and `cv` for the CV. Use `research` for the research PDF. Use the visible recording, resource, feedback, experience or achievement title as the key for those galleries. Use the artefact slug for its supporting files. Use `kind: 'image'`, `'pdf'`, `'video'` or `'link'` to match the item. Add a caption, attribution, relationship details and alt text as appropriate.

Use a verified HTTPS preview URL for external media. For Google Drive videos, use `https://drive.google.com/file/d/FILE_ID/preview` with `provider: 'drive'`. For YouTube, use `https://www.youtube-nocookie.com/embed/VIDEO_ID` with `provider: 'youtube'`. Use `provider: 'local'` for a local MP4 or `provider: 'external'` for an approved external watch page. Test accessibility and sharing permissions in a signed-out browser. Where consent is required, set `requiresConsent: true` and set `consentConfirmed: true` only after approval.

Any file placed in `public/` will be copied to the build and can be requested directly. Keep draft, private and unredacted originals in `reference-materials/`. Approval logic controls rendering and does not protect a file placed in the public directory.

## Academic writing and evidence

- Add new artefacts to the `artefacts` list in `src/content.ts`, choose artwork in `artefactIcons` in `src/App.tsx`, and add a corresponding record to `artefactDetails`. Use a unique URL slug.
- Fill `artefactDetails[slug].reflections` in the order displayed on each detail page. Add confirmed grade, syllabus, topic, date, theories, references and related goal indexes.
- Fill `finalGoalReflections` using indexes 0, 1 and 2. Add verified anonymized progress records to the appropriate artefact. Identify the time period, measurement and context before making claims about student outcomes.
- Review `mentor` and `peerGroups` in `src/App.tsx`. Add the approved source, date, context, original feedback, response and evidence of change. Add approved supporting records to the media registry. Update draft status after owner review.
- Update the research documentation and bibliography in `src/App.tsx` when the exact methodology, findings and citations are supplied. Keep education illustrations clearly labeled.
- Reassess each criterion against the official descriptors. Update the proposed scores in `rubric` and the corresponding justifications in `rubricEvidence` in `src/content.ts`. The score controls on the page calculate a working total in memory.

Set `profile.canonicalOrigin` to the approved site origin before publication. Update the static Open Graph image URL in `index.html` to the absolute HTTPS URL for social crawlers. Keep the draft `noindex` meta tag until the owner wants search indexing, then remove it from `index.html`. Search indexing settings do not restrict direct access.

For local videos, add an approved WebVTT file using the media record’s `captions` field and supply a reviewed `transcript`. For hosted recordings, enable captions on the provider and include the transcript in the media record when available.

The Contact page uses `profile.phone` for the call link and WhatsApp message form. Add approved social links to `profile.socialLinks` in `src/content.ts` as `{ label, url }` entries.
