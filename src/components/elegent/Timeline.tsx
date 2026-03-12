import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, Calendar, Heart } from 'lucide-react';
import textureImg from '../../assets/texture3.jpg';
import { useWedding } from '../../context/WeddingContext';

const ICONS = [Clock, Heart, Calendar, Calendar, Clock, Heart, Calendar];


export default function Timeline() {
  const { config } = useWedding();
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  return (
    <section
      id="timeline"
      className="py-24 md:py-36 px-6"
      style={{
        backgroundImage: `url(${textureImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          {/* <p className="text-xs tracking-extreme uppercase font-sans font-light mb-5" style={{ color: '#7C5A1E' }}>Order of the Day</p> */}
          <p className="section-label mb-5">Order of the Day</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light mb-4" style={{ color: '#2E211A' }}>
            The Programme
          </h2>
          <p className="font-serif italic text-base md:text-lg" style={{ color: '#5A453A' }}>
            {new Date(config.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </motion.div>

        <div className="relative max-w-lg mx-auto">
          {/* Center line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.3) 15%, rgba(212,175,55,0.3) 85%, transparent)' }}
            initial={{ scaleY: 0, transformOrigin: 'top' }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
          />

          <div className="space-y-10">
            {config.timeline.map((event, i) => {
              const Icon = ICONS[i % ICONS.length];
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={event.title}
                  className={`flex items-center gap-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.12, duration: 0.8, ease: 'easeOut' }}
                >
                  <div className={`flex-1 ${isLeft ? 'text-right' : 'text-left'}`}>
                    <p className="text-xs tracking-ultra font-sans font-light mb-1" style={{ color: '#7C5A1E' }}>{event.time}</p>
                    <p className="font-serif text-charcoal text-base font-light">{event.title}</p>
                    <p className="text-xs font-sans font-light text-charcoal-light mt-0.5 leading-relaxed">{event.subtitle}</p>
                  </div>

                  {/* Center dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        background: 'linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))',
                        border: '1px solid rgba(212,175,55,0.35)',
                      }}
                    >
                      <Icon size={12} className="text-gold" />
                    </div>
                  </div>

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
