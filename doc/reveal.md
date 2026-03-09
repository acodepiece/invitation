


Here is the complete markdown guide to building the **exact** envelope reveal screen used in high-end templates like "Premium Elegante" by The Digital Yes. 

To achieve this luxurious, cinematic feel, we use layered CSS `clip-path` polygons for the envelope flaps, a precise `z-index` swap to allow the card to slide *between* the opened flap and the front pocket, and sequenced JavaScript timeouts for the opening choreography.

***

# 💌 Developing the "Premium Elegante" Envelope Reveal

### The Cinematic Sequence Mechanics
1. **The Click**: The user clicks the wax seal. The seal immediately fades out (simulating breaking the seal).
2. **The Flap**: The top flap uses `transform: rotateX(180deg)` with `transform-origin: top` to flip open. Halfway through the flip, its `z-index` drops to allow the card to slide in front of it.
3. **The Reveal**: The invitation card smoothly slides upwards (`translateY`) out of the pocket.
4. **The Drop**: After a brief pause for the user to read the card, the entire envelope drops and fades away.
5. **The Site**: The main website behind it scales up into view, and scrolling is unlocked.

---

### 1. The HTML (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Premium Elegante Reveal Replica</title>
  <!-- Luxurious Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Montserrat:wght@300;400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body class="no-scroll">

  <!-- ========================================== -->
  <!-- 1. THE ENVELOPE REVEAL OVERLAY             -->
  <!-- ========================================== -->
  <div id="reveal-screen" class="reveal-overlay">
    <div class="envelope-wrapper" id="envelope-wrapper">
      
      <!-- Inside Back of Envelope -->
      <div class="env-layer env-back"></div>

      <!-- The Invitation Letter -->
      <div class="letter" id="letter">
        <div class="letter-border">
          <h1 class="elegant-title">A & E</h1>
          <p class="elegant-subtitle">You are invited</p>
        </div>
      </div>

      <!-- Front Envelope Pockets -->
      <div class="env-layer env-left"></div>
      <div class="env-layer env-right"></div>
      <div class="env-layer env-bottom"></div>

      <!-- Top Flap -->
      <div class="env-layer env-top" id="flap"></div>

      <!-- Wax Seal Button -->
      <button id="wax-seal" class="wax-seal">
        <span>Open</span>
      </button>

    </div>
  </div>

  <!-- ========================================== -->
  <!-- 2. THE MAIN INVITATION WEBSITE             -->
  <!-- ========================================== -->
  <main id="main-content" class="main-site">
    <section class="hero-section">
      <div class="hero-text">
        <h2>Welcome to our forever</h2>
        <p>August 24th, 2026 • Tuscany, Italy</p>
      </div>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

---

### 2. The CSS (`style.css`)

```css
/* --- GLOBAL --- */
* { margin: 0; padding: 0; box-sizing: border-box; }
body.no-scroll { overflow: hidden; }

:root {
  --env-back: #D1C5B4;   /* Darker inside */
  --env-front: #E3DAC9;  /* Creamy front */
  --env-flap: #E3DAC9;   /* Creamy flap */
  --gold: #C5A059;
  --seal: #8B1E22;       /* Deep red wax */
  --bg-color: #1a1a1a;   /* Screen backdrop */
}

/* --- REVEAL OVERLAY --- */
.reveal-overlay {
  position: fixed; inset: 0;
  z-index: 9999;
  background-color: var(--bg-color);
  display: flex; justify-content: center; align-items: center;
  transition: opacity 1s ease 0.5s; /* Fades out at the very end */
}
.reveal-overlay.hidden {
  opacity: 0;
  pointer-events: none;
}

/* --- THE ENVELOPE --- */
.envelope-wrapper {
  position: relative;
  width: 90vw; max-width: 550px;
  height: 60vw; max-height: 350px;
  perspective: 1200px; /* Crucial for realistic 3D flap opening */
  filter: drop-shadow(0 25px 40px rgba(0,0,0,0.5));
  transition: opacity 1s ease, transform 1s ease;
}

/* Base class for pieces */
.env-layer {
  position: absolute; inset: 0;
  border-radius: 4px;
}

/* Layer 1: Back */
.env-back {
  background: var(--env-back);
  z-index: 1;
}

/* Layer 2: The Letter */
.letter {
  position: absolute;
  /* Tucked comfortably inside */
  inset: 10px 15px;
  background: #FFFCF7;
  z-index: 2;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 1.2s cubic-bezier(0.25, 1, 0.5, 1);
}
.letter.slide-up {
  transform: translateY(-65%); /* Slides majestically out */
}

.letter-border {
  width: 100%; height: 100%;
  border: 1px solid var(--gold);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.elegant-title {
  font-family: 'Cinzel', serif; font-size: 2.8rem; color: #2c3e35; font-weight: 500;
}
.elegant-subtitle {
  font-family: 'Montserrat', sans-serif; font-size: 0.8rem; letter-spacing: 3px;
  text-transform: uppercase; color: #666; margin-top: 15px;
}

/* Layer 3: Front Pockets (Using clip-path with slight overlaps to prevent 1px rendering gaps) */
.env-left {
  background: var(--env-front); z-index: 3;
  clip-path: polygon(0 0, 51% 50%, 0 100%);
}
.env-right {
  background: var(--env-front); z-index: 3;
  clip-path: polygon(100% 0, 49% 50%, 100% 100%);
}
.env-bottom {
  background: var(--env-front); z-index: 4;
  clip-path: polygon(0 100%, 50% 48%, 100% 100%);
  background-image: linear-gradient(to top, rgba(0,0,0,0) 80%, rgba(0,0,0,0.06) 100%);
}

/* Layer 4: Top Flap */
.env-top {
  background: var(--env-flap); z-index: 5;
  clip-path: polygon(0 0, 100% 0, 50% 54%);
  transform-origin: top;
  background-image: linear-gradient(to bottom, rgba(0,0,0,0) 80%, rgba(0,0,0,0.06) 100%);
  /* Z-index changes halfway through rotation so letter can slide IN FRONT of it */
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), z-index 0s 0.4s;
}
.env-top.open {
  transform: rotateX(180deg);
  z-index: 1; /* Drops behind the letter */
}

/* Layer 5: Wax Seal */
.wax-seal {
  position: absolute;
  top: 54%; left: 50%;
  transform: translate(-50%, -50%);
  width: 75px; height: 75px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #B82B30, var(--seal));
  border: 1px solid #541010;
  color: #EAE0CC; font-family: 'Montserrat', sans-serif; font-size: 0.7rem;
  text-transform: uppercase; letter-spacing: 1.5px;
  cursor: pointer; z-index: 6;
  box-shadow: 0 8px 20px rgba(0,0,0,0.4), inset 0 0 10px rgba(0,0,0,0.3);
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.wax-seal:hover { transform: translate(-50%, -50%) scale(1.05); }
.wax-seal.hidden {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.8);
  pointer-events: none;
}

/* Sequence End: Envelope drops & fades out */
.envelope-wrapper.fade-away {
  opacity: 0;
  transform: scale(0.85) translateY(50px);
}

/* --- MAIN WEBSITE --- */
.main-site {
  height: 100vh;
  opacity: 0; transform: scale(0.96);
  transition: opacity 1.5s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.main-site.visible {
  opacity: 1; transform: scale(1);
}

.hero-section {
  height: 100%;
  background: url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80') center/cover;
  display: flex; align-items: center; justify-content: center;
  color: white; text-align: center;
}
.hero-text h2 { font-family: 'Cinzel', serif; font-size: 3.5rem; text-shadow: 0 4px 10px rgba(0,0,0,0.4); }
.hero-text p { font-family: 'Montserrat', sans-serif; letter-spacing: 2px; margin-top: 10px; }
```

---

### 3. The JavaScript (`script.js`)

The JavaScript acts purely as a timeline director, sequencing CSS classes to create the cinematic choreography.

```javascript
document.addEventListener("DOMContentLoaded", () => {
  const seal = document.getElementById("wax-seal");
  const flap = document.getElementById("flap");
  const letter = document.getElementById("letter");
  const wrapper = document.getElementById("envelope-wrapper");
  const overlay = document.getElementById("reveal-screen");
  const mainSite = document.getElementById("main-content");

  seal.addEventListener("click", () => {
    
    // 1. Break / Fade the wax seal
    seal.classList.add("hidden");

    // 2. Open the top flap (Wait 200ms to let seal fade slightly first)
    setTimeout(() => {
      flap.classList.add("open");
    }, 200);

    // 3. Slide the letter out smoothly
    // The flap takes 800ms to open, so we begin sliding the letter 
    // out right as the flap passes the 90-degree mark.
    setTimeout(() => {
      letter.classList.add("slide-up");
    }, 700);

    // 4. Give the user time to read the card (2.5 seconds), 
    // then fade the envelope away and bring the website into view.
    setTimeout(() => {
      wrapper.classList.add("fade-away");
      overlay.classList.add("hidden");
      
      mainSite.classList.add("visible");
      document.body.classList.remove("no-scroll"); // Unlock scrolling
    }, 3200);

    // 5. Cleanup DOM fully so the overlay doesn't block underlying links
    setTimeout(() => {
      overlay.style.display = "none";
    }, 4500);
    
  });
});
```