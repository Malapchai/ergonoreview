---
name: write-buying-guide
description: Write a "best ergonomic chair for ..." roundup or buying guide as content/guides/<slug>.mdx, for a budget ("under $300"), body type (tall, petite, heavy), condition (lower back pain, sciatica) or use (gaming, small spaces, hot rooms). Use when the user asks for a "best chairs" list, a roundup, top picks, or an evergreen how-to guide (chair setup, mesh vs foam, seat depth explained).
---

# Write a buying guide or roundup

Problem-based guides are the site's main traffic opportunity (see "Keyword and content opportunities" in the
market research report). They must recommend chairs that fit the problem, explained by the criteria that matter.

## Steps
1. Define the **target reader and keyword** (e.g. "best office chair for tall people"). Slug: `best-chair-for-tall-people`,
   `best-ergonomic-chair-under-300`.
2. Define **selection criteria** tied to the problem, with numbers where possible:
   - Tall: seat height max, seat depth max, backrest height
   - Petite: seat height min, seat depth min
   - Heavy: max weight, base material, seat width
   - Lower back pain: adjustable lumbar (height + depth), seat depth adjustment, recline with lock
   - Budget: price ceiling with currency and date
3. Filter `data/chairs/*.json` against those criteria. Pick 3–7 chairs; each needs a distinct role ("best overall",
   "best budget", "best for heavier users"...). Do not list chairs that fail the criteria.
4. Copy `guide-template.mdx` (this folder) to `content/guides/<slug>.mdx` and fill it in.
5. Mark clearly which picks we tested in person vs. selected by specs.
6. For health topics: add the medical note, set `reviewedBy: null` (to be filled by a physiotherapist), and describe
   features, not treatment outcomes.
7. Add an FAQ (3–5 real questions). Run `seo-check`.

For evergreen how-to guides (no product list), skip steps 3 and 5 and use the "How to choose" and FAQ sections only.

## Checklist
- [ ] Criteria are stated before the picks
- [ ] Each pick explains why it fits *this* reader, with a spec that proves it
- [ ] Tested vs not-tested is clear
- [ ] Prices dated; no invented numbers
- [ ] Disclosure, affiliate buttons, links to individual reviews
