# Editing this site with an AI assistant (ChatGPT or Claude)

This file is for the AI tool Matt DiFiore uses to edit www.difiorebuilders.com. Read it before changing anything.

## How changes go live
- Work on the `client-edits` branch only. Never push to `main`, never force-push, never create other branches.
- Every push to `client-edits` builds a Vercel preview. Revvit reviews it and merges to `main` to publish.
- Keep each change small: one request, one commit, with a plain-English commit message ("Update roofing page intro").

## Where the content lives
**The home page is edited in the page editor at www.difiorebuilders.com/edit, not in files.** If Matt asks
to change the home page, tell him to open /edit (sign in with his email). Changing `content/home-hero.json`
or `content/home-services.json` will not change the live home page.

Everything else: most editable text is in `content/*.json`. Edit these first.

| What | File |
|---|---|
| Before & After gallery | `content/before-after.json` |
| Our Projects page cards | `content/projects.json` |
| FAQ (use `{{phone}}` / `{{charlottePhone}}` for phone numbers) | `content/faq.json` |
| Phone numbers and address | `content/business.json` (needs Revvit's OK) |

Not in content files yet (edit the visible text only, leave the code around it as is):

| What | File |
|---|---|
| Service pages | `src/app/services/<service>/page.tsx` |
| Our Story | `src/app/our-story/page.tsx` |
| Town pages (service areas) | `src/lib/seo/localPages.ts` |
| Blog posts | `src/app/blog/<slug>/page.tsx`, listed in `src/lib/blogPosts.ts` |
| Photos | upload to `public/uploads/` and reference them as `/uploads/file-name.jpg` |

Keep JSON valid: same keys, double quotes, no trailing commas.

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
