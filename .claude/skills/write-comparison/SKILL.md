---
name: write-comparison
description: Write an "X vs Y" chair comparison page as content/comparisons/<a>-vs-<b>.mdx from two chair data files and any testing notes. Use when the user asks to "compare <chair> and <chair>", "X vs Y", "which is better, A or B", or wants a head-to-head page.
---

# Write an X vs Y comparison

Comparison searches ("Aeron vs Leap", "Sihoo M57 vs Doro C300") have high buying intent and are easier to rank than
"best chair" terms. The reader wants a decision, so end with a clear pick per situation.

## Steps
1. Make sure both `data/chairs/<a>.json` and `data/chairs/<b>.json` exist (use `add-chair` if not).
2. Slug: both chair slugs in alphabetical order joined by `-vs-` (e.g. `herman-miller-aeron-vs-steelcase-leap`),
   so the same pair never gets two pages.
3. Copy `comparison-template.mdx` (this folder) to `content/comparisons/<slug>.mdx`.
4. Build the spec table with `<CompareTable chairs={["<a>", "<b>"]} />`; highlight differences that matter
   (seat depth range, lumbar type, max weight, warranty, price), not every row.
5. Pick a winner **per use case** (budget, tall users, back support, hot climate/mesh, gaming), with one reason each.
6. If we have tested only one chair, say so plainly and base the other on specs and sources.
7. Link both individual reviews if they exist. Run `seo-check`.

## Checklist
- [ ] Title follows "A vs B: <decision hook>"
- [ ] Prices include the date checked
- [ ] Each chair has at least one "pick this if" reason (no one-sided pages)
- [ ] Clear about which chair(s) we tested in person
- [ ] Disclosure and affiliate buttons for both chairs
