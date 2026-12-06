# The skill stack: which skill to load at which phase

This process coordinates other design and writing skills rather than replacing them. Check which of these are installed (common locations: `~/.claude/skills`, `~/.codex/skills`, `~/.agents/skills`, plugin skills) and load each one at the phase shown. Skip any that aren't installed; the essentials are summarised in this skill's other reference files.

When skills disagree: the user's words win, then this skill's research findings, then the individual skills.

| Phase | Skill | What it contributes |
|---|---|---|
| 3. Plan | `frontend-design` | Overall aesthetic direction: a deliberate palette, type and layout plan, the list of generated-looking defaults, "spend boldness in one place". |
| 3. Plan | `better-typography` | Choosing and pairing typefaces, the type scale, heading hierarchy, line length, wrapping. |
| 3. Plan | `better-colors` | Palette in OKLCH, contrast checks, semantic colour tokens, light and dark themes. |
| 3. Plan | `better-layout` | Grouping, alignment, reading order, what collapses at small sizes, breakpoints. |
| 3. Plan | `apple-design` | Typographic detail (optical sizing, tracking, leading), depth and materials, physical motion feel. |
| 5. Build | `emil-design-eng` | Emil Kowalski's design-engineering craft: component polish, responsive buttons, origin-aware popovers, interruptible transitions, the "should this animate at all?" framework, easing and duration rules. |
| 5. Build | `better-ui` | The small details: borders, shadows, surfaces, hover and active states, icons, perceived performance. |
| 5. Build | `better-accessibility` | Focus states, keyboard support, ARIA, forms, dialogs, screen readers. |
| 5. Build | `better-writing` | Interface copy: button labels, errors, empty states, consistent action names. |
| 5. Build | `no-ai-slop` | Prose: removes AI writing patterns while keeping the person's voice (edit mode), or lists them without rewriting (detect mode). |
| 5. Motion | `find-animation-opportunities` | Where motion would help, and where it shouldn't be added. Proposes exact values. |
| 5. Motion | `animate` | Builds each animation in the right order of decisions: whether, why, tool, properties, curve, duration, interruption, exit. |
| 5. Motion | `animation-vocabulary` | The exact names of motion effects, so the plan and the review use precise terms. |
| 6. Critique | `review-animations` | Reviews motion code against Emil Kowalski's craft bar. Flags by default. |
| 6. Critique | `improve-animations` | Audits all motion and writes prioritised fix plans. |
| 6. Critique | `better-interface` | A holistic review that runs the accessibility, layout, writing, typography, colour and UI lenses together. |
| 6. Critique | `interface-review` | Reviews a specific change (uncommitted work, branch or pull request) and sorts findings into new, regression or pre-existing. |
| 6. Critique | `no-ai-slop` (detect mode) | Final pass on every visible string. |

## How to use them together

- **Plan with the research, refine with the specialists.** Write the design plan from the correlation table first, then run it past the Phase 3 skills. They sharpen choices; they don't replace the research.
- **Build in layers.** Structure and layout, then typography and colour, then detail polish, then copy, then motion. Run the matching skill at each layer.
- **Motion has its own loop.** Find opportunities, decide with Emil's framework, build with `animate`, review with `review-animations`. Most proposed animations should be rejected.
- **Critique with fresh eyes.** Run `better-interface` for the whole screen and `review-animations` for motion, then `no-ai-slop` in detect mode. Fix, then run `scripts/slop-scan.sh` again.

## If none are installed

Use `references/slop-tells.md` (visual), `references/writing.md` (copy), `references/motion.md` (motion) and `references/verification.md` (testing). They carry the essentials of the stack above in short form.
