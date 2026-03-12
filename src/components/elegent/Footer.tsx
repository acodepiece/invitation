import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useWedding } from '../../context/WeddingContext';

export default function Footer() {
  const { config } = useWedding();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <footer
      className="py-20 px-6 text-center relative overflow-hidden"
      style={{ background: '#1A0B0C' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(212,175,55,0.04) 0%, transparent 70%)' }}
      />

      <motion.div
        ref={ref}
        className="relative z-10 max-w-md mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
      >
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3))' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-gold opacity-40" />
          <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(90deg, rgba(212,175,55,0.3), transparent)' }} />
        </div>

        <h2
          className="font-script text-white mb-4"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', textShadow: '0 0 40px rgba(212,175,55,0.2)' }}
        >
          {config.groom} &amp; {config.bride}
        </h2>

        <p className="font-serif italic text-sm mb-2 font-light" style={{ color: 'rgba(244,232,214,0.75)' }}>
          {new Date(config.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
        <p className="text-xs tracking-ultra uppercase font-sans font-light" style={{ color: 'rgba(215,181,56,0.65)' }}>
          {config.city} · {config.state}
        </p>

        <div className="h-px w-8 bg-gold opacity-40 mx-auto mt-10 mb-6" />

        <p className="text-xs font-sans font-light" style={{ color: 'rgba(244,232,214,0.45)', letterSpacing: '0.1em' }}>
          {config.footer.tagline}
        </p>
      </motion.div>
    </footer>
  );
}
