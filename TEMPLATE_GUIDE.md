# How to Build a New Invitation Template

This guide explains the full data flow and exactly what you need to do to add a new invitation template to this project.

---

## How the Dynamic System Works

There are **two types** of templates in this project, with different data flows:

---

### Type A — Integrated Template (React context)

Used by the **Elegant** and **3D Modern** templates.

```
FormPage (user fills config)
    ↓
WeddingContext (React context, lives in src/context/WeddingContext.tsx)
    ↓
Template component reads via useWedding() hook
```

The config is stored in React state (and persisted to `localStorage['wedding-config']` via the context). Your template can `import { useWedding } from '../context/WeddingContext'` and read everything from `config`.

**When to use:** Your template lives inside `src/components/` and is rendered by the main React app (e.g. at a route like `/my-template`).

---

### Type B — Standalone Sub-App (localStorage bridge)

Used by the **3DH Framer** template (`src/components/3dh/`).

```
FormPage → localStorage.setItem('wedding-3dh-config', JSON.stringify(config))
    ↓  (new tab opens)
3dh/src/data/wedding.ts → localStorage.getItem('wedding-3dh-config')
    ↓
weddingData object (merged defaults + config)
    ↓
All components import weddingData
```

**When to use:** Your template is a separate Vite app (e.g. built with Framer, a different CSS framework, etc.) that gets compiled to `public/<name>/index.html`.

---

## The WeddingConfig — All Available Fields

Defined in `src/weddingConfig.ts`. Every template has access to all of these:

```ts
{
  // Couple
  groom: string,                  // "Siddharth"
  bride: string,                  // "Anjali"
  groomParents: string,           // "Mrs. Reena & Mr. Rajiv Kapoor"
  brideParents: string,           // "Mrs. Shalini & Mr. Aakash Mittal"
  groomFamilyBlessing: string,    // "Smt. Lata Devi & Sm. Kamal Kapoor"

  // Event
  date: string,                   // "2026-10-25" (ISO date)
  ceremonyTime: string,           // "16:00:00" (24h)
  city: string,
  state: string,

  // Venues (array)
  venues: [{ label, name, location, note }],

  // Programme / Timeline (array)
  timeline: [{ time, title, subtitle }],

  // Hotels (array)
  hotels: [{ name, location, tag, note }],

  // Airport
  airport: { code, name, distanceNote, shuttleNote },

  // Love Story (array)
  loveStory: [{ year, title, description }],

  // Dress Code
  dresscode: {
    ladies: string[],
    gents: string[],
    colors: string[],
    paletteNote: string,
  },

  // Footer
  footer: {
    tagline: string,   // also used as "meet story" text in 3dh
    slug: string,      // URL slug e.g. "siddharth-anjali"
  },
}
```

---

## Option A: Adding an Integrated Template (React route)

### Step 1 — Create your component

Create `src/components/mytemplate/index.tsx`:

```tsx
import { useWedding } from '../../context/WeddingContext'

export default function MyTemplate() {
  const { config } = useWedding()

  return (
    <div>
      <h1>{config.groom} & {config.bride}</h1>
      <p>{config.date} · {config.city}, {config.state}</p>
      <p>{config.groomParents}</p>
      <p>{config.brideParents}</p>
      <p>{config.groomFamilyBlessing}</p>

      {config.venues.map((v, i) => (
        <div key={i}>
          <h2>{v.label} — {v.name}</h2>
          <p>{v.location}</p>
        </div>
      ))}

      {config.timeline.map((e, i) => (
        <div key={i}>{e.time} · {e.title}</div>
      ))}

      <p>{config.footer.tagline}</p>
    </div>
  )
}
```

### Step 2 — Add a route in `src/App.tsx`

```tsx
import MyTemplate from './components/mytemplate'

// Inside your router:
<Route path="/my-template" element={<MyTemplate />} />
```

### Step 3 — Add it to the TemplateStep in `src/pages/FormPage.tsx`

Find the `templates` array in `TemplateStep` (~line 650) and add:

```ts
{
  id: 'mytemplate',
  name: 'My Template',
  tagline: 'Short style description',
  description: 'Longer description shown on the card.',
  badge: 'New',
  accent: '#your-color',
  bg: 'linear-gradient(135deg, #111 0%, #222 100%)',
  preview: ['Feature 1', 'Feature 2', 'Feature 3'],
  onClick: () => navigate('/my-template'),
},
```

Done. The template automatically gets live data from the form.

---

## Option B: Adding a Standalone Sub-App Template

Use this when your template is built with a separate tool (Framer export, different bundler, etc.).

### Step 1 — Set up the sub-app

```
src/components/mytemplate/      ← source code lives here
  src/
    data/
      wedding.ts                ← reads localStorage
    components/
      ...
  package.json
  vite.config.ts
  index.html
```

### Step 2 — Create `src/data/wedding.ts`

This is the bridge. Copy this pattern exactly:

```ts
import type { WeddingData } from './types'  // define your own interface

function loadFromStorage(): Partial<WeddingData> {
  try {
    const raw = localStorage.getItem('wedding-3dh-config')
    if (!raw) return {}
    const c = JSON.parse(raw)
    const result: Partial<WeddingData> = {}

    // Map from WeddingConfig fields → your template's fields
    if (c.groom)               result.groomName = c.groom
    if (c.bride)               result.brideName = c.bride
    if (c.groomParents)        result.groomParents = c.groomParents
    if (c.brideParents)        result.brideParents = c.brideParents
    if (c.groomFamilyBlessing) result.groomFamilyBlessing = c.groomFamilyBlessing
    if (c.footer?.tagline)     result.tagline = c.footer.tagline
    if (c.city)                result.city = c.city
    if (c.state)               result.state = c.state

    // Build countdown Date from date + ceremonyTime
    if (c.date && c.ceremonyTime)
      result.countdownTarget = new Date(`${c.date}T${c.ceremonyTime}+05:30`)

    // Map arrays
    if (c.venues?.length)   result.venues = c.venues
    if (c.timeline?.length) result.timeline = c.timeline
    if (c.loveStory?.length) result.loveStory = c.loveStory

    return result
  } catch { return {} }
}

const defaults: WeddingData = {
  groomName: 'Default Groom',
  brideName: 'Default Bride',
  // ... all your fallback values
}

// Merge: defaults first, then anything from localStorage overwrites
export const weddingData: WeddingData = { ...defaults, ...loadFromStorage() }
```

> **Key rule:** Always provide `defaults` for every field. If localStorage is empty (guest opens link directly), defaults show instead of blank/broken text.

### Step 3 — Use `weddingData` in your components

```tsx
import { weddingData } from '../data/wedding'

export default function Hero() {
  return (
    <h1>{weddingData.groomName} & {weddingData.brideName}</h1>
  )
}
```

### Step 4 — Build and copy to public/

```bash
cd src/components/mytemplate
npm install
npx vite build
cp -r dist/* ../../../public/mytemplate/
```

### Step 5 — Register in `FormPage.tsx` TemplateStep

The `onClick` **must write to localStorage first**:

```ts
{
  id: 'mytemplate',
  name: 'My Template',
  // ...
  onClick: () => {
    localStorage.setItem('wedding-3dh-config', JSON.stringify(config))
    window.open('/mytemplate/index.html', '_blank')
  },
},
```

> The key `'wedding-3dh-config'` is shared — all standalone sub-apps read from this same key.

---

## Field Mapping Reference

When writing `loadFromStorage()`, use this table to map `WeddingConfig` → your template:

| WeddingConfig field | What it contains | Typical use in template |
|---|---|---|
| `c.groom` | Groom's full name | Hero heading, invite text |
| `c.bride` | Bride's full name | Hero heading, invite text |
| `c.groomParents` | e.g. "Mrs. X & Mr. Y" | Blessings / parents section |
| `c.brideParents` | e.g. "Mrs. A & Mr. B" | Blessings / parents section |
| `c.groomFamilyBlessing` | Senior family members | Above parents section |
| `c.date` | `"2026-10-25"` (ISO) | Display date, countdown |
| `c.ceremonyTime` | `"16:00:00"` (24h) | Countdown target time |
| `c.city` | City name | Location display |
| `c.state` | State name | Location display |
| `c.venues[]` | Array of venues | Event cards |
| `c.timeline[]` | Array of events | Programme section |
| `c.hotels[]` | Array of hotels | Accommodation section |
| `c.airport` | Airport info | Travel section |
| `c.loveStory[]` | Story chapters | Love story section |
| `c.dresscode` | Attire details | Dress code section |
| `c.footer.tagline` | Closing message | Footer text, "meet story" |
| `c.footer.slug` | URL slug | Invitation link |

---

## Countdown Date Construction

The config stores date and time separately. To build a `Date` object:

```ts
// IST (India Standard Time = UTC+5:30)
const countdownTarget = new Date(`${c.date}T${c.ceremonyTime}+05:30`)

// Example result: new Date('2026-10-25T16:00:00+05:30')
```

---

## Rebuild Checklist

After editing source files in a standalone sub-app:

```bash
cd src/components/<your-template>
npx vite build
cp -r dist/* ../../../public/<your-template>/
```

The `public/<name>/` directory is what gets served. The `src/components/<name>/dist/` is just the build output — `public/` is the source of truth for what runs.

---

## File Structure Summary

```
src/
  weddingConfig.ts              ← single source of truth for all fields + types
  context/
    WeddingContext.tsx           ← React context (Type A templates)
  pages/
    FormPage.tsx                 ← admin form + TemplateStep (register templates here)
  components/
    elegent/                     ← Type A: integrated template
    3dh/                         ← Type B: standalone sub-app
      src/data/wedding.ts        ← localStorage bridge
      dist/                      ← build output (copied to public/)

public/
  3dh/                           ← served at /3dh/index.html
  <your-template>/               ← served at /<your-template>/index.html
```
