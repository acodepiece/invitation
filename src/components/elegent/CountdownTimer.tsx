import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import textureImg from "../../assets/texture2.jpg"
import { useWedding } from '../../context/WeddingContext';

function getTimeLeft(weddingDate: Date) {
  const now = new Date();
  const diff = weddingDate.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative flex items-center justify-center"
        style={{
          width: 'clamp(64px, 15vw, 100px)',
          height: 'clamp(64px, 15vw, 100px)',
          border: '1px solid rgba(212, 175, 55, 0.2)',
          background: 'rgba(212, 175, 55, 0.03)',
        }}
      >
        <span
          className="font-serif font-light tabular-nums"
          style={{
            fontSize: 'clamp(1.75rem, 5vw, 3rem)',
            color: '#D7B538',
            lineHeight: 1,
          }}
        >
          {String(value).padStart(2, '0')}
        </span>
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold opacity-60" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold opacity-60" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold opacity-60" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold opacity-60" />
      </div>
      <span className="text-xs tracking-ultra uppercase font-sans font-light text-charcoal-light">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const { config } = useWedding();
  const weddingDate = new Date(`${config.date}T${config.ceremonyTime}`);
  const [time, setTime] = useState(getTimeLeft(weddingDate));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(new Date(`${config.date}T${config.ceremonyTime}`))), 1000);
    return () => clearInterval(id);
  }, [config.date, config.ceremonyTime]);

  return (
    <section
      id="countdown"
      className="py-24 md:py-32 px-6"
      style={{
        backgroundImage: `url(${textureImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <motion.div
        ref={ref}
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <p className="section-label mb-6">Counting down to</p>
        <h2 className="font-serif text-3xl md:text-4xl font-light text-charcoal mb-2">
          Our Special Day
        </h2>
        <p className="font-serif italic text-gold-dark mb-14 text-sm">
          {new Date(config.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · {config.city}
        </p>

        <div className="flex items-start justify-center gap-4 md:gap-8 flex-wrap">
          <Digit value={time.days} label="Days" />
          <div className="font-serif text-gold text-2xl mt-5 opacity-40">·</div>
          <Digit value={time.hours} label="Hours" />
          <div className="font-serif text-gold text-2xl mt-5 opacity-40">·</div>
          <Digit value={time.minutes} label="Minutes" />
          <div className="font-serif text-gold text-2xl mt-5 opacity-40">·</div>
          <Digit value={time.seconds} label="Seconds" />
        </div>
      </motion.div>
    </section>
  );
}
