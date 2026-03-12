import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useSouthIndianData } from './hooks/useSouthIndianData';

// Rotating kolam dot for the center spine
function SpineDot({ index }: { index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <div ref={ref} className="relative z-10 flex-shrink-0 w-10 h-10 flex items-center justify-center">
      <motion.div style={{ rotate }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          {/* Outer ring */}
          <circle cx="14" cy="14" r="12" stroke="var(--si-secondary)" strokeWidth="0.75" />
          {/* 4 petals */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 14 + 7 * Math.cos(rad);
            const cy = 14 + 7 * Math.sin(rad);
            return (
              <ellipse
                key={deg}
                cx={cx}
                cy={cy}
                rx="3"
                ry="1.5"
                transform={`rotate(${deg}, ${cx}, ${cy})`}
                stroke="var(--si-accent)"
                strokeWidth="0.75"
                fill="none"
                opacity="0.8"
              />
            );
          })}
          <circle cx="14" cy="14" r="2" fill="var(--si-accent)" />
        </svg>
      </motion.div>
    </div>
  );
}

export default function Programme() {
  const { timeline, weddingDate } = useSouthIndianData();

  const formattedDate = new Date(weddingDate).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="py-24 px-6" style={{ background: 'var(--si-bg-alt)' }}>
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
          >
            Order of the Day
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              fontFamily: "'Cormorant Upright', serif",
              color: 'var(--si-cream)',
              fontSize: '2.5rem',
            }}
          >
            The Programme
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm italic"
            style={{ color: 'var(--si-cream)', fontFamily: "'Cormorant Upright', serif" }}
          >
            {formattedDate}
          </motion.p>
        </div>

        {/* Timeline spine */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, transparent, var(--si-secondary) 10%, var(--si-secondary) 90%, transparent)',
              opacity: 0.3,
            }}
            initial={{ scaleY: 0, transformOrigin: 'top' }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.2 }}
          />

          <div className="flex flex-col gap-10">
            {timeline.map((event, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  className={`flex items-center gap-4 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: 'easeOut' }}
                >
                  {/* Text side */}
                  <div className={`flex-1 ${isLeft ? 'text-right' : 'text-left'}`}>
                    <p
                      className="text-xs uppercase tracking-widest mb-1"
                      style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
                    >
                      {event.time}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Cormorant Upright', serif",
                        color: 'var(--si-cream)',
                        fontSize: '1.15rem',
                      }}
                    >
                      {event.title}
                    </p>
                    {event.subtitle && (
                      <p
                        className="text-xs mt-0.5 leading-relaxed"
                        style={{
                          color: 'var(--si-cream)',
                          opacity: 0.55,
                          fontFamily: "'Gotu', sans-serif",
                        }}
                      >
                        {event.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Center kolam dot */}
                  <SpineDot index={i} />

                  {/* Empty side */}
                  <div className="flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
