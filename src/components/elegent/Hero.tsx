import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import heroVideo from '../../vid.mp4';
import { useWedding } from '../../context/WeddingContext';

export default function Hero() {
  const { config } = useWedding();
  const scrollToNext = () => {
    const next = document.getElementById('countdown');
    next?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Deep dark base overlay — preserves contrast for text */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(15, 6, 7, 0.62)' }}
      />

      {/* Ruby-to-dark vignette — edges dark, centre slightly warmer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 90% 80% at 50% 50%, rgba(42,10,12,0.0) 0%, rgba(15,4,5,0.75) 100%)',
        }}
      />

      {/* Subtle gold bloom at centre — gives the text a warm halo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 52%, rgba(215,181,56,0.10) 0%, transparent 70%)',
        }}
      />

      {/* Bottom gradient fade — blends into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(0deg, #1A0B0C 0%, transparent 100%)' }}
      />

      {/* Decorative corner lines */}
      {[
        'top-8 left-8',
        'top-8 right-8 rotate-90',
        'bottom-8 left-8 -rotate-90',
        'bottom-8 right-8 rotate-180',
      ].map((pos, i) => (
        <motion.div
          key={i}
          className={`absolute ${pos} w-12 h-12 pointer-events-none`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 + i * 0.15, duration: 0.8 }}
        >
          <div className="absolute top-0 left-0 w-full h-px bg-gold opacity-40" />
          <div className="absolute top-0 left-0 h-full w-px bg-gold opacity-40" />
        </motion.div>
      ))}

      {/* Horizontal thin lines */}
      <motion.div
        className="absolute left-0 right-0 h-px opacity-10 pointer-events-none"
        style={{ top: '38%', background: 'linear-gradient(90deg, transparent, #D7B538, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.8, duration: 1.5, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px opacity-10 pointer-events-none"
        style={{ top: '62%', background: 'linear-gradient(90deg, transparent, #D7B538, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.9, duration: 1.5, ease: 'easeOut' }}
      />

      {/* Main content */}
      <div className="relative z-10 px-6 max-w-3xl mx-auto">
        <motion.p
          className="text-xs tracking-extreme uppercase text-gold font-sans font-light mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Together with their families
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="flex items-center gap-4 justify-center mb-3"
        >
          <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5))' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-gold opacity-60" />
          <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(90deg, rgba(212,175,55,0.5), transparent)' }} />
        </motion.div>

        <motion.h1
          className="font-script text-white leading-none mb-3"
          style={{
            fontSize: 'clamp(4rem, 12vw, 9rem)',
            textShadow: '0 0 60px rgba(212, 175, 55, 0.25)',
            letterSpacing: '0.02em',
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {config.groom}
        </motion.h1>

        <motion.div
          className="flex items-center gap-5 justify-center my-1"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.35))' }} />
          <span className="font-serif text-gold text-lg font-light italic">&amp;</span>
          <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(212,175,55,0.35), transparent)' }} />
        </motion.div>

        <motion.h1
          className="font-script text-white leading-none mb-10"
          style={{
            fontSize: 'clamp(4rem, 12vw, 9rem)',
            textShadow: '0 0 60px rgba(212, 175, 55, 0.25)',
            letterSpacing: '0.02em',
          }}
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {config.bride}
        </motion.h1>

        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-10 bg-gold opacity-30" />
            <p className="font-serif font-light italic text-sm md:text-base" style={{ color: 'rgba(247, 231, 206, 0.88)', letterSpacing: '0.04em' }}>
              {new Date(config.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            <div className="h-px w-10 bg-gold opacity-30" />
          </div>
          <p className="font-serif italic text-sm" style={{ color: 'rgba(247, 231, 206, 0.55)', letterSpacing: '0.03em' }}>
            {config.city}, {config.state}
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer border-none bg-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span className="text-xs tracking-ultra uppercase font-sans font-light" style={{ color: 'rgba(212, 175, 55, 0.5)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} style={{ color: 'rgba(212, 175, 55, 0.5)' }} />
        </motion.div>
      </motion.button>
    </section>
  );
}
