import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

import img8  from '../assets/img/_ (8).jpeg';
import img9  from '../assets/img/_ (9).jpeg';
import img10 from '../assets/img/_ (10).jpeg';
import img11 from '../assets/img/_ (11).jpeg';
import img12 from '../assets/img/_ (12).jpeg';
import img13 from '../assets/img/_ (13).jpeg';
import img14 from '../assets/img/_ (14).jpeg';
import img15 from '../assets/img/_ (15).jpeg';
import img16 from '../assets/img/_ (16).jpeg';
import imgVancouver from '../assets/img/Best Places for a Wedding Photoshoot in Vancouver.jpeg';
import imgMinimal   from '../assets/img/minimal-timeless.jpeg';
import imgPreWed    from '../assets/img/Pre-Wedding.jpeg';

const ALL_IMAGES = [
  img8, img9, img10, img11, img12, img13,
  img14, img15, img16, imgVancouver, imgMinimal, imgPreWed,
];

const LABELS = [
  'The Proposal', 'Coorg Estates', 'Golden Hour', 'Backwaters',
  'Jasmine & Silk', 'Shore at Dusk', 'Heritage Walk', 'Chennai Beginnings',
  'First Light', 'Mahabalipuram', 'Under the Stars', 'Pre-Wedding',
];

const SLOT_CONFIG = [
  { span: 'col-span-2 row-span-2', height: 'h-72 md:h-96' },  // slot 0 — hero
  { span: 'col-span-1',            height: 'h-44 md:h-48' },  // slot 1
  { span: 'col-span-1',            height: 'h-44 md:h-48' },  // slot 2
  { span: 'col-span-1',            height: 'h-52 md:h-56' },  // slot 3
  { span: 'col-span-1',            height: 'h-52 md:h-56' },  // slot 4
  { span: 'col-span-1',            height: 'h-52 md:h-56' },  // slot 5
  { span: 'col-span-2',            height: 'h-52 md:h-60' },  // slot 6
  { span: 'col-span-1',            height: 'h-52 md:h-60' },  // slot 7
];

export default function Gallery() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex(prev => (prev + 1) % ALL_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const visibleImages = Array.from({ length: 8 }, (_, i) => {
    const imgIdx = (startIndex + i) % ALL_IMAGES.length;
    return { src: ALL_IMAGES[imgIdx], label: LABELS[imgIdx], imgIdx };
  });

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-36 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FCF8F2 0%, #F9F3EA 100%)' }}
    >
      {/* Ambient top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-40 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(215,181,56,0.07) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="section-label mb-5">Our Story</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal mb-2">
            Moments Together
          </h2>
          {/* Ornate three-part rule */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-10 md:w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(215,181,56,0.5))' }} />
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="1.5" fill="rgba(215,181,56,0.7)" />
              <path d="M9 2v4M9 12v4M2 9h4M12 9h4" stroke="rgba(215,181,56,0.45)" strokeWidth="0.8" strokeLinecap="round" />
              <path d="M4.2 4.2l2.8 2.8M10.9 10.9l2.9 2.9M13.8 4.2l-2.9 2.9M7.1 10.9l-2.9 2.9" stroke="rgba(215,181,56,0.3)" strokeWidth="0.6" strokeLinecap="round" />
            </svg>
            <div className="h-px w-10 md:w-16" style={{ background: 'linear-gradient(90deg, rgba(215,181,56,0.5), transparent)' }} />
          </div>
        </motion.div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-3 gap-2 auto-rows-auto">
          <AnimatePresence mode="popLayout">
            {visibleImages.map(({ src, label, imgIdx }, slotIndex) => {
              const { span, height } = SLOT_CONFIG[slotIndex];
              const isHero = slotIndex === 0;

              return (
                <motion.div
                  key={imgIdx}
                  className={`relative overflow-hidden ${span} ${height} group cursor-pointer`}
                  initial={{ opacity: 0, scale: 0.93 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ scale: 1.018 }}
                  style={isHero ? {
                    boxShadow: '0 0 0 1px rgba(215,181,56,0.25), 0 8px 32px rgba(26,11,12,0.18)',
                  } : undefined}
                >
                  {/* Photo */}
                  <img
                    src={src}
                    alt={label}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Permanent soft bottom vignette */}
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(0deg, rgba(18,7,9,0.45) 0%, rgba(18,7,9,0.08) 45%, transparent 100%)' }}
                  />

                  {/* Gold shimmer sweep on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'linear-gradient(135deg, rgba(215,181,56,0.1) 0%, transparent 55%)' }}
                  />

                  {/* Hero slot extra top accent */}
                  {isHero && (
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(215,181,56,0.08) 0%, transparent 70%)' }}
                    />
                  )}

                  {/* Label — always faintly visible, full on hover */}
                  <div
                    className="absolute bottom-0 left-0 right-0 px-4 py-3 translate-y-1 group-hover:translate-y-0 transition-transform duration-400"
                    style={{ background: 'linear-gradient(0deg, rgba(18,7,9,0.75) 0%, transparent 100%)' }}
                  >
                    <p className="font-serif italic text-white text-xs md:text-sm font-light opacity-70 group-hover:opacity-100 transition-opacity duration-400">
                      {label}
                    </p>
                  </div>

                  {/* Corner accent — top-left */}
                  <div className="absolute top-2.5 left-2.5 w-4 h-4 opacity-40 group-hover:opacity-80 transition-opacity duration-400">
                    <div className="absolute top-0 left-0 w-full h-px bg-gold" />
                    <div className="absolute top-0 left-0 h-full w-px bg-gold" />
                  </div>

                  {/* Hero: also bottom-right corner */}
                  {isHero && (
                    <div className="absolute bottom-2.5 right-2.5 w-4 h-4 opacity-30 group-hover:opacity-70 transition-opacity duration-400">
                      <div className="absolute bottom-0 right-0 w-full h-px bg-gold" />
                      <div className="absolute bottom-0 right-0 h-full w-px bg-gold" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Progress indicator dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {ALL_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setStartIndex(i)}
              className="transition-all duration-400 rounded-full"
              style={{
                width: i === startIndex % ALL_IMAGES.length ? 18 : 5,
                height: 5,
                background: i === startIndex % ALL_IMAGES.length
                  ? 'rgba(215,181,56,0.8)'
                  : 'rgba(215,181,56,0.22)',
              }}
              aria-label={`View from image ${i + 1}`}
            />
          ))}
        </div>

        {/* Quote */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p className="font-serif italic text-sm font-light" style={{ color: 'rgba(90,69,58,0.6)' }}>
            "Together, they are the kolam that adorns life's threshold."
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, rgba(215,181,56,0.3))' }} />
            <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(215,181,56,0.4)' }} />
            <div className="h-px w-8" style={{ background: 'linear-gradient(90deg, rgba(215,181,56,0.3), transparent)' }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
