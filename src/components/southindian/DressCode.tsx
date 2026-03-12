import { motion } from 'framer-motion';
import { useSouthIndianData } from './hooks/useSouthIndianData';

export default function DressCode() {
  const { dresscode } = useSouthIndianData();

  return (
    <section className="py-24 px-6" style={{ background: 'var(--si-bg)' }}>
      <div className="max-w-3xl mx-auto text-center">
        <p
          className="text-xs uppercase tracking-[0.35em] mb-3"
          style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
        >
          Attire
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Upright', serif",
            color: 'var(--si-cream)',
            fontSize: '2.5rem',
          }}
          className="mb-12"
        >
          Dress Code
        </h2>

        {/* Colour swatches */}
        {dresscode.colors.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center gap-3 flex-wrap mb-10"
          >
            {dresscode.colors.map((color) => (
              <span
                key={color}
                className="px-4 py-2 rounded-full text-xs uppercase tracking-wide"
                style={{
                  border: '1px solid var(--si-secondary)',
                  color: 'var(--si-secondary)',
                  fontFamily: "'Gotu', sans-serif",
                }}
              >
                {color}
              </span>
            ))}
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
          <div>
            <h3
              className="text-sm uppercase tracking-widest mb-4"
              style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
            >
              Ladies
            </h3>
            <ul className="flex flex-col gap-2">
              {dresscode.ladies.map((item, i) => (
                <li
                  key={i}
                  className="text-sm flex gap-3 items-start"
                  style={{
                    color: 'var(--si-cream)',
                    opacity: 0.8,
                    fontFamily: "'Gotu', sans-serif",
                  }}
                >
                  <span style={{ color: 'var(--si-secondary)' }}>✦</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3
              className="text-sm uppercase tracking-widest mb-4"
              style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
            >
              Gentlemen
            </h3>
            <ul className="flex flex-col gap-2">
              {dresscode.gents.map((item, i) => (
                <li
                  key={i}
                  className="text-sm flex gap-3 items-start"
                  style={{
                    color: 'var(--si-cream)',
                    opacity: 0.8,
                    fontFamily: "'Gotu', sans-serif",
                  }}
                >
                  <span style={{ color: 'var(--si-secondary)' }}>✦</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {dresscode.paletteNote && (
          <p
            className="mt-8 text-xs italic"
            style={{
              color: 'var(--si-cream)',
              opacity: 0.5,
              fontFamily: "'Gotu', sans-serif",
            }}
          >
            {dresscode.paletteNote}
          </p>
        )}
      </div>
    </section>
  );
}
