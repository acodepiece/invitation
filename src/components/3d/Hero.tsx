import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import bg from "../../assets/palace.jpg";
interface HeroProps {
  coupleName1?: string;
  coupleName2?: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function Hero({
  coupleName1 = "ABHISHEK",
  coupleName2 = "KANIKA",
  subtitle = "City Template Replica",
  backgroundImage = bg
}: HeroProps) {
  const ref = useRef(null);

  // Parallax Logic
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Moves the background image 30% downwards as the user scrolls
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div ref={ref} className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center">
      {/* Parallax Background Image */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Palace Background"
          className="w-full h-[120%] object-cover opacity-60"
        />
      </motion.div>

      {/* Foreground Text */}
      <div className="relative z-10 text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="uppercase tracking-[0.3em] text-sm mb-6 text-stone-800"
        >
          {subtitle}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-6xl md:text-8xl text-stone-900"
        >
          {coupleName1} <br/> <span className="text-4xl md:text-6xl italic text-stone-600">weds</span> <br/> {coupleName2}
        </motion.h1>
      </div>
    </div>
  );
}
