import { motion } from 'framer-motion';
import { useSouthIndianData } from './hooks/useSouthIndianData';

export default function EventCards() {
  const { events, subEventsDays } = useSouthIndianData();

  return (
    <section className="py-24 px-6" style={{ background: 'var(--si-bg)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
          >
            Join Us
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
            The Celebrations
          </motion.h2>
          {subEventsDays && (
            <p
              className="mt-3 text-sm"
              style={{
                color: 'var(--si-cream)',
                opacity: 0.6,
                fontFamily: "'Gotu', sans-serif",
              }}
            >
              {subEventsDays}
            </p>
          )}
        </div>

        {/* Event cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'var(--si-card-bg)',
                border: '1px solid var(--si-border)',
              }}
            >
              {/* Banana leaf green strip */}
              <div className="h-2" style={{ background: 'var(--si-leaf-green)' }} />

              <div className="p-6 text-center">
                <p
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
                >
                  {event.day}
                </p>
                <h3
                  style={{
                    fontFamily: "'Cormorant Upright', serif",
                    color: 'var(--si-cream)',
                    fontSize: '1.75rem',
                    lineHeight: 1.2,
                  }}
                >
                  {event.name}
                </h3>
                {event.description && (
                  <p
                    className="my-3 text-sm"
                    style={{
                      color: 'var(--si-cream)',
                      opacity: 0.7,
                      fontFamily: "'Gotu', sans-serif",
                    }}
                  >
                    {event.description}
                  </p>
                )}
                <div
                  className="flex flex-col gap-1 text-xs"
                  style={{ color: 'var(--si-secondary)', fontFamily: "'Gotu', sans-serif" }}
                >
                  <span>{event.date}</span>
                  <span>{event.time}</span>
                  <span style={{ opacity: 0.7 }}>{event.venue}</span>
                </div>
                {event.mapUrl && (
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-xs uppercase tracking-widest px-4 py-2 rounded-full transition-opacity hover:opacity-70"
                    style={{
                      border: '1px solid var(--si-secondary)',
                      color: 'var(--si-secondary)',
                      fontFamily: "'Gotu', sans-serif",
                    }}
                  >
                    View Map
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
