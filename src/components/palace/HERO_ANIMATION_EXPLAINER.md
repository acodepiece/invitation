# Hero Top Section — Transitions, Animations & Positioning

This document explains the exact mechanics of how the hero section's
visual layering, scroll-in animations, and responsive layout work in the
original Framer HTML and how they carry over to the Vite/React build.

---

## 1. The Three-Render (SSR) Breakpoint Pattern

The entire Section 1 is rendered **three times** in the HTML — one copy
per viewport size. The appropriate copy is shown via CSS `display:none`:

```
Breakpoint class          Hides when…
─────────────────────────────────────────────────────
.hidden-111y3eh           max-width ≤ 809px  (hides the desktop copy on mobile)
.hidden-4tov0q            810px – 1199px     (hides the tablet copy on desktop)
.hidden-faqwma            min-width ≥ 1200px (hides the mobile copy on desktop)
```

Each SSR copy renders elements at their **initial / start** position
(off-screen, rotated). Framer JS then animates them to the final resting
position after the page loads. If JS is disabled you see the frozen start
state.

---

## 2. Layer Stack — What Sits on Top of What

The hero is built entirely with **absolute and flex positioning** inside
one tall flex column. Reading from back to front:

```
z-index   class                  name               role
────────────────────────────────────────────────────────────────────────
  0       .framer-111cpxi        Sky                full-width sky photo, abs pos
  1       .framer-107xkoc        Names + Lanterns 2 second row of lanterns + names
  2       .framer-wva5fq         Tomb               palace / arch illustration
  2       .framer-1p316bm        Lanterns 1         first lantern row
  2       .framer-1c97cg7        Invite             OM blessing + text overlay
  (flow)  .framer-1dw7z3p        Content            flex parent holding everything
```

### Sky layer

```css
.framer-OAC31 .framer-111cpxi {
  pointer-events: none;
  z-index: 0;
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1108px;   /* fixed height — does not scroll with content */
  overflow: visible;
}
```

It is `position: absolute` inside the `Content` div so it fills the top
of the section at a fixed pixel height while the content below it still
affects document flow.

### Tomb (palace arch)

```css
.framer-OAC31 .framer-wva5fq {
  pointer-events: none;
  will-change: transform;          /* GPU composited for animation */
  z-index: 2;
  position: absolute;
  inset: 364px -201px -2px;        /* top:364px, left/right: -201px, bottom:-2px */
  overflow: visible;
}
```

Key facts:
- `inset: 364px -201px -2px` means the Tomb starts **364 px down** from
  the top of its containing block and bleeds **201 px off both sides**
  of the page — this is how the palace arch appears to overflow the edges.
- `will-change: transform` tells the browser to promote the element to
  its own GPU layer before the animation begins.
- It also has `hidden-faqwma hidden-4tov0q` classes so it is **only
  visible on mobile** in this SSR variant (the desktop SSR uses a
  different variant's Tomb).

---

## 3. The Invite Content Padding Trick

The `Invite` container (`.framer-1c97cg7`) is **in normal document
flow** (not `position:absolute`). Its large `padding-top` is what pushes
the blessing text, names, and RSVP button down until they sit visually
*inside* the palace arch:

```css
/* Desktop (≥1200px) — first CSS block */
.framer-OAC31 .framer-1c97cg7 {
  height: min-content;
  overflow: clip;
  flex-flow: column;
  place-content: center;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 671px 0 100px;   /* ← 671px push-down */
  position: relative;
  z-index: 2;
}

/* Tablet override (810–1199px) */
.framer-OAC31 .framer-1c97cg7 { padding: 1190px 0 150px; }

/* Mobile override (<810px) */
.framer-OAC31 .framer-1c97cg7 {
  pointer-events: none;
  z-index: 2;
  order: 8;                 /* ← changed stack order on mobile */
  justify-content: flex-start;
  padding: 514px 0 0;
}
```

Because the Tomb and Sky are `position:absolute`, the `Content` flex
column's height is determined by its in-flow children only — primarily
this Invite padding. That huge padding is exactly what makes the hero
section tall enough to show the full arch illustration.

---

## 4. Lantern Rows — Mix-Blend-Mode

There are six lantern groups (Lanterns 1–6 / Names + Lanterns 2):

```css
.framer-OAC31 .framer-1p316bm,   /* Lanterns 1 */
.framer-OAC31 .framer-107xkoc,   /* Names + Lanterns 2 */
... {
  mix-blend-mode: hard-light;    /* ← lanterns blend with the sky photo */
  flex-flow: row;
  place-content: center;
  align-items: center;
  gap: 10px;
  width: 100%;
  display: flex;
  position: relative;
}
```

`mix-blend-mode: hard-light` makes the semi-transparent lantern PNGs
interact with the background photograph, creating the glowing light
effect without needing a separate glow layer.

The lantern container sizes vary by breakpoint:
- Desktop: `height: 124px`, padding-left 150px
- Tablet: padding-left 50px
- Mobile: `height: 172px`, padding-left 10px

---

## 5. Scroll-In Animations (`data-framer-appear-id`)

### What the HTML contains (the frozen SSR state)

Every animated element is rendered at its **start position** in the HTML.
The `data-framer-appear-id` attribute is the hook Framer JS uses to
animate it into the final position.

```
Element          appear-id   SSR initial state (inline style)
────────────────────────────────────────────────────────────────
Tomb             wva5fq      opacity:1; transform:translateY(400px)
Lantern L1-top   1ak0zde     opacity:1; transform:translateY(300px) rotate(20deg)
Lantern L1-bot   1hbfj74     opacity:1; transform:translateY(500px) rotate(-20deg)
Lantern R1-top   xuqq1b      opacity:1; transform:translateY(300px) rotate(30deg)
Lantern R1-bot   1yyi2x3     opacity:1; transform:translateY(300px) rotate(-20deg)
```

### How Framer JS animates them

Framer's runtime (loaded from the `<script async src="../js/js.js">` tag)
does the following at page load:

1. **Finds** all `[data-framer-appear-id]` elements.
2. **Registers** an `IntersectionObserver` for each one.
3. When an element enters the viewport, it **animates** from the inline
   `style` transform (the SSR start state) to `transform: none` using a
   **spring transition**:

```js
// Spring config found in script_main.B8K6oWzj.mjs
{ bounce: 0.2, delay: 0, duration: 0.4, type: 'spring' }
```

4. `will-change: transform` is pre-set on every animated element so the
   browser has already promoted it to a GPU layer before the animation
   fires — no jank on first frame.

### Final rest positions

After the spring animation completes:
- `transform: none` (translateY back to 0, rotate back to 0)
- `opacity: 1` (already 1 in the SSR state — no opacity fade-in, only
  positional movement)

---

## 6. Responsive Size Scaling

The Ganesha illustration and per-breakpoint lantern sizes show how
Framer handles responsive sizing:

```css
/* Desktop */
.framer-OAC31 .framer-he9sl {        /* Ganesha */
  aspect-ratio: 1;
  width: 166px;
  height: 166px;
  position: relative;
}

/* Tablet override */
.framer-OAC31 .framer-he9sl {
  height: 134px;
  width: 134px;
}
```

Lanterns use the CSS custom property fallback pattern:

```css
.framer-OAC31 .framer-1ak0zde {
  aspect-ratio: 0.615054;
  height: var(--framer-aspect-ratio-supported, 81px);  /* 81px fallback */
  width: 50px;
}
/* Tablet override: */
.framer-OAC31 .framer-1ak0zde {
  height: var(--framer-aspect-ratio-supported, 138px); /* 138px tablet */
  width: 85px;
}
```

The `--framer-aspect-ratio-supported` custom property is set by Framer's
runtime when the browser supports the `aspect-ratio` CSS property. If
the browser doesn't support it, the `var()` fallback pixel value is used
instead.

---

## 7. GPU Compositing Hints

```css
/* Applied to every animated element */
will-change: var(--framer-will-change-effect-override, transform);
```

`--framer-will-change-effect-override` is a CSS variable defined in the
Framer runtime. On Safari it may be overridden to `filter` (since Safari
historically had issues compositing `transform` and `filter` together):

```css
/* Safari-specific override (inside a @supports block in framer.css) */
@supports (background:-webkit-named-image(i)) and (not (position-area:top right)) {
  body { --framer-will-change-filter-override: filter; }
}
```

---

## 8. Current State in the Vite/React Build

| Feature | Status | Notes |
|---|---|---|
| Layer stack (Sky, Tomb, Lanterns) | ✅ Working | All CSS class names preserved |
| Breakpoint SSR variants | ✅ Working | All 3 copies in `Section1.tsx` |
| Mix-blend-mode on lanterns | ✅ Working | CSS rule preserved in `framer.css` |
| Invite padding offsets | ✅ Working | Inline styles removed, CSS handles it |
| Spring entry animations | ⚠️ Frozen | `data-framer-appear-id` attrs are present but Framer JS not loaded — elements stay at start position |
| `will-change` GPU hints | ✅ Present | In `framer.css` |

### Fixing the frozen animations

To re-enable the slide-in spring animations without Framer's runtime,
implement `useFramerAnimations` in `src/hooks/useFramerAnimations.ts`:

```ts
import { useEffect } from 'react'

export function useFramerAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-framer-appear-id]')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        el.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease'
        el.style.transform = 'none'
        observer.unobserve(el)
      })
    }, { threshold: 0.1 })

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
```

Call it at the top of `App.tsx`:

```tsx
import { useFramerAnimations } from './hooks/useFramerAnimations'

export default function App() {
  useFramerAnimations()
  // ...
}
```

This replicates the Framer spring (using a CSS `cubic-bezier` that
approximates `bounce: 0.2`) and fires when each element scrolls into
view, exactly as Framer's runtime would.
