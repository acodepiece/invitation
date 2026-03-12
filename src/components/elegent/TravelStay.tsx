import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Plane } from 'lucide-react';
import textureImg from '../../assets/texture3.jpg';
import { useWedding } from '../../context/WeddingContext';
import type { HotelConfig } from '../../weddingConfig';

function HotelCard({ hotel, index }: { hotel: HotelConfig; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="relative p-8 overflow-hidden flex flex-col"
      style={{
        background: 'linear-gradient(135deg, rgba(212,175,55,0.06) 0%, rgba(212,175,55,0.02) 100%)',
        border: '1px solid rgba(212,175,55,0.15)',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.9, ease: 'easeOut' }}
    >
      {/* Corner accents */}
      <div className="absolute top-4 right-4 w-6 h-6">
        <div className="absolute top-0 right-0 w-full h-px bg-gold opacity-30" />
        <div className="absolute top-0 right-0 h-full w-px bg-gold opacity-30" />
      </div>
      <div className="absolute bottom-4 left-4 w-6 h-6">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gold opacity-30" />
        <div className="absolute bottom-0 left-0 h-full w-px bg-gold opacity-30" />
      </div>

      {/* Tag */}
      <p
        className="text-xs tracking-ultra uppercase font-sans font-light mb-4"
        style={{ color: '#7C5A1E' }}
      >
        {hotel.tag}
      </p>

      <h3 className="font-serif text-charcoal text-lg font-light mb-3 leading-snug">
        {hotel.name}
      </h3>

      <div className="flex items-center gap-2 mb-4">
        <MapPin size={11} className="text-gold opacity-60 flex-shrink-0" />
        <p className="text-xs font-sans font-light text-charcoal-light tracking-wide">
          {hotel.location}
        </p>
      </div>

      <div className="h-px w-8 bg-gold opacity-25 mb-4" />

      <p className="text-xs font-sans font-light leading-relaxed text-charcoal-light flex-1">
        {hotel.note}
      </p>
    </motion.div>
  );
}

export default function TravelStay() {
  const { config } = useWedding();
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });
  const travelRef = useRef(null);
  const travelInView = useInView(travelRef, { once: true, margin: '-60px' });

  return (
    <section
      id="travel"
      className="py-24 md:py-36 px-6"
      style={{
        backgroundImage: `url(${textureImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          {/* <p className="text-xs tracking-extreme uppercase font-sans font-light mb-5" style={{ color: '#7C5A1E' }}>Getting There &amp; Staying</p> */}
          <p className="section-label mb-5">Getting There &amp; Staying</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light mb-4" style={{ color: '#2E211A' }}>
            Travel &amp; Accommodation
          </h2>
          <p className="font-serif italic text-base md:text-lg" style={{ color: '#5A453A' }}>{config.city}, {config.state}</p>
        </motion.div>

        {/* Hotel cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {config.hotels.map((hotel, i) => (
            <HotelCard key={hotel.name + i} hotel={hotel} index={i} />
          ))}
        </div>

        {/* Travel note */}
        <motion.div
          ref={travelRef}
          className="relative p-10 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(212,175,55,0.07) 0%, rgba(212,175,55,0.02) 100%)',
            border: '1px solid rgba(212,175,55,0.15)',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={travelInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          {/* Corner accents */}
          <div className="absolute top-4 right-4 w-8 h-8">
            <div className="absolute top-0 right-0 w-full h-px bg-gold opacity-30" />
            <div className="absolute top-0 right-0 h-full w-px bg-gold opacity-30" />
          </div>
          <div className="absolute bottom-4 left-4 w-8 h-8">
            <div className="absolute bottom-0 left-0 w-full h-px bg-gold opacity-30" />
            <div className="absolute bottom-0 left-0 h-full w-px bg-gold opacity-30" />
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-8">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full" style={{
              background: 'linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))',
              border: '1px solid rgba(212,175,55,0.35)',
            }}>
              <Plane size={18} className="text-gold" />
            </div>

            <div>
              <p className="text-xs tracking-ultra uppercase font-sans font-light mb-3" style={{ color: '#7C5A1E' }}>
                Nearest Airports
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="font-serif text-charcoal text-sm font-light min-w-[3rem]">{config.airport.code}</span>
                  <div>
                    <p className="font-sans font-light text-sm text-charcoal leading-tight">{config.airport.name}</p>
                    <p className="text-xs font-sans font-light text-charcoal-light mt-0.5">{config.airport.distanceNote}</p>
                  </div>
                </div>
              </div>
              <div className="h-px w-8 bg-gold opacity-25 my-5" />
              <p className="font-serif italic text-xs" style={{ color: 'rgba(80,60,40,0.80)' }}>
                {config.airport.shuttleNote}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
