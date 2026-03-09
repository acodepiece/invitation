


Here is the updated production-level Markdown reference. The core architecture, layout structure, and animation system remain completely unchanged to preserve the site's functionality. 

The theme has been enhanced with an elegant **South Indian Heritage** aesthetic—incorporating deep kemp (ruby) tones, temple gold, and warm jasmine silk. The content has been entirely updated to reflect a premium destination South Indian wedding.

--- START OF FILE text/markdown ---

# Wedding Invitation — UI Theme & Content Reference

## Project Overview

A luxury digital wedding invitation built with **Vite + React + TypeScript + Tailwind CSS**.
Inspired by royal South Indian heritage and premium digital invitation platforms, the design language is dark, editorial, and accented with temple gold.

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

Defined in `tailwind.config.js` under `theme.extend.colors`. The palette has been shifted from Italian champagne to traditional South Indian silks and temple jewelry tones:

| Token | Hex | Usage |
|-------|-----|-------|
| `gold` | `#D7B538` | Temple gold: Borders, text accents, dividers, shimmer |
| `gold-light` | `#F2D879` | Hover highlights |
| `gold-dark` | `#B89320` | Deep antique gold accents |
| `sandalwood` | `#F4E8D6` | Soft warm highlight (replaces champagne) |
| `charcoal` | `#2E211A` | Primary text on light backgrounds |
| `charcoal-light` | `#5A453A` | Secondary text, labels |
| `cream` | `#FFFDF5` | Card backgrounds (VenueCards) - *Warm silk* |
| `ivory` | `#FCF8F2` | Global body background - *Jasmine white* |
| `hero-dark` | `#1A0B0C` | Dark section backgrounds (Hero, Footer, DressCode) - *Deep kemp/ruby-black* |

### Background Strategy
- **Light sections** (Gallery, LoveStory, RSVPForm): `#FCF8F2` ivory (Jasmine)
- **Dark sections** (Hero, Footer, DressCode): `#1A0B0C` near-black ruby with a radial gold glow overlay
- **Textured sections** (CountdownTimer, Timeline, TravelStay): Subtle South Indian silk/motif texture JPGs from `src/assets/`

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
| `.text-shadow-gold` | Soft gold glow text shadow (`0 0 40px rgba(215,181,56,0.3)`) |
| `.noise-overlay::after` | SVG fractal noise pseudo-element for film grain on dark sections |

---

## Wedding Details (Content)

| Field | Value |
|-------|-------|
| Couple | Anjali & Siddharth |
| Wedding date | Sunday, October 25th, 2026 |
| Time | 4:00 PM |
| Location | Mahabalipuram, Tamil Nadu |

### Venues
| Event | Venue | Location | Time |
|-------|-------|----------|------|
| Muhurtham | The Beachfront Mandapam | Taj Fisherman's Cove | 4:00 PM |
| Reception | The Grand Ballroom | Taj Fisherman's Cove | 7:30 PM |

### Day-of Timeline
| Time | Event |
|------|-------|
| 3:00 PM | Mangala Vadhyam & Arrival |
| 4:00 PM | Sunset Muhurtham |
| 5:30 PM | Kalyana Virundhu (Traditional Feast) |
| 7:30 PM | Sangeet & Evening Reception |

### Love Story Milestones
| Year | Event | Place |
|------|-------|-------|
| 2019 | First Meeting | Chennai |
| 2021 | First Trip Together | Kerala Backwaters |
| 2024 | The Proposal | Coorg Coffee Estates |

### Hotel Recommendations
| Hotel | Location |
|-------|----------|
| Taj Fisherman's Cove Resort & Spa | Covelong Beach |
| InterContinental Chennai Resort | Mahabalipuram |
| Sheraton Grand Chennai Resort | East Coast Road |

### Nearest Airports
| Code | Airport | Drive Time |
|------|---------|------------|
| MAA | Chennai International Airport | ~1h |

### Dress Code
- **Style**: Traditional Elegance / Formal Ethnic
- **Ladies**: Kanjeevaram Silk Sarees, Lehengas, or Elegant Salwars
- **Gentlemen**: Veshti/Panche with Silk Shirts, Sherwanis, or Bandhgalas
- **Suggested palette**: Deep Ruby, Marigold, Emerald, Temple Gold
- **Avoid**: Pure black or pure white (as per tradition)

### Background Music
- **Track**: Classical Carnatic Flute & Veena Instrumental (e.g., *Kalyana Malai* or traditional Nadaswaram loop)
- **File**: `src/assets/audio/` (looping ambient playback)

---

## Page Sections & Components

Sections render in this order inside `App.tsx` *(Layout structure unchanged)*:

| Order | Component | Section ID | Background |
|-------|-----------|------------|------------|
| 1 | `AudioPlayer` | _(fixed, no id)_ | Floating bottom-right |
| 2 | `Hero` | `#` (top) | Dark `#1A0B0C` + radial gold glow |
| 3 | `CountdownTimer` | `#countdown` | Texture (`texture2.jpg` - Subtle block print) |
| — | `Divider` | — | Thin gold horizontal rule |
| 4 | `VenueCards` | `#venues` | Cream `#FFFDF5` |
| — | `Divider` | — | |
| 5 | `Timeline` | `#timeline` | Texture (`texture.jpg` - Silk weave) |
| — | `Divider` | — | |
| 6 | `LoveStory` | `#story` | Ivory `#FCF8F2` |
| — | `Divider` | — | |
| 7 | `TravelStay` | `#travel` | Texture (`texture3.jpg` - Gold thread texture) |
| — | `Divider` | — | |
| 8 | `Gallery` | `#gallery` | Ivory `#FCF8F2` |
| — | `Divider dark` | — | Dark variant |
| 9 | `Footer` | — | Dark `#1A0B0C` |

> **Currently disabled** (commented out in `App.tsx`): `DressCode`, `RSVPForm`

---

## Animation System

All animations use **Framer Motion**. *(Unchanged)*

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
Fixed right-side vertical dot nav (desktop only). Each dot reveals a label on hover. Dots are `rgba(215,181,56,0.35)` circles, `1.5×1.5` rem, scale 1.5× on hover.

### Divider Component
Thin horizontal rule between every section. Accepts a `dark` prop which renders a `bg-gold opacity-10` line on a dark background vs. `opacity-20` on light.

---

## Asset Files

### Images (`src/assets/img/`)
12 premium pre-wedding and aesthetic photographs for the Gallery:

| File | Label |
|------|-------|
| `_ (8).jpeg` | The Proposal (Coorg) |
| `_ (9).jpeg` | Temple Architecture |
| `_ (10).jpeg` | Golden Hour at Shore |
| `_ (11).jpeg` | Jasmine Adornments |
| `_ (12).jpeg` | Kanjeevaram Silks |
| `_ (13).jpeg` | Kerala Backwaters |
| `_ (14).jpeg` | Filter Coffee Mornings |
| `_ (15).jpeg` | Chennai Heritage |
| `_ (16).jpeg` | First Light |
| `Best Places...jpeg` | The Resort Lawn |
| `minimal-timeless.jpeg` | Under the Stars |
| `Pre-Wedding.jpeg` | Pre-Wedding Portraits |

### Textures (`src/assets/`)
*Images should be replaced with traditional texture equivalents to match the new theme:*
| File | Intended Style | Used In |
|------|----------------|---------|
| `texture.jpg` | Woven Silk/Zari texture | Timeline section background |
| `texture2.jpg` | Faint Traditional Motif / Mandala | CountdownTimer section background |
| `texture3.jpg` | Golden Thread / Sandalwood grains | TravelStay section background |

---

## Disabled / Future Sections

| Component | Status | Notes |
|-----------|--------|-------|
| `DressCode` | Commented out | Fully built; re-enable in `App.tsx` |
| `RSVPForm` | Commented out | Built with React Hook Form; needs backend integration |

--- END OF FILE text/markdown ---