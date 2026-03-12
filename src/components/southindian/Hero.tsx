import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useSouthIndianData } from './hooks/useSouthIndianData';
import KolamDivider from './KolamDivider';

export default function Hero() {
  const ref = useRef(null);
  const { groomName, brideName, weddingDate, weddingCity, shloka } = useSouthIndianData();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.35, 0]);

  const dateObj = new Date(weddingDate);
  const formattedDate = dateObj.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center">
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="w-full h-[120%] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/IndianBackgroundIllustration.jpeg)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(10,7,4,0.75) 100%)',
          }}
        />
      </motion.div>

      {/* Lotus SVG overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none"
      >
        <LotusSVG className="w-72 h-72" />
      </motion.div>

      {/* Foreground */}
      <div className="relative z-10 text-center flex flex-col items-center px-6 gap-4">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-sm uppercase tracking-[0.35em]"
          style={{ color: 'var(--si-accent)', fontFamily: "'Noto Serif Tamil', serif" }}
        >
          {shloka}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          style={{
            fontFamily: "'Cormorant Upright', serif",
            color: 'var(--si-cream)',
            lineHeight: 1.1,
          }}
          className="text-6xl md:text-8xl font-light"
        >
          {groomName}
          <br />
          <span
            className="text-3xl md:text-5xl italic"
            style={{ color: 'var(--si-secondary)' }}
          >
            &amp;
          </span>
          <br />
          {brideName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="w-24 h-px"
          style={{ background: 'var(--si-accent)' }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 1, delay: 1.4 }}
          style={{
            fontFamily: "'Gotu', sans-serif",
            color: 'var(--si-cream)',
          }}
          className="text-sm tracking-widest uppercase"
        >
          {formattedDate} · {weddingCity}
        </motion.p>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 z-10"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--si-bg))' }}
      />

      {/* Kolam at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <KolamDivider />
      </div>
    </section>
  );
}

function LotusSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ color: 'var(--si-accent)' }}
    >
      <path
        d="M100 180 C100 180 40 140 40 100 C40 60 100 20 100 20 C100 20 160 60 160 100 C160 140 100 180 100 180Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M100 180 C70 150 20 120 20 80 C20 60 60 40 100 60"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M100 180 C130 150 180 120 180 80 C180 60 140 40 100 60"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <circle cx="100" cy="100" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.8" />
    </svg>
  );
}
