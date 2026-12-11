# ErgonoReview

An independent, English-language affiliate review site for ergonomic office chairs. Every review tells you who a
chair is **not** for, and every number links to its source.

Built with Next.js (App Router), TypeScript, Tailwind CSS and MDX. Styling follows the
[ErgonoReview design system](https://claude.ai/artifact/P6VoKsSkJQFFfV4NHXqYRY).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fails if content names a chair with no data file)
npm start        # serve the production build
```

## Layout

```
app/                     routes: /, /reviews, /compare, /guides, /chairs, /about, /how-we-test, /disclosure
components/              site chrome, chair components (ChairCard, SpecTable, VerdictBox...), MDX renderer
lib/                     chair and content loaders, structured data, site settings
data/chairs/<slug>.json  one file per chair: specs, dated prices, links, sources, TODOs
content/                 reviews, comparisons and guides in MDX
.claude/skills/          Claude Code skills for adding chairs, writing reviews, SEO checks
```

## Chairs covered

- Sihoo M57 (budget)
- Branch Ergonomic Chair (upper-mid)

Both pages are **first looks based on published specs**. Neither chair has been tested in person yet, so they have no
scores. Values the makers don't publish are shown as "TODO: verify".

## Before launch

- [ ] Branch's price (not checked yet)
- [ ] Tracked affiliate links in `data/chairs/*.json`
- [ ] Hands-on testing, measurements, own photos and scores
- [ ] Named reviewers on the About page; physiotherapist review of the back-pain wording
- [ ] Real domain in `lib/site.ts` (or set `NEXT_PUBLIC_SITE_URL`)
