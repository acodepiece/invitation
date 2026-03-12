import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import img8 from '../../assets/img/_ (8).jpeg';
import img9 from '../../assets/img/_ (9).jpeg';
import img10 from '../../assets/img/_ (10).jpeg';
import img11 from '../../assets/img/_ (11).jpeg';
import img12 from '../../assets/img/_ (12).jpeg';
import img13 from '../../assets/img/_ (13).jpeg';
import img14 from '../../assets/img/_ (14).jpeg';
import img15 from '../../assets/img/_ (15).jpeg';
import img16 from '../../assets/img/_ (16).jpeg';
import imgVancouver from '../../assets/img/Best Places for a Wedding Photoshoot in Vancouver.jpeg';
import imgMinimal from '../../assets/img/minimal-timeless.jpeg';
import imgPreWed from '../../assets/img/Pre-Wedding.jpeg';

const ALL_IMAGES = [
  img8, img9, img10, img11, img12, img13,
  img14, img15, img16, imgVancouver, imgMinimal, imgPreWed,
];

const LABELS = [
  'The Proposal', 'Coorg Estates', 'Golden Hour', 'Backwaters',
  'Jasmine & Silk', 'Shore at Dusk', 'Heritage Walk', 'Chennai Beginnings',
  'First Light', 'Mahabalipuram', 'Under the Stars', 'Pre-Wedding',
];

export default function Gallery() {
  const titleRef = useRef(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    if (isHovered) return;

    const scrollInterval = setInterval(() => {
      const { scrollLeft, scrollWidth, clientWidth } = carousel;
      const itemWidth = carousel.children[0]?.clientWidth || 340;

      console.log('Scrolling:', { scrollLeft, scrollWidth, clientWidth, itemWidth });

      if (scrollLeft + clientWidth >= scrollWidth - 50) {
        console.log('Rewinding to start');
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        console.log('Scrolling forward');
        carousel.scrollBy({ left: itemWidth + 24, behavior: 'smooth' });
      }
    }, 2500);

    return () => clearInterval(scrollInterval);
  }, [isHovered]);

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-36 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FCF8F2 0%, #F9F3EA 100%)' }}
    >
      {/* Ambient top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-40 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(215,181,56,0.07) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="section-label mb-5">Our Story</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal mb-2">
            Moments Together
          </h2>
          {/* Ornate three-part rule */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-10 md:w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(215,181,56,0.5))' }} />
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="1.5" fill="rgba(215,181,56,0.7)" />
              <path d="M9 2v4M9 12v4M2 9h4M12 9h4" stroke="rgba(215,181,56,0.45)" strokeWidth="0.8" strokeLinecap="round" />
              <path d="M4.2 4.2l2.8 2.8M10.9 10.9l2.9 2.9M13.8 4.2l-2.9 2.9M7.1 10.9l-2.9 2.9" stroke="rgba(215,181,56,0.3)" strokeWidth="0.6" strokeLinecap="round" />
            </svg>
            <div className="h-px w-10 md:w-16" style={{ background: 'linear-gradient(90deg, rgba(215,181,56,0.5), transparent)' }} />
          </div>
        </motion.div>

        {/* Carousel Container */}
        <div
          className="relative w-full group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Edge Gradients */}
          <div className="absolute top-0 left-0 z-10 w-32 h-full bg-gradient-to-r from-[#FCF8F2] to-transparent opacity-80 pointer-events-none rounded-l-2xl" />
          <div className="absolute top-0 right-0 z-10 w-32 h-full bg-gradient-to-l from-[#FCF8F2] to-transparent opacity-80 pointer-events-none rounded-r-2xl" />

          {/* Scroll Container */}
          <div
            ref={carouselRef}
            className="flex overflow-x-auto gap-6 py-8 px-4 scrollbar-hide"
            style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {ALL_IMAGES.map((src, index) => (
              <div
                key={index}
                className="flex-shrink-0 relative overflow-hidden rounded-2xl group/item cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
                style={{ width: '320px', height: '420px' }}
              >
                {/* Image with zoom transition */}
                <img
                  src={src}
                  alt={LABELS[index]}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/item:scale-110"
                />

                {/* Soft bottom vignette */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90"
                />

                {/* Gold shimmer on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(135deg, rgba(215,181,56,0.15) 0%, transparent 50%)' }}
                />

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 px-5 py-4">
                  <p className="font-serif italic text-white text-sm md:text-base font-light tracking-wide">
                    {LABELS[index]}
                  </p>
                </div>

                {/* Corner accent — top-left */}
                <div className="absolute top-3 left-3 w-6 h-6 opacity-50 group-hover/item:opacity-90 transition-opacity duration-400">
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-[rgba(215,181,56,0.8)]" />
                  <div className="absolute top-0 left-0 h-full w-0.5 bg-[rgba(215,181,56,0.8)]" />
                </div>
              </div>
            ))}
          </div>

          {/* Pause Indicator */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-2 bg-[rgba(215,181,56,0.15)] backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:-translate-y-2 pointer-events-none shadow-lg z-20">
            <span className="text-xs font-semibold text-[#5A453A] tracking-widest uppercase">
              Paused
            </span>
          </div>
        </div>

        {/* Quote */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p className="font-serif italic text-sm font-light" style={{ color: 'rgba(90,69,58,0.6)' }}>
            "Together, they are the kolam that adorns life's threshold."
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, rgba(215,181,56,0.3))' }} />
            <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(215,181,56,0.4)' }} />
            <div className="h-px w-8" style={{ background: 'linear-gradient(90deg, rgba(215,181,56,0.3), transparent)' }} />
          </div>
        </motion.div>
      </div>

      {/* Hide scrollbar utility */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
