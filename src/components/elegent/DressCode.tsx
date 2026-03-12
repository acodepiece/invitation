import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useWedding } from '../../context/WeddingContext';

export default function DressCode() {
  const { config } = useWedding();
  const { dresscode } = config;
  const columns = [
    { heading: 'Ladies', items: dresscode.ladies.filter(Boolean) },
    { heading: 'Gentlemen', items: dresscode.gents.filter(Boolean) },
  ];
  const palette = dresscode.colors;
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });
  const colRef = useRef(null);
  const colInView = useInView(colRef, { once: true, margin: '-60px' });

  return (
    <section
      id="dresscode"
      className="py-24 md:py-36 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1A0B0C 0%, #2A1210 50%, #120709 100%)' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)' }}
      />

      {/* Corner decorations */}
      {['top-8 left-8', 'top-8 right-8 rotate-90', 'bottom-8 left-8 -rotate-90', 'bottom-8 right-8 rotate-180'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-10 h-10 pointer-events-none`}>
          <div className="absolute top-0 left-0 w-full h-px bg-gold opacity-20" />
          <div className="absolute top-0 left-0 h-full w-px bg-gold opacity-20" />
        </div>
      ))}

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="text-xs tracking-extreme uppercase font-sans font-light text-gold opacity-70 mb-5">
            Dress Code
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-white mb-4">
            Traditional Elegance
          </h2>
          <p className="font-serif italic text-sm font-light" style={{ color: 'rgba(244,232,214,0.5)' }}>
            Honour the occasion in the colours of celebration
          </p>
        </motion.div>

        {/* Two columns */}
        <div ref={colRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {columns.map((col, i) => (
            <motion.div
              key={col.heading}
              className="relative p-10 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(212,175,55,0.07) 0%, rgba(212,175,55,0.02) 100%)',
                border: '1px solid rgba(212,175,55,0.15)',
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={colInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.9, ease: 'easeOut' }}
            >
              {/* Corner accents */}
              <div className="absolute top-4 right-4 w-7 h-7">
                <div className="absolute top-0 right-0 w-full h-px bg-gold opacity-30" />
                <div className="absolute top-0 right-0 h-full w-px bg-gold opacity-30" />
              </div>
              <div className="absolute bottom-4 left-4 w-7 h-7">
                <div className="absolute bottom-0 left-0 w-full h-px bg-gold opacity-30" />
                <div className="absolute bottom-0 left-0 h-full w-px bg-gold opacity-30" />
              </div>

              <h3 className="font-serif text-gold text-xl font-light mb-6 tracking-wide">
                {col.heading}
              </h3>
              <ul className="space-y-4">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-gold opacity-60"
                    />
                    <p className="font-sans font-light text-sm leading-relaxed" style={{ color: 'rgba(247,231,206,0.65)' }}>
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Palette note */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="h-px w-16 bg-gold opacity-20 mx-auto mb-8" />
          <p className="text-xs tracking-ultra uppercase font-sans font-light text-gold opacity-50 mb-4">
            Suggested Palette
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            {palette.map((color) => (
              <span
                key={color}
                className="text-xs font-sans font-light tracking-wide px-3 py-1"
                style={{
                  color: 'rgba(247,231,206,0.55)',
                  border: '1px solid rgba(212,175,55,0.15)',
                }}
              >
                {color}
              </span>
            ))}
          </div>
          <p className="font-serif italic text-xs" style={{ color: 'rgba(247,231,206,0.35)' }}>
            {dresscode.paletteNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
