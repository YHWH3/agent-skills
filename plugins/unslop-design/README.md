# unslop-design

A skill for designing and redesigning pages so they don't look generated.

```
/plugin install unslop-design --marketplace YHWH3/agent-skills
```

It makes the agent:
1. research 8 to 12 premium real-world references for the category,
2. capture and measure them (fonts, sizes, colours, width, labels, motion),
3. find the correlations: conventions the best share, one memorable signature, and things they never do,
4. match those patterns to your real content in a written design plan,
5. build with a stack of design and writing skills, each at the right phase: frontend-design, Emil Kowalski's emil-design-eng, apple-design, the better-* skills (typography, colours, layout, UI, accessibility, writing), no-ai-slop, and the animation skills (find opportunities, animate, review). Its own references cover the essentials when those aren't installed,
6. critique side by side with the references and run a slop scan,
7. verify on 9 screen widths, both themes, accessibility, motion and other browsers.

Tools in `skills/unslop-design/scripts/`: `capture-refs.cjs`, `slop-scan.sh`, `matrix.cjs`, `contact-sheet.cjs`, `blur.cjs`. They need Playwright and axe-core; see `references/verification.md`.
