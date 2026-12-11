---
name: add-chair
description: Add a new ergonomic chair to the site's catalog or update an existing one in data/chairs/<slug>.json (specs, measurements, price, affiliate links). Use when the user says "add the <chair>", "update the price of", "new chair", or before writing a review or comparison for a chair that has no data file yet.
---

# Add or update a chair

Every chair lives in `data/chairs/<slug>.json` and must match `chair-schema.json` (in this skill's folder).
Reviews, comparisons, guides and cards all read from this file, so it must be accurate.

## Steps
1. **Slug**: `<brand>-<model>` in lowercase kebab-case, e.g. `sihoo-m57`, `herman-miller-aeron`.
   If `data/chairs/<slug>.json` exists, update it instead of creating a duplicate.
2. **Gather facts** from the user, the manufacturer's spec page, or our own measurements. Record where each fact came
   from in `sources`.
3. **Unknown values**: set the field to `null` and add the field name to `todo`. Never guess a measurement or price.
4. **Measured vs claimed**: our tape-measure results go in `measured`; manufacturer claims go in `specs`. Keep both.
5. **Tier**: `premium` ($1,000+), `upper-mid` ($400–900), `mid` ($200–500), `budget` (< $200), based on usual US price.
6. **Prices**: store with currency and `checkedAt` date (YYYY-MM-DD). Prices go stale; never omit the date.
7. **Affiliate links**: follow the `affiliate-links` skill.
8. Set `lastVerified` to today's date and validate the file against the schema.

## Checklist
- [ ] File name equals `slug`
- [ ] Units: centimetres and kilograms (convert from inches/lbs; keep 1 decimal)
- [ ] No invented numbers; every gap is `null` and listed in `todo`
- [ ] `sources` lists every URL or "own measurement YYYY-MM-DD"
- [ ] JSON parses and matches `chair-schema.json`

## Example (shape only, values are placeholders)
```json
{
  "slug": "sihoo-m57",
  "brand": "Sihoo",
  "model": "M57",
  "tier": "budget",
  "type": "office",
  "specs": {
    "seatHeightCm": { "min": null, "max": null },
    "seatDepthCm": { "min": null, "max": null, "adjustable": false },
    "seatWidthCm": null,
    "backrestHeightCm": null,
    "armrests": "2D",
    "lumbar": "adjustable-height",
    "headrest": true,
    "recline": { "maxDegrees": null, "tiltLock": true },
    "seatMaterial": "foam",
    "backMaterial": "mesh",
    "maxWeightKg": null,
    "recommendedUserHeightCm": { "min": null, "max": null },
    "warrantyYears": null
  },
  "measured": null,
  "prices": [{ "store": "amazon-us", "amount": null, "currency": "USD", "checkedAt": "2026-12-12" }],
  "affiliateLinks": [],
  "images": [],
  "sources": ["https://example.com/manufacturer-spec-page"],
  "todo": ["specs.seatHeightCm", "specs.maxWeightKg", "prices[0].amount"],
  "lastVerified": "2026-12-12"
}
```
