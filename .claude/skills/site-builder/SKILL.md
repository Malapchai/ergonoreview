---
name: site-builder
description: Build or change the Next.js + Tailwind code of the chair review site — scaffolding the project, page routes, MDX loading, chair data loading, components (ChairCard, SpecTable, CompareTable, VerdictBox, AffiliateButton, Disclosure, ProsCons, FAQ), metadata, JSON-LD, sitemap. Use when the user asks to "set up the site", "create the homepage", "add a page/component", "fix the layout", or anything about the website's code rather than its articles.
---

# Build the Next.js site

## Stack
- Next.js (App Router, latest stable), TypeScript (strict), Tailwind CSS
- MDX via `next-mdx-remote` (or `@next/mdx`) with `gray-matter` for frontmatter
- Static generation for all content pages (`generateStaticParams`); no database
- Deployed as a static/edge-friendly site (e.g. Vercel)

## Scaffolding (first time only)
```
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*"
```
Then create `data/chairs/`, `content/{reviews,comparisons,guides}/`, `public/images/chairs/`, `lib/`, `components/`.
Ask before running installs.

## Routes
| Route | Source |
|---|---|
| `/` | Latest reviews, top guides, featured comparisons |
| `/reviews`, `/reviews/[slug]` | `content/reviews/*.mdx` |
| `/compare`, `/compare/[slug]` | `content/comparisons/*.mdx` |
| `/guides`, `/guides/[slug]` | `content/guides/*.mdx` |
| `/chairs` | Filterable catalog from `data/chairs/*.json` (tier, price, max weight, height range) |
| `/about`, `/how-we-test`, `/disclosure`, `/authors/[slug]` | Trust pages (required for E-E-A-T) |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` |

## lib/
- `lib/chairs.ts`: `getChair(slug)`, `getAllChairs()` — read and type the JSON (`type Chair` mirrors
  `.claude/skills/add-chair/chair-schema.json`); throw at build time if a referenced chair is missing.
- `lib/content.ts`: `getPost(type, slug)`, `getAllPosts(type)` — frontmatter + MDX.
- `lib/jsonld.ts`: builders for Product+Review, ItemList, FAQPage, Article, BreadcrumbList (see `seo-check`).

## Components (all server components unless interactive)
| Component | Notes |
|---|---|
| `Disclosure` | Fixed text from the `affiliate-links` skill; links to `/disclosure` |
| `AffiliateButton` | `chair` prop; first `ok`/`unchecked` link; `rel="sponsored nofollow noopener"`, `target="_blank"`; text "Check price at <Store>" |
| `ChairCard` | Image, name, tier badge, key specs, score if reviewed, link to review |
| `SpecTable` | Specs from JSON; `showMeasured` adds our measured column; shows `—` for null |
| `CompareTable` | Two or more chairs side by side; highlights rows that differ |
| `VerdictBox` | Score, buy-if / skip-if |
| `ProsCons`, `FAQ` | `FAQ` also feeds FAQPage JSON-LD |

## Design system
Styling follows the ErgonoReview design system: https://claude.ai/artifact/P6VoKsSkJQFFfV4NHXqYRY
- Read its `project/README.md` (brand book and page recipes), then `project/api/tokens.md` and the
  `project/components/<Name>/README.md` of each component you build.
- Copy its `project/tokens.css` into `app/tokens.css`, import it in the root layout, and point Tailwind's theme at the
  variables (`colors.brand: 'var(--brand)'`, `spacing.4: 'var(--space-4)'`, `borderRadius.md: 'var(--radius-md)'`).
  Light/dark switch with `data-theme` on `<html>`.
- Fonts via `next/font/google`: Source Serif 4 → `--font-serif`, Public Sans → `--font-sans`, IBM Plex Mono → `--font-mono`.
- Components keep the design system's names and props (`project/components/index.d.ts`); its `bundle.js` is the
  reference implementation to port into typed React components.

## Conventions
- Use the Metadata API (`generateMetadata`) from frontmatter; canonical URLs; Open Graph image per page.
- `next/image` for all images; `alt` from data.
- Mobile-first; readable line length (`max-w-prose` for articles); accessible contrast; visible focus states.
- Keep pages fast: no client JS on article pages except interactive filters on `/chairs`.
- Never put affiliate URLs, prices or specs directly in page code — read them from `data/chairs`.

## Verify
Run `npm run build` (catches missing chairs and type errors) and `npm run lint`; open `npm run dev` and check one
page of each type on mobile width.
