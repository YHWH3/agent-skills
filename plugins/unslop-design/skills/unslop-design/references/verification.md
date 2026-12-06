# Verification

Test the way the user will look at it: on their own big monitor, on their phone, in both themes, in Safari. Report numbers and what you saw, not impressions.

## Content accuracy

| Check | How | If it fails |
|---|---|---|
| The claim is true | A source you read: README, docs, live page, data | Cut it |
| It's theirs | For code: `fork` flag and commit authors. For work: the user confirms | Remove it or credit correctly |
| Status is right | Live URLs return 200; staging is labelled staging | Use the true status ("Built, not yet launched") |
| Images are real and safe | Look at each at full size: no emails, names, avatars, customer data, client admin domains | Crop, blur (`scripts/blur.cjs`) or drop |
| Sensitive names | The user approved showing them | Anonymise: text, links, file names, ids and logos inside images |

## Setup for the scripts

```bash
mkdir -p ~/.unslop-test && cd ~/.unslop-test && npm i playwright @axe-core/playwright && npx playwright install chromium webkit firefox
export NODE_PATH=~/.unslop-test/node_modules
python3 -m http.server 4410 -d path/to/site   # WebKit and Firefox can't open file:// paths with spaces
```

## The matrix

`node scripts/matrix.cjs URL [themeButtonSelector=#theme] [columnSelector=main .inner]`

Widths 360, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560, in light and dark, with the OS emulated as dark:
- horizontal overflow is 0,
- the main column's left and right margins are equal (nothing bleeds off one side on wide screens),
- the page opens in its default theme and the toggle reports `aria-pressed`,
- axe-core WCAG 2.1 AA: 0 violations at 390, 1280 and 1920,
- the theme survives a reload.

It saves `mx-WIDTH-THEME.png`. Look at 360, 768, 1920 and 2560 yourself.

## Interactions

Write a short Playwright test for the page's own widgets: every control works by mouse and keyboard, focus is visible, dialogs return focus to their opener, nothing logs errors.

## Motion

- With motion on, each animation runs and ends in its final visible state.
- With `reducedMotion: 'reduce'`, `document.getAnimations()` has nothing running and everything is visible immediately.
- Cumulative layout shift stays under 0.1.
- Scrolling holds about 60 fps.
- Infinite animations pause when off screen.

## Cross-browser

Load it in WebKit and Firefox over HTTP: no page errors, no overflow, the main interactions work. Features without support (scroll timelines, view transitions) must fall back to a still, fully visible page.

## Side-by-side review

Put the build's first screen and one inner section beside the top three references on one sheet (`scripts/contact-sheet.cjs`). If the build looks busier, smaller, more decorated or less specific than the references, go back to Phase 6.

## Lessons from real feedback

- "Looks like vibe-coded slop": restart from research, don't tweak colours.
- "Why isn't there a light/dark switch?": add one; default to light unless told otherwise.
- "Empty space on one side in Chrome": test at 1920 and 2560, keep everything in one centred column.
- "Why aren't there images for these?": show only things with real screenshots; drop the rest.
- "Was the phone tested?": always include phone widths and say so with numbers.
