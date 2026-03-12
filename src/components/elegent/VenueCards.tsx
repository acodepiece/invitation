import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useWedding } from '../../context/WeddingContext';
import type { VenueConfig } from '../../weddingConfig';

const VENUE_STYLES = [
  { bg: 'linear-gradient(145deg, #2E0C0E 0%, #1C0709 100%)', glow: 'rgba(180,40,50,0.12)' },
  { bg: 'linear-gradient(145deg, #0D2218 0%, #081510 100%)', glow: 'rgba(20,120,70,0.12)' },
];

function VenueCard({ venue, index }: { venue: VenueConfig & { bg: string; glow: string }; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden p-10 md:p-12 group"
      style={{
        background: venue.bg,
        border: '1px solid rgba(215,181,56,0.28)',
        boxShadow: `0 2px 24px rgba(215,181,56,0.08), 0 8px 40px ${venue.glow}`,
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.9, ease: 'easeOut' }}
      whileHover={{ y: -3, boxShadow: `0 6px 36px rgba(215,181,56,0.18), 0 16px 56px ${venue.glow}` }}
    >
      {/* Inner glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 80% 60% at 20% 20%, ${venue.glow}, transparent 70%)` }}
      />

      {/* Gold shimmer on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, rgba(215,181,56,0.09) 0%, transparent 60%)' }}
      />

      {/* Corner accents */}
      <div className="absolute top-4 right-4 w-8 h-8">
        <div className="absolute top-0 right-0 w-full h-px bg-gold opacity-50" />
        <div className="absolute top-0 right-0 h-full w-px bg-gold opacity-50" />
      </div>
      <div className="absolute bottom-4 left-4 w-8 h-8">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gold opacity-50" />
        <div className="absolute bottom-0 left-0 h-full w-px bg-gold opacity-50" />
      </div>

      <p className="text-xs tracking-ultra uppercase font-sans font-light mb-4" style={{ color: '#D7B538' }}>
        {venue.label}
      </p>
      <h3 className="font-elegant text-2xl md:text-3xl font-light mb-3 leading-snug" style={{ color: 'rgba(247,231,206,0.95)', letterSpacing: '0.01em' }}>
        {venue.name}
      </h3>
      <div className="flex items-start gap-2 mb-4">
        <MapPin size={12} className="text-gold mt-0.5 flex-shrink-0 opacity-70" />
        <p className="text-xs tracking-wide font-sans font-light" style={{ color: 'rgba(247,231,206,0.60)' }}>
          {venue.location}
        </p>
      </div>
      <div className="h-px w-8 bg-gold opacity-35 mb-4" />
      <p className="font-elegant font-light leading-relaxed" style={{ fontSize: '0.95rem', color: 'rgba(247,231,206,0.70)' }}>
        {venue.note}
      </p>
    </motion.div>
  );
}

export default function VenueCards() {
  const { config } = useWedding();
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const venuesWithStyle = config.venues.map((v, i) => ({
    ...v,
    ...(VENUE_STYLES[i] ?? VENUE_STYLES[VENUE_STYLES.length - 1]),
  }));

  return (
    <section id="venues" className="py-24 md:py-36 px-6" style={{ background: '#FFFDF5' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="section-label mb-5">The Venues</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal mb-4">
            Where We Celebrate
          </h2>
          <p className="font-serif italic text-gold-dark text-base md:text-lg">{config.city}, {config.state}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {venuesWithStyle.map((venue, i) => (
            <VenueCard key={venue.label + i} venue={venue} index={i} />
          ))}
        </div>

        {/* Map */}
       

        {/* Map label */}
        {/* <motion.div
          className="flex items-center justify-center gap-2 mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <MapPin size={11} style={{ color: '#7C5A1E' }} />
          <p className="text-xs font-sans font-light tracking-wide" style={{ color: '#7C5A1E' }}>
            Taj Fisherman's Cove Resort &amp; Spa · Covelong Beach, Mahabalipuram
          </p>
        </motion.div> */}
      </div>
    </section>
  );
}
