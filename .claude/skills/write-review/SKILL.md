---
name: write-review
description: Write or update a hands-on review of one ergonomic chair as content/reviews/<slug>.mdx, built from the chair's data file and the reviewer's own testing notes. Use when the user asks to "review the <chair>", "write a review", "add a long-term update", or shares test notes, photos or measurements for a chair.
---

# Write a chair review

Our reviews beat big media only if they show real testing. A review without the reviewer's own observations is a
spec sheet, so ask for test notes before writing.

## Steps
1. Make sure `data/chairs/<slug>.json` exists; if not, run the `add-chair` skill first.
2. **Collect testing evidence from the user** (ask if missing):
   - How long they used it and for how many hours a day
   - Tester height/weight (or the testers', for body-type notes)
   - Own measurements, assembly time, photos
   - What felt good, what hurt or annoyed them, anything that broke
3. Copy `review-template.mdx` (this folder) to `content/reviews/<slug>.mdx` and fill it in.
4. Specs come from components (`<SpecTable chair="<slug>" />`), not retyped numbers.
5. Write a clear verdict: a score out of 10, one sentence on who should buy it, one on who should not.
6. Compare with 1–2 alternatives in the same tier and one benchmark (e.g. Aeron, Leap) and link those pages.
7. Back-pain claims: describe fit and support ("the lumbar pad sat at my belt line"), never health outcomes
   ("cures back pain"). Add the medical note from the template.
8. Run the `seo-check` skill on the result.

## Long-term updates
For 3, 6 or 12-month updates, add a dated entry under "Long-term updates" and update `updatedAt`. Do not
rewrite the original findings; note what changed (foam flattening, squeaks, mesh sagging).

## Checklist
- [ ] Every claim of experience comes from the user's notes (nothing invented)
- [ ] Gaps marked `TODO: verify`
- [ ] Verdict, "who it's for" and "who should skip it" present
- [ ] `<Disclosure />` at the top; buttons use `<AffiliateButton>`
- [ ] At least 3 own photos with descriptive alt text (or `TODO: photos`)
- [ ] Links to 2+ related reviews, comparisons or guides
