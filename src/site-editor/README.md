# Revvit site editor

Drag-and-drop page editing for client sites, built on [Puck](https://puckeditor.com) (MIT, self-hosted).
The client opens `/edit`, signs in with an emailed link, types over text on the page, swaps or uploads
photos, adds, reorders or removes sections, previews phone, tablet and desktop, and clicks Publish.

- **Live on publish.** Each publish is saved as a new JSON file in Vercel Blob and the page refreshes
  at once. Nothing is overwritten.
- **Logged and restorable.** History lists every publish (when, by whom). Restore puts an older
  version back by publishing it again, so the log is never rewritten.
- **SEO stays in code.** Titles, descriptions, schema, the H1 and business details are not editor
  fields.

## Files

| Copy as-is between sites | Per site |
|---|---|
| `src/site-editor/*` (auth, store, handlers, components, editor.css) | `src/site-editor/settings.ts` (site name, from-address, cookie, pages) |
| `src/app/api/site-editor/[action]/route.ts` | `src/lib/editor/config.tsx` + `blocks.tsx` (which sections and fields) |
| `scripts/editor-library.mjs` (`npm run editor:library`) | `src/lib/editor/<page>-default.ts` (the page as built, used until the first publish) |
| | `src/app/edit/` and the page that renders with `<Render>` |

Dependencies: `@puckeditor/core`, `@vercel/blob`. Add `*.public.blob.vercel-storage.com` to
`images.remotePatterns`.

## Vercel setup (per site)

| Env var | What |
|---|---|
| `BLOB_READ_WRITE_TOKEN` | Added automatically when you connect a Blob store to the project (Storage tab). Without it, `/edit` works in preview-only mode. |
| `EDITOR_EMAILS` | Comma-separated emails allowed to edit. Remove an email to end that person's access at once. |
| `EDITOR_SECRET` | Optional. Signs links and sessions. When unset, a key derived from `BLOB_READ_WRITE_TOKEN` is used. Changing either signs everyone out. |
| `RESEND_API_KEY` | Sends the sign-in emails. `EDITOR_FROM_EMAIL` overrides the from-address. |

Local dev without Blob writes publishes to `./.content/` (git-ignored).
