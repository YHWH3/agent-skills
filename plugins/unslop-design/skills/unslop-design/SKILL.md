---
name: unslop-design
description: Research-led design process that stops pages looking "AI-made". Researches premium real-world references for the category, extracts what they have in common, matches those patterns to the subject's real content, then builds with design and anti-slop writing rules combined, critiques against the references and verifies across devices. Use whenever the user is building or redesigning any website, landing page, portfolio, app screen, dashboard, deck or UI, and especially when they say it looks generic, templated, cheap, "vibe coded", "AI slop", or ask for it to look premium, polished or like the best sites in its category.
---

# Unslop design

Generated designs look generated because they come from defaults, not from the subject's world. This skill replaces defaults with evidence: look at what the best real examples do, find what they share, match it to this subject's real content, and only then design and write. Then check the result against those references and against a list of known tells.

Work through the phases in order. Don't start writing code before Phase 3 is done.

## Phase 0. Pin down the brief

Write down, in the user's own words where possible:
- The subject (what is being made, for whom) and the page's primary job.
- What they dislike about what exists. Quote it. ("Looks like vibe-coded slop.")
- Hard constraints: things not to reveal, brand rules, hosting limits, deadlines.
- The real content you have: projects, products, numbers, images. Note what is missing.

If the subject or audience is unclear, ask one question. Otherwise proceed.

## Phase 1. Research premium references

Read `references/research.md`.

1. Name the category precisely ("portfolio sites of well-known independent developers", "B2B analytics landing pages", "mobile banking onboarding").
2. Find 8 to 12 best-in-class real examples: award galleries, sites the category's leaders actually run, well-regarded studios. Prefer work by respected practitioners over template marketplaces.
3. Capture them: `node scripts/capture-refs.cjs urls.txt OUTDIR` takes desktop and phone screenshots and a design fingerprint per site (fonts, sizes, weights, colours, content width, uppercase labels, radius variety, motion). Look at the contact sheet yourself.

## Phase 2. Find the correlations

Build the correlation table in `references/research.md` (the script writes a first draft as `OUTDIR/fingerprints.md`). For each dimension (hero, type, colour, layout, density, imagery, navigation, motion, copy voice, signature interaction), record what each reference does, then classify:

- **Conventions**: present in at least half the references. Adopt these. They are why the category reads as premium.
- **Signatures**: what makes one or two references memorable. Pick at most one to adapt for this subject.
- **Absent**: things the references never do. Often these are exactly the generated-looking defaults. Cross-check with `references/slop-tells.md`.

## Phase 3. Match patterns to this subject

Map conventions and the chosen signature onto the subject's real content, and write a short design plan:
- Colour: 4 to 6 named hex values, and where the single accent appears.
- Type: one or two families with roles, a size scale, weights, case.
- Layout: one-line description plus an ASCII wireframe of the first screen and one inner section. Alignment and max width.
- The one bold element (where boldness is spent), and what stays quiet.
- Motion: the one load moment and the interactions that respond to people.
- Voice: person, sentence length, what concrete facts lead.

Then review the plan against the brief: anything that would appear unchanged in a plan for a similar brief is a default. Revise it and say what you changed and why.

## Phase 4. Assemble the skill stack

Read `references/skill-stack.md`. It maps each design and writing skill to the phase where it helps, and says how to combine them:
- **Plan:** `frontend-design`, `better-typography`, `better-colors`, `better-layout`, `apple-design`.
- **Build:** `emil-design-eng` (Emil Kowalski's design-engineering craft), `better-ui`, `better-accessibility`, `better-writing`, `no-ai-slop`.
- **Motion:** `find-animation-opportunities`, `animate`, `animation-vocabulary`.
- **Critique:** `review-animations`, `improve-animations`, `better-interface`, `interface-review`, `no-ai-slop` in detect mode.

Check which are installed and load each at its phase. Where they disagree: the user's words win, then this skill's research, then the individual skills. If none are installed, use this skill's own references: `slop-tells.md`, `writing.md`, `motion.md`, `verification.md`.

## Phase 5. Build with real content

- Use only real content and real images. No placeholder tiles, no invented numbers or claims. If something can't be shown truthfully, leave it out and say so.
- Verify claims before writing them: who made it, whether it's live, whether a feature exists (`references/verification.md` has the checklist).
- Ask the user before showing anything sensitive: client names, personal contact details, unreleased work.
- Build in layers and run the matching skill at each: structure and layout, then type and colour, then detail polish, then copy, then motion.
- Write copy with the writing rules from the start, not as a final pass.
- Motion: find the few places it helps, decide each one with the "should this animate at all?" framework, build it, and keep everything behind reduced-motion (`references/motion.md`).

## Phase 6. Critique loop

Repeat until a full pass finds nothing:
1. Screenshot the build at desktop and phone, and put it beside the top three references on one sheet (`scripts/contact-sheet.cjs`). Compare type scale, whitespace, image treatment and density honestly.
2. Run `scripts/slop-scan.sh index.html styles.css` and fix every real hit.
3. Do a writing pass on every visible string with the humaniser rules: portability test, concrete facts, no banned words or patterns.
4. Run a design critique (`better-interface` if installed): hierarchy, consistency, one bold element, nothing decorative without a job. Review motion with `review-animations`. Remove one accessory.

## Phase 7. Verify like the user will

Read `references/verification.md`. At minimum: 9 widths from 360 to 2560 px in light and dark (`scripts/matrix.cjs`), zero horizontal overflow, the main column centred with equal margins, WCAG 2.1 AA with zero axe violations, every interactive part working by mouse and keyboard, motion off under reduced motion, a Safari-engine and Firefox check, and a look at every screenshot yourself.

Defaults that users have asked for when not told otherwise: light theme by default with a visible switch that remembers the choice; content contained in one centred column on wide monitors; real screenshots over illustrations.

## Phase 8. Report and ship

Tell the user what the research found (the conventions you adopted, the signature you chose and why), what changed, how you verified it, and anything left out or unverified. Publishing anything public needs their explicit approval first.
