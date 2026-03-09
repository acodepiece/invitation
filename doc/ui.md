# Building a Premium Digital Wedding Invitation

This guide details how to build a highly interactive, luxury digital wedding invitation (similar to `premiumelegante.thedigitalyes.com`) using **Vite, React, TypeScript, and Tailwind CSS**.

## Tech Stack Overview
*   **Build Tool:** Vite (Ultra-fast HMR and build times)
*   **Framework:** React with TypeScript (Type safety and component architecture)
*   **Styling:** Tailwind CSS (Utility-first, responsive, and easy to customize)
*   **Animations:** Framer Motion (Scroll animations) & `lottie-react` (Vector micro-interactions)
*   **Forms:** React Hook Form (For RSVP handling)
*   **Icons:** Lucide React

---

## Step 1: Initialize the Project

First, create a new Vite project. Open your terminal and run:

```bash
npm create vite@latest premium-elegante -- --template react-ts
cd premium-elegante
npm install
Step 2: Install Dependencies
Install Tailwind CSS and the necessary libraries for animations, routing, and form handling.
code
Bash
# Install Tailwind CSS and its peer dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind configuration
npx tailwindcss init -p

# Install Animation and UI Libraries
npm install framer-motion lottie-react lucide-react

# Install Form Handling Libraries (For the RSVP section)
npm install react-hook-form @hookform/resolvers zod
Step 3: Configure Tailwind CSS
To achieve the "Premium Elegante" look, we need elegant fonts (like Playfair Display) and a luxury color palette (champagne, gold, deep charcoal).
Update your tailwind.config.js:
code
JavaScript
/** @type {import('tailwindcss').Config} */
export default {
  content:[
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          gold: '#D4AF37',
          champagne: '#F7E7CE',
          charcoal: '#333333',
          cream: '#FFFDD0'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      }
    },
  },
  plugins:[],
}
Update your src/index.css to import Tailwind and Google Fonts:
code
CSS
@import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-premium-cream text-premium-charcoal font-sans overflow-x-hidden;
}

h1, h2, h3, h4, h5, h6 {
  @apply font-serif;
}
Step 4: Recommended Project Structure
Organize your src folder to keep the project maintainable:
code
Text
src/
├── assets/          # Images, audio files, Lottie JSON files
├── components/      # Reusable UI components
│   ├── AudioPlayer.tsx
│   ├── Hero.tsx
│   ├── Details.tsx
│   └── RSVPForm.tsx
├── hooks/           # Custom React hooks
├── App.tsx          # Main application file
└── main.tsx         # Entry point
Step 5: Implement Core Features
1. The Hero Section (with Framer Motion)
A luxury invitation needs a smooth, elegant entrance. We use framer-motion for this.
Create src/components/Hero.tsx:
code
Tsx
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <p className="text-sm tracking-widest uppercase mb-4 text-premium-gold">
          You are invited to the wedding of
        </p>
        <h1 className="text-6xl md:text-8xl italic mb-6">
          Sophia & James
        </h1>
        <p className="text-lg md:text-xl font-light">
          Saturday, October 24th, 2026 <br />
          Lake Como, Italy
        </p>
      </motion.div>
    </section>
  );
}
2. Floating Audio Player
A staple of these digital invitations is background music.
Create src/components/AudioPlayer.tsx:
code
Tsx
import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} loop src="/assets/romantic-bgm.mp3" />
      <button 
        onClick={togglePlay}
        className="p-4 rounded-full bg-premium-gold text-white shadow-lg hover:bg-yellow-600 transition-all duration-300"
      >
        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
      </button>
    </div>
  );
}
3. Interactive RSVP Form
Using React Hook Form for a seamless RSVP experience that can later be connected to a backend like Supabase or Firebase.
Create src/components/RSVPForm.tsx:
code
Tsx
import { useForm } from 'react-hook-form';

type RSVPData = {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
};

export default function RSVPForm() {
  const { register, handleSubmit } = useForm<RSVPData>();

  const onSubmit = (data: RSVPData) => {
    console.log("RSVP Submitted:", data);
    alert("Thank you for your response!");
    // Here you would typically POST to your backend database
  };

  return (
    <section className="py-20 px-4 max-w-lg mx-auto">
      <h2 className="text-4xl text-center mb-10">RSVP</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 flex flex-col">
        
        <input 
          {...register('name', { required: true })} 
          placeholder="Full Name" 
          className="p-3 border-b border-premium-charcoal bg-transparent focus:outline-none focus:border-premium-gold"
        />

        <select 
          {...register('attending', { required: true })}
          className="p-3 border-b border-premium-charcoal bg-transparent focus:outline-none focus:border-premium-gold"
        >
          <option value="">Will you be attending?</option>
          <option value="yes">Joyfully Accepts</option>
          <option value="no">Regretfully Declines</option>
        </select>

        <input 
          type="number" 
          {...register('guests')} 
          placeholder="Number of additional guests" 
          className="p-3 border-b border-premium-charcoal bg-transparent focus:outline-none focus:border-premium-gold"
        />

        <button 
          type="submit" 
          className="mt-6 py-3 px-8 bg-premium-charcoal text-white tracking-widest uppercase hover:bg-premium-gold transition-colors"
        >
          Send RSVP
        </button>
      </form>
    </section>
  );
}
4. Integrating Lottie Animations
To get those high-end, lightweight vector animations (like a drawing of rings, or a flourishing leaf).
code
Tsx
import Lottie from "lottie-react";
import leafAnimation from "../assets/leaf-animation.json"; // Download a JSON from Lottiefiles.com

export default function Decoration() {
  return (
    <div className="w-32 h-32 mx-auto">
      <Lottie animationData={leafAnimation} loop={true} />
    </div>
  );
}
Step 6: Assemble in App.tsx
Bring it all together in your main App.tsx:
code
Tsx
import Hero from './components/Hero';
import AudioPlayer from './components/AudioPlayer';
import RSVPForm from './components/RSVPForm';

function App() {
  return (
    <div className="relative w-full min-h-screen">
      <AudioPlayer />
      <Hero />
      {/* Add Details, Map, Itinerary components here */}
      <RSVPForm />
    </div>
  );
}

export default App;