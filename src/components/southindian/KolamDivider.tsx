import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface KolamDividerProps {
  scroll?: boolean;
}

export default function KolamDivider({ scroll = false }: KolamDividerProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div ref={ref} className="flex items-center justify-center gap-4 py-8 px-6">
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--si-secondary))' }} />

      <motion.div style={scroll ? { rotate } : undefined}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="20" stroke="var(--si-secondary)" strokeWidth="0.75" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const x1 = 24 + 20 * Math.cos(angle);
            const y1 = 24 + 20 * Math.sin(angle);
            const x2 = 24 + 20 * Math.cos(angle + Math.PI);
            const y2 = 24 + 20 * Math.sin(angle + Math.PI);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--si-secondary)" strokeWidth="0.5" opacity="0.5" />;
          })}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const cx = 24 + 10 * Math.cos(angle);
            const cy = 24 + 10 * Math.sin(angle);
            return (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx="4"
                ry="2"
                transform={`rotate(${i * 45}, ${cx}, ${cy})`}
                stroke="var(--si-accent)"
                strokeWidth="0.75"
                fill="none"
                opacity="0.7"
              />
            );
          })}
          <circle cx="24" cy="24" r="2.5" fill="var(--si-accent)" />
        </svg>
      </motion.div>

      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, var(--si-secondary))' }} />
    </div>
  );
}
