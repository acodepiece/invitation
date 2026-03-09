import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import VenueCards from './VenueCards';
import Timeline from './Timeline';

export default function Details() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  return (
    <section id="details" className="py-24 md:py-36 px-6" style={{ background: '#FFFDD0' }}>
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <motion.div
          ref={titleRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="section-label mb-5">The Details</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal mb-4">
            October 24th, 2026
          </h2>
          <p className="font-serif italic text-gold-dark text-base md:text-lg">Lake Como, Italy</p>
        </motion.div>

        <VenueCards />
        <Timeline />

      </div>
    </section>
  );
}
