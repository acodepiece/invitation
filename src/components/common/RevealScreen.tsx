import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useWedding } from '../../context/WeddingContext';
import sealImg from '../../assets/seal.png';

interface Props {
  onReveal: () => void;
}

export default function RevealScreen({ onReveal }: Props) {
  const { config } = useWedding();
  const [phase, setPhase] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [flapBehind, setFlapBehind] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleSealClick = () => {
    if (phase !== 0) return;
    setPhase(1);
    // Flap z-index drops behind letter halfway through rotation
    setTimeout(() => setFlapBehind(true), 400);
    // Letter slides up as flap passes 90°
    setTimeout(() => setPhase(2), 700);
    setTimeout(() => setPhase(3), 2400);
    setTimeout(() => setPhase(4), 2800);
  };

  const formattedDate = new Date(config.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden"
      style={{ background: '#1A0B0C' }}
      animate={{ opacity: phase >= 4 ? 0 : 1 }}
      transition={{ duration: 1 }}
      onAnimationComplete={() => {
        if (phase >= 4) {
          document.body.style.overflow = '';
          onReveal();
        }
      }}
    >
      {/* Background radial gold glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 50%, rgba(215,181,56,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Corner accents */}
      {(['top-8 left-8', 'top-8 right-8 rotate-90', 'bottom-8 left-8 -rotate-90', 'bottom-8 right-8 rotate-180'] as const).map(
        (pos, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos} w-10 h-10 pointer-events-none`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
          >
            <div className="absolute top-0 left-0 w-full h-px bg-gold opacity-30" />
            <div className="absolute top-0 left-0 h-full w-px bg-gold opacity-30" />
          </motion.div>
        ),
      )}

      {/* Envelope wrapper — explicit width + height so absolute children render */}
      <motion.div
        className="relative"
        style={{
          width: 'min(90vw, 560px)',
          height: 'min(60vw, 373px)',
          perspective: '1200px',
          filter: 'drop-shadow(0 25px 40px rgba(0,0,0,0.55))',
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: 1,
          y: phase >= 3 ? 20 : 0,
          scale: phase >= 3 ? 0.85 : 1,
        }}
        transition={
          phase >= 3
            ? { duration: 1, ease: 'easeIn' }
            : { delay: 0.3, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }
        }
      >
        {/* ── Layer 1 — Inside back (darkest, full rect) ── */}
        <div
          className="absolute inset-0"
          style={{ background: '#B5A897', zIndex: 1, borderRadius: 4 }}
        />

        {/* ── Layer 2 — Invitation card (slides up on phase 2) ── */}
        <motion.div
          className="absolute flex flex-col items-center justify-center text-center"
          style={{
            top: 10,
            bottom: 10,
            left: 15,
            right: 15,
            background: '#FFFCF7',
            zIndex: phase >= 2 ? 6 : 2,
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            overflow: 'hidden',
          }}
          animate={{ y: phase >= 2 ? '-65%' : '0%' }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
        >
          <div
            className="relative flex flex-col items-center justify-center w-[92%] h-[92%]"
            style={{ border: '1px solid rgba(197,160,89,0.7)' }}
          >
            {/* Corner accents */}
            {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((p, i) => (
              <span key={i} className={`absolute ${p} w-4 h-4`}>
                <span className="absolute inset-x-0 top-0 h-px" style={{ background: 'rgba(197,160,89,0.8)' }} />
                <span className="absolute inset-y-0 left-0 w-px" style={{ background: 'rgba(197,160,89,0.8)' }} />
              </span>
            ))}

            <p className="font-sans font-light uppercase mb-2" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#7C5A1E' }}>
              You are cordially invited
            </p>

            <div className="flex items-center gap-2 justify-center mb-2 w-32">
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.6))' }} />
              <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(197,160,89,0.8)' }} />
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(197,160,89,0.6), transparent)' }} />
            </div>

            <h2 className="font-script leading-none" style={{ fontSize: 'clamp(1.8rem, 5.5vw, 3.2rem)', color: '#2c3e35' }}>
              {config.groom}
            </h2>

            <div className="flex items-center gap-2 justify-center my-1 w-24">
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.4))' }} />
              <span className="font-serif italic text-sm" style={{ color: '#C5A059' }}>&amp;</span>
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(197,160,89,0.4), transparent)' }} />
            </div>

            <h2 className="font-script leading-none mb-2" style={{ fontSize: 'clamp(1.8rem, 5.5vw, 3.2rem)', color: '#2c3e35' }}>
              {config.bride}
            </h2>

            <p className="font-serif italic" style={{ fontSize: '0.65rem', color: '#6B5744', letterSpacing: '0.04em' }}>
              {formattedDate} &middot; {config.city}
            </p>
          </div>
        </motion.div>

        {/* ── Layer 3 — Left side flap ── */}
        <div
          className="absolute inset-0"
          style={{
            background: '#D4C8B8',
            clipPath: 'polygon(0 0, 51% 50%, 0 100%)',
            zIndex: 3,
          }}
        />

        {/* ── Layer 3 — Right side flap ── */}
        <div
          className="absolute inset-0"
          style={{
            background: '#CCC0AF',
            clipPath: 'polygon(100% 0, 49% 50%, 100% 100%)',
            zIndex: 3,
          }}
        />

        {/* ── Layer 4 — Bottom flap (slightly darker for depth) ── */}
        <div
          className="absolute inset-0"
          style={{
            background: '#C8BAA8',
            clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
            zIndex: 4,
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
              background: 'linear-gradient(to top, rgba(0,0,0,0.04) 0%, transparent 60%)',
            }}
          />
        </div>

        {/* ── Layer 5 — Top flap (3D rotateX; z-index drops behind letter mid-flip) ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            perspective: '1200px',
            zIndex: flapBehind ? 1 : 5,
          }}
        >
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: 'polygon(0 0, 100% 0, 50% 54%)',
              transformOrigin: 'top center',
              backfaceVisibility: 'hidden',
            }}
            animate={{ rotateX: phase >= 1 ? 180 : 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="absolute inset-0" style={{ background: '#D4C8B8' }} />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.06) 100%)' }}
            />
          </motion.div>
        </div>

        {/* ── Layer 6 — Wax seal image ── */}
        <motion.button
          onClick={handleSealClick}
          className="absolute cursor-pointer border-none outline-none p-0"
          style={{
            width: 110,
            height: 110,
            top: '54%',
            left: '50%',
            x: '-50%',
            y: '-50%',
            background: 'none',
            zIndex: 6,
          }}
          animate={{ opacity: phase >= 1 ? 0 : 1, pointerEvents: phase >= 1 ? 'none' : 'auto' }}
          transition={{ duration: 0.4 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          initial={{ scale: 0.6, opacity: 0 }}
        >
          <img src={sealImg} alt="Wax seal" className="w-full h-full object-contain" draggable={false} />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
