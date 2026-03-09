


Here is a complete markdown guide and code to build a gorgeous, premium **3D Envelope Reveal Screen**. 

Instead of a sliding curtain, this version uses CSS clip-paths and 3D transforms to create an envelope that opens its flap, slides the invitation card out, and then elegantly fades away to reveal your main website.

***

# 💌 Developing a 3D Envelope Reveal Screen

To create a realistic envelope in the browser without using heavy images or 3D canvas libraries, we use **CSS Polygons (`clip-path`)** layered on top of each other, combined with a **JS sequenced animation logic**.

## ⚙️ How the Logic Works

1. **The Construction**: The envelope is made of 5 layers:
   - Layer 1 (Back): The dark inside of the envelope.
   - Layer 2 (The Letter): The white invitation card tucked inside.
   - Layer 3 (Bottom/Sides): The folded front pockets of the envelope.
   - Layer 4 (Top Flap): The top flap hinged at the top using `transform-origin: top`.
   - Layer 5 (Wax Seal): A button positioned exactly at the tip of the flap.
2. **Phase 1 (The Flap)**: Clicking the wax seal fades the seal out and uses CSS `rotateX(180deg)` to flip the top flap open.
3. **Phase 2 (The Pull-Out)**: A JavaScript timer waits for the flap to open, then applies a class to slide the letter upwards out of the envelope.
4. **Phase 3 (The Fade)**: After giving the user a moment to read the card, the entire envelope fades out, scaling down slightly, revealing the main website underneath, and unlocking the scroll.

---

## 🛠️ The Code Replica

Create the following files (`index.html`, `style.css`, and `script.js`).

### 1. HTML (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Premium Envelope Reveal</title>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Montserrat:wght@300;400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body class="no-scroll">

  <!-- ========================================== -->
  <!-- 1. THE ENVELOPE REVEAL SCREEN              -->
  <!-- ========================================== -->
  <div id="reveal-screen" class="reveal-overlay">
    
    <div class="envelope-wrapper" id="envelope">
      
      <!-- Inside back of the envelope -->
      <div class="env-layer env-back"></div>

      <!-- The Invitation Letter / Card -->
      <div class="letter" id="letter">
        <div class="letter-border">
          <h1 class="elegant-title">A & E</h1>
          <p class="elegant-subtitle">You are invited</p>
        </div>
      </div>

      <!-- Front folds of the envelope -->
      <div class="env-layer env-left"></div>
      <div class="env-layer env-right"></div>
      <div class="env-layer env-bottom"></div>

      <!-- Top flap of the envelope -->
      <div class="env-layer env-top-flap" id="flap"></div>

      <!-- Wax Seal Button -->
      <button id="seal-btn" class="wax-seal">
        <span>Open</span>
      </button>

    </div>

  </div>

  <!-- ========================================== -->
  <!-- 2. THE MAIN INVITATION WEBSITE             -->
  <!-- ========================================== -->
  <main id="main-content" class="hidden-site">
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

### 2. CSS (`style.css`)

```css
/* --- GLOBAL RESETS & TYPOGRAPHY --- */
* { box-sizing: border-box; margin: 0; padding: 0; }

body.no-scroll { overflow: hidden; }

/* --- REVEAL OVERLAY --- */
.reveal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: #2C3E35; /* Dark premium background to make envelope pop */
  display: flex;
  justify-content: center;
  align-items: center;
  transition: opacity 1s ease, visibility 1s ease;
}

/* Fades the entire screen away at the very end */
.reveal-overlay.fade-out {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

/* --- THE ENVELOPE CONTAINER --- */
.envelope-wrapper {
  position: relative;
  width: 90vw;
  max-width: 500px;
  height: 60vw;
  max-height: 330px;
  perspective: 1200px; /* Gives the 3D depth for the flap opening */
  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.5));
  transition: transform 1s ease;
}

/* Base class for all envelope pieces */
.env-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* 1. Inside Back (Darkest) */
.env-back {
  background-color: #B5AB9A;
  z-index: 1;
}

/* 2. The Letter (Inside the envelope) */
.letter {
  position: absolute;
  /* Tucked slightly inside the bounds */
  inset: 15px; 
  background-color: #FFFCF7;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  /* Starts in place, waits to be pulled out */
  transition: transform 1.2s cubic-bezier(0.25, 1, 0.5, 1);
}

.letter-border {
  border: 1px solid #B38B59; /* Gold border */
  width: 92%;
  height: 92%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.elegant-title {
  font-family: 'Cinzel', serif;
  font-size: 2.5rem;
  color: #2C3E35;
}

.elegant-subtitle {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #666;
  margin-top: 10px;
}

/* 3. Front Envelope Pockets (Using CSS clip-path for shapes) */
.env-left {
  background-color: #EAE0CC;
  clip-path: polygon(0 0, 50% 50%, 0 100%);
  z-index: 3;
}
.env-right {
  background-color: #EAE0CC;
  clip-path: polygon(100% 0, 50% 50%, 100% 100%);
  z-index: 3;
}
.env-bottom {
  background-color: #DFD5C1; /* Slightly darker to create folded shadow depth */
  clip-path: polygon(0 100%, 50% 45%, 100% 100%);
  z-index: 4;
}

/* 4. Top Flap */
.env-top-flap {
  background-color: #EAE0CC;
  clip-path: polygon(0 0, 100% 0, 50% 58%);
  z-index: 5;
  transform-origin: top;
  /* 3D rotation transition */
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1); 
  backface-visibility: hidden;
}

/* 5. Wax Seal */
.wax-seal {
  position: absolute;
  /* Positioned exactly at the tip of the top flap */
  top: 58%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 6;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: radial-gradient(circle, #8B1E22 0%, #5E1013 100%); /* Deep Wax Red */
  color: #EAE0CC;
  border: 2px solid #5E1013;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.4);
  transition: opacity 0.4s ease, transform 0.3s ease;
}

.wax-seal:hover { transform: translate(-50%, -50%) scale(1.05); }
.wax-seal.hidden { opacity: 0; pointer-events: none; }

/* --- ANIMATION SEQUENCE STATES --- */

/* Phase 1: Flap Open */
.envelope-wrapper.flap-open .env-top-flap {
  transform: rotateX(180deg);
}

/* Phase 2: Letter Pulls Out */
.envelope-wrapper.letter-out .letter {
  transform: translateY(-65%); /* Slides up out of the pocket */
  z-index: 6; /* Pops in front of the flap */
}

/* Phase 3: Envelope dips away before fade */
.envelope-wrapper.dip-away {
  transform: scale(0.9) translateY(20px);
}

/* --- MAIN WEBSITE CONTENT --- */
.hidden-site {
  opacity: 0;
  transform: scale(0.95);
  transition: opacity 1.5s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.hidden-site.visible {
  opacity: 1;
  transform: scale(1);
}

/* Basic site styling */
.hero-section {
  height: 100vh;
  background: url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80') center/cover;
  display: flex; align-items: center; justify-content: center;
  color: white; text-align: center;
}
.hero-text h2 { font-family: 'Cinzel', serif; font-size: 3.5rem; text-shadow: 0 4px 10px rgba(0,0,0,0.4); }
```

### 3. JavaScript (`script.js`)

```javascript
document.addEventListener("DOMContentLoaded", () => {
  const sealBtn = document.getElementById("seal-btn");
  const envelope = document.getElementById("envelope");
  const revealScreen = document.getElementById("reveal-screen");
  const mainContent = document.getElementById("main-content");
  const body = document.body;

  sealBtn.addEventListener("click", () => {
    
    // Phase 1: Fade out seal and open top flap
    sealBtn.classList.add("hidden");
    envelope.classList.add("flap-open");

    // Phase 2: Wait for flap to open (800ms), then slide letter up
    setTimeout(() => {
      envelope.classList.add("letter-out");
    }, 800);

    // Phase 3: Give user time to see the card, then shrink envelope slightly
    setTimeout(() => {
      envelope.classList.add("dip-away");
    }, 2400);

    // Phase 4: Fade out the overlay, show the site, unlock scrolling
    setTimeout(() => {
      revealScreen.classList.add("fade-out");
      mainContent.classList.add("visible");
      body.classList.remove("no-scroll");
    }, 2800);

    // Phase 5: Complete cleanup from DOM so links are clickable underneath
    setTimeout(() => {
      revealScreen.style.display = "none";
    }, 3800);
    
  });
});
```

### 💡 Extra Pro-Tips for this Build:
* **Audio**: Want that premium physical sound? Add an `Audio` object in the JS and play a *paper-rustling* or *wax-cracking* `.mp3` right when the user clicks the seal.
* **Texture**: To make the envelope look like real heavy-weight cardstock, you can add a semi-transparent noise texture image to `.env-layer` using `background-image: url('noise.png'); mix-blend-mode: multiply;`.