# Editing this site with an AI assistant (ChatGPT or Claude)

This file is for the AI tool Matt DiFiore uses to edit www.difiorebuilders.com. Read it before changing anything.

## How changes go live
- Work on the `client-edits` branch only. Never push to `main`, never force-push, never create other branches.
- Every push to `client-edits` builds a Vercel preview. Revvit reviews it and merges to `main` to publish.
- Keep each change small: one request, one commit, with a plain-English commit message ("Update roofing page intro").

## Where the content lives
| What | File |
|---|---|
| Home page hero headline and buttons | `src/components/Hero.tsx` |
| Home page service bands (titles, taglines, photos) | `src/components/Services.tsx` (`BANDS` list) |
| Service pages | `src/app/services/<service>/page.tsx` |
| Our Story | `src/app/our-story/page.tsx` |
| Past Projects / Before & After | `src/app/our-projects/page.tsx`, `src/components/before-after/` |
| FAQ | `src/app/faq/page.tsx` |
| Town pages (service areas) | `src/lib/seo/localPages.ts` |
| Blog posts | `src/app/blog/<slug>/page.tsx`, listed in `src/lib/blogPosts.ts` |
| Photos | `public/` (reference them as `/file-name.jpg`) |

Change only the visible text, photo file names and alt text inside these files. Keep the surrounding code exactly as it is.

## Do not touch
- Layout, styling and class names, `src/app/layout.tsx`, `src/middleware.ts`
- `next.config.ts`, `vercel.json`, `package.json`, `package-lock.json`, `.github/`
- SEO and schema files: `src/lib/seo/`, `src/app/sitemap.ts`, `src/app/robots.ts`, metadata/`title`/`description` blocks
- API routes in `src/app/api/` and the estimator/calculator logic

## Needs Revvit's OK first (say so in the commit message)
- Prices or cost figures
- Phone numbers, address, email (`src/lib/seo/constants.ts`)
- New pages or deleting pages

## Facts
Never invent business facts (years in business, licenses, awards, reviews, service towns). Use only what is already on the site or what Matt states in the chat.

## Mobile
Text must read well on a phone. Prefer shorter sentences; don't add long unbroken words or wide tables.
