import FadeUp from './FadeUp';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface ParallaxImageProps {
  src: string;
}

interface StoryProps {
  title?: string;
  description?: string;
  imageSrc?: string;
}

const ParallaxImage = ({ src }: ParallaxImageProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className="w-full h-[60vh] overflow-hidden rounded-2xl relative">
      <motion.img 
        style={{ y }} 
        src={src} 
        className="absolute inset-0 w-full h-[130%] object-cover -top-[15%]" 
        alt="Couple story"
      />
    </div>
  );
};

export default function Story({
  title = "meet the<br/>bride and groom",
  description = "We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving.",
  imageSrc = "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1000&auto=format&fit=crop"
}: StoryProps) {
  return (
    <section className="py-32 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <FadeUp>
          <h2 className="font-serif text-5xl mb-6" dangerouslySetInnerHTML={{ __html: title }} />
          <p className="text-stone-600 leading-relaxed text-lg mb-6">
            {description}
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <ParallaxImage src={imageSrc} />
        </FadeUp>
      </div>
    </section>
  );
}
