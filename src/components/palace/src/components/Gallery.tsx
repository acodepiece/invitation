import { useRef, useState, useEffect } from "react";
import { usePalaceData } from "../hooks/usePalaceData";
const CAROUSEL_IMAGES = [
  "/images/fKFg2vQEmI70QHKfOSr54pE7KQ4.jpeg",
  "/images/vXYo7Ef7EIsZJPtxuKuBSurXF4.jpeg",
  "/images/qHgHJGkX2jaNNoyQgK7oKCf8Kw.jpeg",
  "/images/tIzCBFSDpiJ9EVtGLkT7djLQPSA.jpeg",
  "/images/cY7IQeXj6h7Fgv6BdqdJep0Wog.jpeg",
  "/images/2dFaPNHiZWIx3VvP26NqORM2vMY.png",
];

export default function Gallery() {
  const data = usePalaceData();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) {
      console.log('Carousel ref not ready');
      return;
    }

    if (isHovered) {
      console.log('Carousel paused (hovered)');
      return;
    }

    console.log('Starting carousel auto-scroll');

    const scrollInterval = setInterval(() => {
      const { scrollLeft, scrollWidth, clientWidth } = carousel;
      const itemWidth = carousel.children[0]?.clientWidth || 300;

      console.log('Scroll:', { scrollLeft, scrollWidth, clientWidth, itemWidth });

      if (scrollLeft + clientWidth >= scrollWidth - 50) {
        console.log('Rewinding to start');
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        console.log('Scrolling forward by', itemWidth + 16);
        carousel.scrollBy({ left: itemWidth + 16, behavior: 'smooth' });
      }
    }, 2500);

    return () => {
      console.log('Clearing interval');
      clearInterval(scrollInterval);
    };
  }, [isHovered]);

  return (
    <div className="framer-1lew6c4" data-framer-name="Section 2" >
      
      <div
        data-framer-background-image-wrapper="true"
        style={{
          position: "absolute",
          borderRadius: "inherit",
          cornerShape: "inherit",
          top: "0",
          right: "0",
          bottom: "0",
          left: "0",
          
        }}
      >
        
        <img
          alt=""
          decoding="async"
          height="3716"
          sizes="(min-width: 1200px) min(100vw, 1500px), (min-width: 810px) and (max-width: 1199.98px) min(100vw, 1500px), (max-width: 809.98px) min(100vw, 1500px)"
          src="/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png"
          srcSet=""
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            borderRadius: "inherit",
            cornerShape: "inherit",
            objectPosition: "center",
            objectFit: "cover",
          }}
          width="1350"
        />
      </div>
      {/* Vintage Car Breaker */}
    <div className="car-breaker" style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", position: "relative", zIndex: 2 }}>
        <img
          src="/images/car.png"
          alt="Vintage car decoration"
          style={{ width: "70%", maxWidth: "700px", height: "auto", objectFit: "contain", animation: "slideFromLeft 2s ease-out forwards" }}
          className="car-img"
        />
      </div>
      {/* Gallery Section */}
      <div className="relative z-10 pt-4 pb-16 px-8">
        {/* Title */}
        <div className="text-center mb-12">
          <p
            className="text-[#FBEDE2] text-lg md:text-xl font-sans mb-2"
            style={{ fontFamily: '"Aboreto", sans-serif' }}
          >
            meet the
          </p>
          <h2
            className="text-[#FBEDE2] text-4xl md:text-6xl font-sans"
            style={{ fontFamily: '"Aboreto", sans-serif' }}
          >
            bride and groom
          </h2>
        </div>

     

        {/* Message */}
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <p className="text-[#FBEDE2] text-base md:text-lg leading-relaxed">
            We are both so delighted that you are able to join us in celebrating
            what we hope will be one of the happiest days of our lives. The
            affection shown to us by so many people since our roka has been
            incredibly moving, and has touched us both deeply. We would like to
            take this opportunity to thank everyone most sincerely for their
            kindness. We are looking forward to see you at the wedding.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative w-full max-w-4xl mx-auto group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Edge Gradients */}
          <div className="gallery-edge-left absolute top-0 left-0 z-10 w-24 h-full bg-gradient-to-r from-[#1a0b0c] to-transparent opacity-90 pointer-events-none rounded-l-2xl" />
          <div className="gallery-edge-right absolute top-0 right-0 z-10 w-24 h-full bg-gradient-to-l from-[#1a0b0c] to-transparent opacity-90 pointer-events-none rounded-r-2xl" />

          {/* Scroll Container */}
          <div
            ref={carouselRef}
            className="flex overflow-x-auto gap-4 py-4 px-2 scrollbar-hide"
            style={{
              scrollBehavior: "smooth",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              overflowX: "auto",
              overflowY: "hidden"
            }}
          >
            {CAROUSEL_IMAGES.map((src, index) => (
              <div
                key={index}
                className="flex-shrink-0 relative overflow-hidden rounded-2xl group/item cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
                style={{ width: "clamp(220px, 72vw, 320px)", height: "auto", aspectRatio: "4/5" }}
              >
                {/* Image with zoom transition */}
                <img
                  src={src}
                  alt={`Wedding moment ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/item:scale-110"
                />

                {/* Soft overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                {/* Gold shimmer on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(135deg, rgba(215,181,56,0.15) 0%, transparent 50%)" }}
                />

                {/* Corner accent */}
                <div className="absolute top-3 left-3 w-5 h-5 opacity-50 group-hover/item:opacity-90 transition-opacity duration-400">
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-[rgba(215,181,56,0.8)]" />
                  <div className="absolute top-0 left-0 h-full w-0.5 bg-[rgba(215,181,56,0.8)]" />
                </div>
              </div>
            ))}
          </div>

          {/* Pause Indicator */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-2 bg-[rgba(215,181,56,0.15)] backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:-translate-y-2 pointer-events-none shadow-lg z-20">
            <span className="text-xs font-semibold text-[#FBEDE2] tracking-widest uppercase">
              Paused
            </span>
          </div>
        </div>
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
        .car-breaker { top: -20rem; margin-bottom: -18rem; }
        @media (max-width: 809.98px) {
          .car-breaker { top: -10rem; margin-bottom: -4rem;}
          .car-img { width: 99% !important; max-width: 100% !important; }
        }
        @keyframes slideFromLeft {
          0% {
            transform: translateX(-120%);
            opacity: 0;
          }
          100% {
            transform: translateX(0%);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
