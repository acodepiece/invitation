import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface DividerProps {
  dark?: boolean;
}

export default function Divider({ dark = false }: DividerProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const goldStrong = dark ? 'rgba(215,181,56,0.55)' : 'rgba(215,181,56,0.40)';
  const goldWeak   = dark ? 'rgba(215,181,56,0.18)' : 'rgba(215,181,56,0.14)';

  return (
    <motion.div
      ref={ref}
      className="flex items-center justify-center gap-4 py-2 px-8"
      initial={{ opacity: 0, scaleX: 0.5 }}
      animate={inView ? { opacity: 1, scaleX: 1 } : {}}
      transition={{ duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Left rule */}
      <div
        className="flex-1 h-px max-w-xs"
        style={{ background: `linear-gradient(90deg, transparent, ${goldWeak} 40%, ${goldStrong})` }}
      />

      {/* Centre ornament — South Indian lotus motif */}
      <svg
        width="48"
        height="24"
        viewBox="0 0 48 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Outer petals */}
        <path
          d="M24 12 C24 12 20 6 16 4 C16 4 20 8 20 12 C20 12 16 16 16 20 C20 18 24 12 24 12Z"
          fill={goldWeak}
          stroke={goldStrong}
          strokeWidth="0.5"
        />
        <path
          d="M24 12 C24 12 28 6 32 4 C32 4 28 8 28 12 C28 12 32 16 32 20 C28 18 24 12 24 12Z"
          fill={goldWeak}
          stroke={goldStrong}
          strokeWidth="0.5"
        />
        {/* Side petals */}
        <path
          d="M24 12 C24 12 14 10 10 8 C10 8 16 10 18 12 C16 14 10 16 10 16 C14 14 24 12 24 12Z"
          fill={goldWeak}
          stroke={goldStrong}
          strokeWidth="0.4"
          opacity="0.7"
        />
        <path
          d="M24 12 C24 12 34 10 38 8 C38 8 32 10 30 12 C32 14 38 16 38 16 C34 14 24 12 24 12Z"
          fill={goldWeak}
          stroke={goldStrong}
          strokeWidth="0.4"
          opacity="0.7"
        />
        {/* Centre dot cluster */}
        <circle cx="24" cy="12" r="2"   fill={goldStrong} opacity="0.9" />
        <circle cx="24" cy="12" r="3.5" fill="none" stroke={goldStrong} strokeWidth="0.5" opacity="0.45" />
        {/* Tiny flanking dots */}
        <circle cx="6"  cy="12" r="1"   fill={goldStrong} opacity="0.35" />
        <circle cx="42" cy="12" r="1"   fill={goldStrong} opacity="0.35" />
        <circle cx="2"  cy="12" r="0.6" fill={goldStrong} opacity="0.2" />
        <circle cx="46" cy="12" r="0.6" fill={goldStrong} opacity="0.2" />
      </svg>

      {/* Right rule */}
      <div
        className="flex-1 h-px max-w-xs"
        style={{ background: `linear-gradient(90deg, ${goldStrong}, ${goldWeak} 60%, transparent)` }}
      />
    </motion.div>
  );
}
