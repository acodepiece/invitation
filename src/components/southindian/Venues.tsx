import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useSouthIndianData } from './hooks/useSouthIndianData';
import type { VenueConfig } from '../../../weddingConfig';

// Banana leaf card colours — cycles for more than 2 venues
const CARD_ACCENTS = [
  { border: 'rgba(212,175,55,0.25)', glow: 'rgba(212,175,55,0.08)', strip: 'var(--si-leaf-green)' },
  { border: 'rgba(200,144,42,0.25)', glow: 'rgba(200,144,42,0.08)', strip: 'var(--si-secondary)' },
  { border: 'rgba(45,106,79,0.35)',  glow: 'rgba(45,106,79,0.08)',  strip: 'var(--si-accent)' },
];

function VenueCard({ venue, accent, index }: { venue: VenueConfig; accent: typeof CARD_ACCENTS[number]; index: number }) {
  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl group"
      style={{
        background: 'var(--si-card-bg)',
        border: `1px solid ${accent.border}`,
        boxShadow: `0 4px 24px ${accent.glow}`,
      }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.15, duration: 0.8 }}
      whileHover={{ y: -4, boxShadow: `0 12px 36px ${accent.glow}` }}
    >
      {/* Banana leaf top strip */}
      <div className="h-1.5 w-full" style={{ background: accent.strip }} />

      {/* Inner glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 70% 50% at 20% 20%, ${accent.glow}, transparent 70%)` }}
      />

      {/* Corner accent lines */}
      <div className="absolute top-4 right-4 w-7 h-7 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-px" style={{ background: accent.strip, opacity: 0.6 }} />
        <div className="absolute top-0 right-0 h-full w-px" style={{ background: accent.strip, opacity: 0.6 }} />
      </div>
      <div className="absolute bottom-4 left-4 w-7 h-7 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: accent.strip, opacity: 0.6 }} />
        <div className="absolute bottom-0 left-0 h-full w-px" style={{ background: accent.strip, opacity: 0.6 }} />
      </div>

      <div className="p-8">
        {/* Label */}
        <p
          className="text-xs uppercase tracking-[0.35em] mb-3"
          style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
        >
          {venue.label}
        </p>

        {/* Name */}
        <h3
          className="mb-3 leading-snug"
          style={{
            fontFamily: "'Cormorant Upright', serif",
            color: 'var(--si-cream)',
            fontSize: '1.6rem',
          }}
        >
          {venue.name}
        </h3>

        {/* Location */}
        <div className="flex items-start gap-2 mb-4">
          <MapPin size={12} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--si-secondary)' }} />
          <p
            className="text-xs leading-relaxed"
            style={{ color: 'var(--si-cream)', opacity: 0.6, fontFamily: "'Gotu', sans-serif" }}
          >
            {venue.location}
          </p>
        </div>

        {/* Divider */}
        <div className="h-px w-8 mb-4" style={{ background: 'var(--si-secondary)', opacity: 0.4 }} />

        {/* Note */}
        {venue.note && (
          <p
            className="text-sm leading-relaxed"
            style={{ color: 'var(--si-cream)', opacity: 0.65, fontFamily: "'Gotu', sans-serif" }}
          >
            {venue.note}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Venues() {
  const { venues, weddingCity, weddingState } = useSouthIndianData();

  return (
    <section className="py-24 px-6" style={{ background: 'var(--si-bg)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
          >
            The Venues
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
            Where We Celebrate
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm italic"
            style={{ color: 'var(--si-cream)', fontFamily: "'Cormorant Upright', serif" }}
          >
            {weddingCity}, {weddingState}
          </motion.p>
        </div>

        {/* Cards */}
        <div className={`grid grid-cols-1 gap-6 ${venues.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {venues.map((venue, i) => (
            <VenueCard
              key={venue.label + i}
              venue={venue}
              accent={CARD_ACCENTS[i % CARD_ACCENTS.length]}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
