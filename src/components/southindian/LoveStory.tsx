import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useSouthIndianData } from './hooks/useSouthIndianData';
import KolamDivider from './KolamDivider';

export default function LoveStory() {
  const { loveStory } = useSouthIndianData();

  return (
    <section className="py-24 px-6" style={{ background: 'var(--si-bg-alt)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="text-xs uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
          >
            Our Journey
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Upright', serif",
              color: 'var(--si-cream)',
              fontSize: '2.5rem',
            }}
          >
            The Story So Far
          </h2>
        </div>

        <div className="flex flex-col gap-20">
          {loveStory.map((chapter, i) => (
            <StoryChapter key={i} chapter={chapter} reversed={i % 2 !== 0} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryChapter({
  chapter,
  reversed,
  index,
}: {
  chapter: { year: string; title: string; description: string };
  reversed: boolean;
  index: number;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}
    >
      {/* Parallax image */}
      <div
        className="w-full md:w-1/2 h-64 rounded-2xl overflow-hidden relative"
        style={{ border: '1px solid var(--si-border)' }}
      >
        <motion.div style={{ y }} className="absolute inset-0">
          <div
            className="w-full h-[130%] bg-cover bg-center"
            style={{
              backgroundImage: 'url(/images/IndianBackgroundIllustration.jpeg)',
              filter: 'sepia(0.2)',
            }}
          />
        </motion.div>
        {/* Year badge */}
        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold"
          style={{
            background: 'var(--si-accent)',
            color: 'var(--si-bg)',
            fontFamily: "'Gotu', sans-serif",
          }}
        >
          {chapter.year}
        </div>
      </div>

      {/* Text */}
      <div className="w-full md:w-1/2">
        <h3
          style={{
            fontFamily: "'Cormorant Upright', serif",
            color: 'var(--si-cream)',
            fontSize: '1.75rem',
          }}
          className="mb-3"
        >
          {chapter.title}
        </h3>
        <p
          style={{
            color: 'var(--si-cream)',
            opacity: 0.7,
            fontFamily: "'Gotu', sans-serif",
            lineHeight: 1.8,
          }}
        >
          {chapter.description}
        </p>
        <KolamDivider />
      </div>
    </motion.div>
  );
}
