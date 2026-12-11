---
name: affiliate-links
description: Add, update, audit or fix affiliate links and disclosures for chairs (Amazon Associates, Impact/AWIN/Rakuten/ShareASale brand programs like Secretlab, Branch, Flexispot, Autonomous). Use when the user pastes an affiliate link, joins a program, asks to "check links", "fix broken links", changes which store a button points to, or asks about disclosure.
---

# Affiliate links and disclosure

Links are stored only in `data/chairs/<slug>.json` → `affiliateLinks`. Pages never hard-code affiliate URLs; they
render `<AffiliateButton chair="<slug>" />`, which picks the link.

## Adding a link
1. Get the exact tracking URL from the user (never construct or guess tracking IDs or tags).
2. Add it to `affiliateLinks` with `program`, `store`, `url`, `addedAt` (today), `status: "unchecked"`.
3. Order the array by preference. Default priority for revenue (approximate, from the research report; confirm
   current rates in each program dashboard):
   1. Brand DTC programs via Impact/AWIN etc. (~5–10%+, ~30-day cookie)
   2. Premium retailer programs (low %, high ticket)
   3. Amazon Associates (~3% on furniture, 24-hour cookie; good conversion and broad catalog)
4. Record the commission rate only if the user confirms it from the dashboard.

## Rendering rules (enforced in `components/AffiliateButton.tsx`)
- `rel="sponsored nofollow noopener"` and `target="_blank"`
- Button text names the store: "Check price at Amazon", not "Buy now"
- No live prices from Amazon unless pulled via its API (Amazon's terms forbid showing stale prices); otherwise show
  "Check price"
- Fallback when all links are `broken`: hide the button and show "Currently unavailable"

## Disclosure
Every page with an affiliate link renders `<Disclosure />` above the first link:
> We may earn a commission when you buy through links on this page, at no extra cost to you. This never affects
> our ratings.

Sponsored or free-sample reviews also state it in the intro: "<Brand> sent us this chair for free; they did not see
this review before publication."

## Auditing links
1. List all `affiliateLinks` across `data/chairs/*.json`.
2. Request each URL (HEAD, follow redirects) and check the final page is the right product and in stock.
3. Update `status` and `lastChecked`; report broken or out-of-stock links to the user with the affected pages
   (grep `content/` for the chair slug).

## Checklist
- [ ] URL came from the user or program dashboard
- [ ] No affiliate URLs inside MDX files
- [ ] Disclosure present on every page that shows a button
