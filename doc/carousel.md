import React, { useEffect, useRef, useState } from "react";

// Extracted images array for cleaner markup
const images =[
  "https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp",
  "https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp",
  "https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp",
  "https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp",
  "https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp",
  "https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp",
  "https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp",
];

export default function AutoCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Stop scrolling if the user is hovering over the carousel
    if (isHovered) return;

    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        // Get the width of the first item to know exactly how much to scroll
        const itemWidth = carouselRef.current.children[0]?.clientWidth || 256; 

        // Check if we've reached the end of the carousel
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          // Smooth rewind to the beginning
          carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          // Scroll forward by one item
          carouselRef.current.scrollBy({ left: itemWidth, behavior: "smooth" });
        }
      }
    }, 3000); // Adjust time here (3000ms = 3 seconds per slide)

    return () => clearInterval(interval);
  },[isHovered]);

  return (
    <div 
      className="relative w-full max-w-5xl mx-auto py-8 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Edge Gradients for modern UI fade effect */}
      <div className="absolute top-0 left-0 z-10 w-24 h-full bg-gradient-to-r from-base-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute top-0 right-0 z-10 w-24 h-full bg-gradient-to-l from-base-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* 
        Scroll Container 
        Note: [&::-webkit-scrollbar]:hidden and [scrollbar-width:none] hides the ugly native scrollbars 
      */}
      <div
        ref={carouselRef}
        className="carousel carousel-center w-full p-4 space-x-6 rounded-box shadow-2xl bg-base-200[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        style={{ scrollBehavior: "smooth" }}
      >
        {images.map((src, index) => (
          <div 
            key={index} 
            className="carousel-item relative overflow-hidden rounded-box group/item cursor-pointer shadow-md"
          >
            {/* Image with zoom transition */}
            <img
              src={src}
              alt={`Burger variation ${index + 1}`}
              className="w-64 h-80 object-cover transition-transform duration-700 ease-in-out group-hover/item:scale-110"
            />
            
            {/* Hover Content Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover/item:bg-black/40 transition-colors duration-500 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover/item:opacity-100 transition-all duration-500 font-semibold tracking-wider translate-y-4 group-hover/item:translate-y-0">
                View Tasty Burger
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Floating Pause Indicator (Only shows on hover) */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-2 bg-base-300/80 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:-translate-y-4 pointer-events-none shadow-lg z-20">
        <span className="text-xs font-semibold text-base-content tracking-widest uppercase">
          Paused
        </span>
      </div>
    </div>
  );
}