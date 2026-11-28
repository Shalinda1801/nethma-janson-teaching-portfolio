# Vercel deployment

1. After reviewing evidence, run `npm install`, `npm run typecheck`, `npm run lint`, `npm run test` and `npm run build`.
2. Inspect `dist/` for approved public content. Verify the repository excludes the private reference directory and unpublished evidence.
3. Push the approved revision to GitHub, then import the repository in Vercel. Select Vite, use `npm install` to install, `npm run build` to build and `dist` as the output directory. The site needs no environment variables.
4. After deployment, open a nested artefact URL and the public cover directly in a signed-out browser. Check approved videos, documents and images with the same access level visitors will have.
5. For subsequent approved updates, commit and push to the configured Vercel branch. Verify the new deployment and update the academic submission link if required.
