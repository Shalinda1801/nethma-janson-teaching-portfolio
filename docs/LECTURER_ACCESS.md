# Lecturer-only evidence on Vercel

The public portfolio uses its existing static assets. The separate lecturer sign-in is at [Lecturer access](https://nethma-janson-teaching-portfolio.vercel.app/api/lecturer?action=login). After sign-in, eligible evidence appears in its original position. It uses the existing photo, PDF, and video components. An authorized lecturer can download permitted files, so obtain authorization for that use as well.

## Activate on the existing project

1. Obtain institutional approval for the exact copies, named recipients, storage location and end date. Use the existing local permission checklist as the mapping for the 26 restricted sources. Include thumbnails and any retained audio in the approval. Keep original files in their private local folders.
2. In the existing Vercel project's **Storage** tab, create a **Private** Blob store only after the institution approves it. Use a dedicated store for this evidence. Upload only approved copies at exactly `lecturer-evidence/<review-relative-path>` with random suffixes disabled. For example, the private key for a cleared `feedback/camscanner-2026-11-28-22-16.pdf` is `lecturer-evidence/feedback/camscanner-2026-11-28-22-16.pdf`. The review-relative path comes from the checklist, without a leading slash. A cleared thumbnail can be uploaded under its own key in the same prefix. Use the dashboard or the Blob CLI with the private store selected. [Private Blob setup](https://vercel.com/docs/vercel-blob/private-storage) · [Vercel Blob CLI](https://vercel.com/docs/cli/blob)
3. Add these **Production-only** environment variables in the existing project.

| Name | Value |
| --- | --- |
| LECTURER_BLOB_ORIGIN | Private store origin such as `https://STORE_ID.private.blob.vercel-storage.com`, with the actual lowercase store ID and no trailing slash |
| LECTURER_BLOB_TOKEN | The dedicated private store's read-write credential |
| LECTURER_SESSION_SECRET | Independent 32 random bytes encoded as base64url |
| LECTURER_GRANTS | JSON mapping a unique lecturer ID to its access-key hash, expiry and approved path mapping |

Treat the token, session secret, and grants as server-side secrets. Keep them out of Git, public files, and Vite environment variables.

Generate the session secret on a trusted workstation.

```powershell
node -p "require('node:crypto').randomBytes(32).toString('base64url')"
```

Generate a **different** random access key for each named lecturer. Record the lecturer's identity against the issued ID in the institution's access register. Send the key privately to that lecturer. Store only its SHA-256 digest in Vercel.

```powershell
node -e "const c=require('node:crypto'); const k=c.randomBytes(32).toString('base64url'); console.log('Access key: '+k); console.log('SHA-256: '+c.createHash('sha256').update(k).digest('hex'))"
```

Use this JSON shape. Replace the placeholders and example paths with real approved grants. Use lowercase letters, digits and hyphens in lecturer IDs. Keys under `evidence` are review-relative media paths. Values are the exact approved thumbnail paths, or JSON `null` for no thumbnail. A JPEG may reference its own path as the thumbnail.

```json
{
  "lecturer-a": {
    "sha256": "<64-character lowercase hexadecimal digest>",
    "expiresAt": "<institution-approved ISO 8601 timestamp, including timezone>",
    "evidence": {
      "feedback/camscanner-2026-11-28-22-16.pdf": null,
      "photos/img-6389.mp4": "photos/img-6389.webp"
    }
  }
}
```

4. Redeploy production. On the existing domain, sign in with one granted lecturer and verify the expected files and interactions. From a signed-out browser and from a second lecturer with a different grant, the same direct file URL must return 404 when outside the grant. Confirm the raw private Blob URL also requires storage authorization. The authenticated endpoint runs on the canonical portfolio domain. Anonymous requests and preview domains receive no private evidence.
5. To revoke a lecturer, remove the grant or replace its access-key digest, then redeploy production. Remove individual entries to revoke file access. Sessions expire after at most four hours and at the earlier grant deadline. The separate lecturer sign-in page also provides sign-out. Access keys are individual credentials issued by the administrator. If institutional SSO is mandatory, obtain approval for an SSO integration before enabling this credential-based access.
