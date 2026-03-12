import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWedding } from '../../context/WeddingContext';
import type { StoryConfig } from '../../weddingConfig';

function StoryCard({ story, index }: { story: StoryConfig; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`flex items-start gap-8 md:gap-16 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.9, ease: 'easeOut' }}
    >
      {/* Card */}
      <div
        className={`flex-1 relative p-8 md:p-10 overflow-hidden ${isLeft ? 'text-left' : 'text-right'}`}
        style={{
          background: 'linear-gradient(135deg, rgba(212,175,55,0.06) 0%, rgba(212,175,55,0.02) 100%)',
          border: '1px solid rgba(212,175,55,0.15)',
        }}
      >
        {/* Corner accents */}
        {isLeft ? (
          <>
            <div className="absolute top-4 left-4 w-6 h-6">
              <div className="absolute top-0 left-0 w-full h-px bg-gold opacity-40" />
              <div className="absolute top-0 left-0 h-full w-px bg-gold opacity-40" />
            </div>
            <div className="absolute bottom-4 right-4 w-6 h-6">
              <div className="absolute bottom-0 right-0 w-full h-px bg-gold opacity-40" />
              <div className="absolute bottom-0 right-0 h-full w-px bg-gold opacity-40" />
            </div>
          </>
        ) : (
          <>
            <div className="absolute top-4 right-4 w-6 h-6">
              <div className="absolute top-0 right-0 w-full h-px bg-gold opacity-40" />
              <div className="absolute top-0 right-0 h-full w-px bg-gold opacity-40" />
            </div>
            <div className="absolute bottom-4 left-4 w-6 h-6">
              <div className="absolute bottom-0 left-0 w-full h-px bg-gold opacity-40" />
              <div className="absolute bottom-0 left-0 h-full w-px bg-gold opacity-40" />
            </div>
          </>
        )}

        <p className="text-xs tracking-ultra uppercase font-sans font-light mb-3" style={{ color: '#7C5A1E' }}>
          {story.year}
        </p>
        <h3 className="font-serif text-charcoal text-xl md:text-2xl font-light mb-4 leading-snug">
          {story.title}
        </h3>
        <div className={`h-px w-8 bg-gold opacity-30 mb-4 ${isLeft ? '' : 'ml-auto'}`} />
        <p className="font-elegant font-light leading-relaxed text-charcoal-light" style={{ fontSize: '1rem' }}>
          {story.description}
        </p>
      </div>

      {/* Center icon */}
      <div className="flex-shrink-0 mt-6">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))',
            border: '1px solid rgba(212,175,55,0.35)',
          }}
        >
          <Heart size={14} className="text-gold" />
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export default function LoveStory() {
  const { config } = useWedding();
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  return (
    <section id="story" className="py-24 md:py-36 px-6" style={{ background: '#FCF8F2' }}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="section-label mb-5">Our Journey</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal mb-4">
            How We Found Each Other
          </h2>
          <p className="font-serif italic text-gold-dark text-base md:text-lg">A story written in shared moments</p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-[calc(50%-0.5px)] md:left-auto md:right-1/2 md:translate-x-[calc(100%+2rem)] top-0 bottom-0 w-px hidden md:block"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.25) 15%, rgba(212,175,55,0.25) 85%, transparent)' }}
            initial={{ scaleY: 0, transformOrigin: 'top' }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
          />

          <div className="space-y-10">
            {config.loveStory.map((story, i) => (
              <StoryCard key={story.title + i} story={story} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
