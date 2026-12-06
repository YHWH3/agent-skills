# Motion essentials

Short form of the motion rules this process relies on. If `emil-design-eng`, `animate` or `review-animations` are installed, they go deeper; use them.

## Decide before animating

1. **Should it animate at all?** Things people do many times a day (typing, keyboard shortcuts, list navigation) should feel instant. Motion that only decorates is a cost.
2. **What is it for?** Showing where something came from or went, confirming an action, explaining a change of state, or one deliberate moment of delight. If none apply, don't animate.
3. **Where does it start?** Popovers and menus grow from their trigger. Modals stay centred.

## How it should move

- **Entering and responding:** ease-out (fast start, gentle stop). A strong custom curve such as `cubic-bezier(0.23, 1, 0.32, 1)` feels more deliberate than the browser default.
- **Moving on screen:** ease-in-out. Avoid ease-in for anything the user triggered; it feels sluggish.
- **Duration:** small UI changes 150 to 250 ms; larger panels 250 to 400 ms; a single page-load sequence can run up to about a second in total.
- **Never from nothing:** start from `scale(0.95)` with opacity 0, not `scale(0)`.
- **Press feedback:** buttons scale slightly on `:active` (around 0.97).
- **Interruptible:** use CSS transitions (not keyframes) for things that can reverse mid-way, such as hover, open and close.
- **Enter states:** `@starting-style` for elements that appear, with `overlay` and `display` `allow-discrete` for dialogs.
- **Properties:** animate `transform`, `opacity`, `filter` and `clip-path` only. Never `transition: all`.
- **Blur** a few pixels during a transition to hide imperfect in-between frames.
- **Springs** for drag, swipe and anything gesture-driven, so motion keeps the user's momentum and can be interrupted.

## A tasteful set for a marketing or portfolio page

- One load sequence for the hero (copy rises in, visuals settle in sequence).
- Subtle pointer-driven depth on hero visuals, on fine pointers only.
- One signature interaction tied to the content (for example a pulse travelling along a system diagram's live connections).
- Theme change revealed from the switch with the View Transitions API.
- Dialogs fade and lift on open and close.
- Screenshots ease in with a scroll-linked `clip-path` reveal where `animation-timeline: view()` is supported.

## Always

- Put all of it inside `@media (prefers-reduced-motion: no-preference)`, with a global reduced-motion rule as a backstop.
- Pause infinite animations when they're off screen.
- Check layout shift stays under 0.1 and scrolling holds about 60 fps.
- Don't add fade-ups to every section, hover lift on every card, typing effects, marquees or cursor followers.
