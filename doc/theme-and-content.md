# Wedding Invitation — UI Theme & Content Reference

## Project Overview

A luxury digital wedding invitation built with **Vite + React + TypeScript + Tailwind CSS**.
Inspired by premium digital invitation platforms, the design language is dark, editorial, and gold-accented.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Build | Vite |
| Framework | React + TypeScript |
| Styling | Tailwind CSS (utility-first) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Google Fonts (Playfair Display, Lato, Great Vibes) |

---

## Color Palette

Defined in `tailwind.config.js` under `theme.extend.colors`:

| Token | Hex | Usage |
|-------|-----|-------|
| `gold` | `#D4AF37` | Borders, text accents, dividers, shimmer |
| `gold-light` | `#E8C96A` | Hover highlights |
| `gold-dark` | `#A88B20` | Deep gold accents |
| `champagne` | `#F7E7CE` | Soft warm highlight |
| `charcoal` | `#2A2A2A` | Primary text on light backgrounds |
| `charcoal-light` | `#4A4A4A` | Secondary text, labels |
| `cream` | `#FFFDD0` | Card backgrounds (VenueCards) |
| `ivory` | `#FDFAF0` | Global body background |
| `hero-dark` | `#0D0B08` | Dark section backgrounds (Hero, Footer, DressCode) |

### Background Strategy
- **Light sections** (Gallery, LoveStory, RSVPForm): `#FDFAF0` ivory
- **Dark sections** (Hero, Footer, DressCode): `#0D0B08` near-black with a radial gold glow overlay
- **Textured sections** (CountdownTimer, Timeline, TravelStay): texture JPGs from `src/assets/`

---

## Typography

Defined in `tailwind.config.js` under `theme.extend.fontFamily`:

| Token | Font | Usage |
|-------|------|-------|
| `font-serif` | Playfair Display, Georgia | All headings (h1–h6), section titles, quote text |
| `font-sans` | Lato | Body text, labels, navigation, buttons |
| `font-script` | Great Vibes | Decorative script (couple names in script style) |

### Letter Spacing Extensions
| Token | Value | Usage |
|-------|-------|-------|
| `tracking-ultra` | `0.25em` | Button labels, small caps |
| `tracking-extreme` | `0.45em` | `.section-label` eyebrow text |

---

## Reusable CSS Classes (`src/index.css`)

| Class | Description |
|-------|-------------|
| `.section-label` | `text-xs tracking-extreme uppercase text-gold font-sans font-light` — eyebrow label above section headings |
| `.gold-line` | 64px centered horizontal gold rule (`opacity-60`) |
| `.gold-divider` | Full-width horizontal rule with gold lines flanking content |
| `.luxury-btn` | Gold-bordered button; fills gold on hover, text turns `hero-dark` |
| `.text-shadow-gold` | Soft gold glow text shadow (`0 0 40px rgba(212,175,55,0.3)`) |
| `.noise-overlay::after` | SVG fractal noise pseudo-element for film grain on dark sections |

---

## Wedding Details (Content)

| Field | Value |
|-------|-------|
| Couple | Jenny & James |
| Wedding date | Saturday, October 24th, 2026 |
| Time | 4:00 PM |
| Location | Lake Como, Italy |

### Venues
| Event | Venue | Location | Time |
|-------|-------|----------|------|
| Ceremony | Villa del Balbianello | Lake Como, Italy | 4:00 PM |
| Reception | Villa Serbelloni | Bellagio, Lake Como | 7:00 PM |

### Day-of Timeline
| Time | Event |
|------|-------|
| 3:00 PM | Guest Arrival |
| 4:00 PM | Ceremony |
| 5:30 PM | Cocktail Hour |
| 7:00 PM | Dinner & Reception |

### Love Story Milestones
| Year | Event | Place |
|------|-------|-------|
| 2019 | First Meeting | Florence |
| 2021 | Trip Together | Cinque Terre |
| 2024 | Proposal | Lake Como |

### Hotel Recommendations
| Hotel | Location |
|-------|----------|
| Grand Hotel Villa Serbelloni | Bellagio |
| Hotel du Lac | Varenna |
| Villa d'Este | Cernobbio |

### Nearest Airports
| Code | Airport | Drive Time |
|------|---------|------------|
| MXP | Milan Malpensa | ~1h |
| LIN | Milan Linate | ~1.5h |

### Dress Code
- **Style**: Black Tie Optional
- **Ladies**: Formal gown or elegant cocktail dress
- **Gentlemen**: Tuxedo or dark suit
- **Suggested palette**: Champagne, Ivory, Sage, Dusty Blue, Navy
- **Avoid**: White or cream (reserved for the bride)

### Background Music
- **Track**: Canon in D — Johann Pachelbel
- **File**: `src/assets/audio/` (looping ambient playback)

---

## Page Sections & Components

Sections render in this order inside `App.tsx`:

| Order | Component | Section ID | Background |
|-------|-----------|------------|------------|
| 1 | `AudioPlayer` | _(fixed, no id)_ | Floating bottom-right |
| 2 | `Hero` | `#` (top) | Dark `#0D0B08` + radial gold glow |
| 3 | `CountdownTimer` | `#countdown` | Texture (`texture2.jpg`) |
| — | `Divider` | — | Thin gold horizontal rule |
| 4 | `VenueCards` | `#venues` | Cream `#FFFDD0` |
| — | `Divider` | — | |
| 5 | `Timeline` | `#timeline` | Texture (`texture.jpg`) |
| — | `Divider` | — | |
| 6 | `LoveStory` | `#story` | Ivory `#FDFAF0` |
| — | `Divider` | — | |
| 7 | `TravelStay` | `#travel` | Texture (`texture3.jpg`) |
| — | `Divider` | — | |
| 8 | `Gallery` | `#gallery` | Ivory `#FDFAF0` |
| — | `Divider dark` | — | Dark variant |
| 9 | `Footer` | — | Dark `#0D0B08` |

> **Currently disabled** (commented out in `App.tsx`): `DressCode`, `RSVPForm`

---

## Animation System

All animations use **Framer Motion**.

### Scroll Reveal (used site-wide)
```tsx
const ref = useRef(null);
const inView = useInView(ref, { once: true, margin: '-80px' });

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 30 }}
  animate={inView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.9, ease: 'easeOut' }}
/>
```

### Staggered Children
List items receive `delay: index * 0.1` to cascade in sequence.

### Gallery Cycling (AnimatePresence)
The Gallery uses `AnimatePresence mode="popLayout"` to transition between 8 visible images out of 12 total. A `setInterval` at 3500 ms increments `startIndex`, causing the first slot to receive a new image while the last slot exits.

```
Enter: opacity 0 → 1, scale 0.92 → 1  (duration 0.7s)
Exit:  opacity → 0, scale → 0.95       (duration 0.7s)
```

### Hover Interactions
- Cards: `whileHover={{ scale: 1.02 }}`
- Gold shimmer overlay fades in (`opacity-0 → opacity-100`, 700ms)
- Label text fades in from bottom on hover (500ms)
- AudioPlayer button: `whileHover={{ scale: 1.1 }}` + pulsing ring when playing

### Hero Entrance
Sequential staggered reveal: eyebrow label → couple names → decorative line → date/location → CTA button, each with `initial={{ opacity: 0, y: 20–40 }}` and increasing `delay`.

---

## Recurring UI Patterns

### Corner Accent
Small gold L-shaped corner decoration used on cards throughout the site:
```tsx
<div className="absolute top-3 left-3 w-5 h-5 opacity-30">
  <div className="absolute top-0 left-0 w-full h-px bg-gold" />
  <div className="absolute top-0 left-0 h-full w-px bg-gold" />
</div>
```

### Section Header Structure
Every section follows the same three-part header:
```
[eyebrow label]    — .section-label (gold, uppercase, extreme tracking)
[main heading]     — font-serif, light weight, 3xl–5xl
[gold rule]        — 48px centered gold line (opacity-40)
```

### Navigation
Fixed right-side vertical dot nav (desktop only). Each dot reveals a label on hover. Dots are `rgba(212,175,55,0.35)` circles, `1.5×1.5` rem, scale 1.5× on hover.

### Divider Component
Thin horizontal rule between every section. Accepts a `dark` prop which renders a `bg-gold opacity-10` line on a dark background vs. `opacity-20` on light.

---

## Asset Files

### Images (`src/assets/img/`)
12 real pre-wedding photographs used in the Gallery:

| File | Label |
|------|-------|
| `_ (8).jpeg` | The Proposal |
| `_ (9).jpeg` | Como at Dusk |
| `_ (10).jpeg` | Golden Hour |
| `_ (11).jpeg` | Lake Como |
| `_ (12).jpeg` | Villa Gardens |
| `_ (13).jpeg` | Lakeside Moments |
| `_ (14).jpeg` | Cinque Terre |
| `_ (15).jpeg` | Florence |
| `_ (16).jpeg` | First Light |
| `Best Places for a Wedding Photoshoot in Vancouver.jpeg` | Bellagio |
| `minimal-timeless.jpeg` | Under the Stars |
| `Pre-Wedding.jpeg` | Pre-Wedding |

### Textures (`src/assets/`)
| File | Used In |
|------|---------|
| `texture.jpg` | Timeline section background |
| `texture2.jpg` | CountdownTimer section background |
| `texture3.jpg` | TravelStay section background |

---

## Disabled / Future Sections

| Component | Status | Notes |
|-----------|--------|-------|
| `DressCode` | Commented out | Fully built; re-enable in `App.tsx` |
| `RSVPForm` | Commented out | Built with React Hook Form; needs backend integration |
