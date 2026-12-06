# Researching references and finding correlations

## Finding good references

- Search for the category the way a practitioner would: "best portfolio sites of independent developers", "award-winning fintech onboarding", "Awwwards SaaS landing", "site of the day [category]". Also go straight to the leaders: the companies, studios or people the user's audience already admires.
- Prefer sites people actually run over showcase mock-ups and template marketplaces. Templates are where defaults come from.
- Aim for range within quality: 8 to 12 sites, including at least two that are very restrained and one that is bolder.
- Reject a reference if it relies on things this project can't have (custom 3D, a photo shoot, a brand illustrator), unless the user has them.

Write the chosen URLs one per line in `urls.txt`.

## Capturing

```bash
node scripts/capture-refs.cjs urls.txt refs
```

For each URL this saves `refs/NN-desktop.png` (1440 × 900 first screen), `refs/NN-phone.png` (390 × 844) and `refs/NN-full.png` (desktop, capped height). It also writes `refs/fingerprints.json` and a first-draft table in `refs/fingerprints.md`, plus `refs/sheet.png` with every desktop screen together.

The fingerprint is measured from the live page: heading and body font families, h1 size, weight and case, body size and line height, content max width, page background, text and accent colours, how many small uppercase letter-spaced labels it uses, how many different border radii, how many monospace elements, whether anything animates on load, and the number of sections.

Always look at the screenshots. Numbers tell you about type and colour; only your eyes tell you about composition and feel.

## The correlation table

Fill one row per dimension, one column per reference, then the last three columns.

| Dimension | Ref 1 | Ref 2 | … | Convention (≥ half) | Signature (memorable outlier) | Never seen |
|---|---|---|---|---|---|---|
| Hero (what fills the first screen) | | | | | | |
| Headline (size, weight, case, person) | | | | | | |
| Type families and how many | | | | | | |
| Body size and measure | | | | | | |
| Colour count and accent use | | | | | | |
| Background (white, off-white, dark) | | | | | | |
| Layout (columns, max width, alignment) | | | | | | |
| Density and whitespace | | | | | | |
| Imagery (real screens, photos, illustration, none) | | | | | | |
| How work or items are listed (list, grid, cards) | | | | | | |
| Navigation | | | | | | |
| Motion (load, scroll, hover) | | | | | | |
| Copy voice (person, sentence length, specificity) | | | | | | |
| Signature interaction | | | | | | |

How to read it:
- **Conventions** are the floor. Breaking one needs a reason grounded in the subject.
- **Signatures** are options. Take at most one, adapted to this subject's own material, so the result isn't a copy of any single reference.
- **Never seen** is a warning list. If the generated draft does something no reference does (neon accent on black, uppercase eyebrows over every heading, card grids with identical shadows), that's usually slop.

## Turning it into a plan

Write the plan from the table, not from memory: each choice in the plan should point to a convention, the chosen signature, or the subject's own content. Anything that points to none of these is a default; replace it or cut it.

Don't copy any reference's layout, copy, imagery or branding. Use the patterns, not the pages.
