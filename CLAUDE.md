# Ergonomic Chair Review Site

An English-language **affiliate review website** for ergonomic office and gaming chairs. It earns commission when
readers buy through our links; we do not sell chairs ourselves.

Market context, price tiers, target buyers and keyword ideas are in
`Ergonomic Chair Market Research_ Demand, Players, Buyers, and the Opportunity for a New Review Site.md`.
Its figures are **unverified estimates**: never publish a number from it without checking the primary source.

## Positioning
- Win with verifiable hands-on testing: our own photos, measurements, body-type fit notes and long-term updates.
- Focus on budget and mid-tier chairs (Sihoo, Flexispot, Ergohuman, Secretlab, Branch, Autonomous, IKEA) that big
  media covers poorly, using the premium chairs (Aeron, Leap, Embody) as benchmarks.
- Lead with comparison ("X vs Y") and problem-based content ("best chair for lower back pain / tall people / under $300").

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Content in MDX; chair data in JSON

## Design system
All colours, type, spacing, radii and component designs come from the ErgonoReview design system:
https://claude.ai/artifact/P6VoKsSkJQFFfV4NHXqYRY (read its `project/README.md` first).
Never invent a colour or size: map Tailwind's theme to its CSS variables (`var(--brand)`, `var(--space-4)`...).

## Commands
- `npm run dev`: local dev server at http://localhost:3000
- `npm run build`: production build. It fails if content references a chair with no data file.
- `npm run lint`
- Next.js 16 with Cache Components on: read `AGENTS.md` and `node_modules/next/dist/docs/` before using a Next API.
  Don't use `dynamicParams` or `new Date()` in rendered output.

## Folder layout
```
app/                         Next.js routes (reviews/[slug], compare/[slug], guides/[slug], chairs/)
components/                  ChairCard, SpecTable, VerdictBox, AffiliateButton, Disclosure, ProsCons
data/chairs/<slug>.json      one file per chair: single source of truth for specs, prices, affiliate links
content/reviews/<slug>.mdx
content/comparisons/<a>-vs-<b>.mdx
content/guides/<slug>.mdx
public/images/chairs/<slug>/ our own photos
```

## Rules for all work
1. **Never invent data.** Measurements, test results, prices and commission rates we have not verified are written as
   `TODO: verify`. Fabricated test results destroy the site's whole value.
2. **Specs come from `data/chairs/*.json`**, not retyped in articles. Articles pull specs through components.
3. **Affiliate links** use `<AffiliateButton>` (which sets `rel="sponsored nofollow noopener"`). Every page with an
   affiliate link shows `<Disclosure />` near the top.
4. **Health content** (back pain, sciatica, posture) is not medical advice: no cure or treatment claims, include a
   "not medical advice, see a professional" note, and mark the page `reviewedBy: TODO` for physiotherapist review.
5. Plain, specific English. Say who a chair is **not** for, not just who it is for.
6. Slugs are lowercase kebab-case: `sihoo-m57`, `sihoo-m57-vs-sihoo-doro-c300`, `best-chair-for-lower-back-pain`.

## Project skills (`.claude/skills/`)
| Skill | Use for |
|---|---|
| `add-chair` | Adding or updating a chair data file |
| `write-review` | A hands-on review of one chair |
| `write-comparison` | "X vs Y" pages |
| `write-buying-guide` | "Best chair for ..." roundups |
| `affiliate-links` | Adding, checking or changing affiliate links and disclosures |
| `seo-check` | Auditing a page before publishing |
| `site-builder` | Building Next.js pages and components |
