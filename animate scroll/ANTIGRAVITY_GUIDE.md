# Antigravity Integration Guide — Scroll-Triggered Studio Section

## What changed
`AnimatedTerminal.jsx` no longer plays on mount. It now watches the
viewport with `IntersectionObserver` and only starts typing once the
card scrolls into view. The whole card also fades + slides up as it
enters, instead of just appearing.

No new npm packages are required — this uses the browser's native
`IntersectionObserver`, not framer-motion, so there's nothing to
install.

## Files
- `AnimatedTerminal.jsx` — the terminal component itself (drop-in replacement for the existing one).
- `StudioSection.jsx` — a REFERENCE section showing text + terminal both animating on scroll, staggered. Don't replace your real section file with this — copy the reveal pattern into it.

## Steps for Antigravity

1. **Replace the existing `AnimatedTerminal.jsx`** in the project with this version (same filename, same export, so no import paths need to change).

2. **In the real studio section component** (wherever the "01 — STUDIO" text + terminal currently live), apply the same reveal pattern used in `StudioSection.jsx` to the left-side text block:
   - Wrap the text block in a `ref` from a small `useInView` hook (copy the hook from `StudioSection.jsx`, or extract it into `hooks/useInView.js` if there are other sections that will reuse it).
   - Add the transition classes:
     `transition-all duration-700 ease-out` plus a toggle between
     `opacity-0 translate-y-6` (hidden) and `opacity-100 translate-y-0` (visible).

3. **Don't wrap `AnimatedTerminal` in another observer** — it already has its own internal `IntersectionObserver`, so just render `<AnimatedTerminal />` directly on the right side, no extra wrapper needed.

4. **Stagger, if desired.** Right now text and terminal will animate in at roughly the same time since they enter the viewport together. If a slight delay between the two is wanted (text first, then terminal), add a `delay-150` or `delay-200` Tailwind class to the terminal's wrapping `div` in the section.

5. **Replay behavior — decide once.**
   - Default (`replay={false}`): the terminal types once, the first time it's seen, and stays "done" if the user scrolls away and back. This is the safer choice for a portfolio — feels intentional rather than gimmicky on every scroll-past.
   - If you want it to replay every time the section re-enters view (e.g. user scrolls up past it, then down again), pass `<AnimatedTerminal replay={true} />` instead.
   - Recommendation: keep `replay={false}` for this section. Set `replay={true}` only if you add more of these terminal-style cards further down the page and want each one to feel fresh on every pass.

6. **Test on mobile scroll.** `threshold={0.35}` means 35% of the card must be visible before it triggers — on small screens where the card is taller than the viewport, this may need to drop to `0.15`–`0.2` so it doesn't get stuck never triggering. Antigravity should test at 375px width and adjust the `threshold` prop if the animation doesn't fire.

7. **Reduced motion is already handled.** The component checks `prefers-reduced-motion` and skips straight to the fully-typed, "done" state for users who have that OS setting on — no extra work needed here.

8. **Sanity check before merging:**
   - Scroll down slowly — text and terminal should fade/slide in together (or staggered, if you added the delay).
   - Scroll past and back up, then back down again — with `replay={false}` it should NOT retype; with `replay={true}` it should.
   - Resize to mobile width — animation should still trigger once the card is meaningfully on screen, not require it to be 100% visible.
