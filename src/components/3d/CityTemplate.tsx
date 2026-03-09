import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Hero from './Hero';
import Blessings from './Blessings';
import Events from './Events';
import Story from './Story';
import Info from './Info';

interface CityTemplateProps {
  // Hero props
  coupleName1?: string;
  coupleName2?: string;
  heroSubtitle?: string;
  heroBackgroundImage?: string;
  
  // Blessings props
  ganeshMantra?: string;
  withBlessingsOf?: string;
  brideParents?: string;
  groomParents?: string;
  brideName?: string;
  groomName?: string;
  brideMother?: string;
  brideFather?: string;
  
  // Events props
  events?: Array<{
    title: string;
    date: string;
    venue: string;
    time: string;
    mapLink: string;
  }>;
  eventsSectionTitle?: string;
  
  // Story props
  storyTitle?: string;
  storyDescription?: string;
  storyImageSrc?: string;
  
  // Info props
  rsvpTitle?: string;
  rsvpDescription?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
  thingsToKnowTitle?: string;
  hashtag?: string;
  hashtagDescription?: string;
  weather?: string;
  weatherDescription?: string;
}

export default function CityTemplate({
  // Hero
  coupleName1 = "ABHISHEK",
  coupleName2 = "KANIKA",
  heroSubtitle = "City Template Replica",
  heroBackgroundImage = "https://images.unsplash.com/photo-1583089892943-e02e5bb98bc1?q=80&w=2000&auto=format&fit=crop",
  
  // Blessings
  ganeshMantra = "ॐ श्री गणेशाय नम",
  withBlessingsOf = "With the heavenly blessings of",
  brideParents = "Mrs. Reena & Mr. Rajiv Kapoor",
  groomParents = "Smt. Lata Devi & Sm. Kamal Kapoor",
  brideName = "Kanika",
  groomName = "Abhishek",
  brideMother = "Mrs. Shalini",
  brideFather = "Mr. Aakash Mittal",
  
  // Events
  events,
  eventsSectionTitle = "On the following events",
  
  // Story
  storyTitle = "meet the<br/>bride and groom",
  storyDescription = "We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving.",
  storyImageSrc = "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1000&auto=format&fit=crop",
  
  // Info
  rsvpTitle = "Please RSVP",
  rsvpDescription = "Kindly let us know if you'll be able to join us in our celebrations.",
  whatsappNumber = "1234567890",
  whatsappMessage = "Hello! I am RSVPing for the wedding!",
  thingsToKnowTitle = "Things to know",
  hashtag = "#abkan",
  hashtagDescription = "While posting photos on social media please use the hashtag",
  weather = "Weather",
  weatherDescription = "It will be mostly sunny with temperature reaching a pleasant 25°C. Light evening jackets are recommended."
}: CityTemplateProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    lenisRef.current = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      duration: 1.2,
    });

    const lenis = lenisRef.current;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-stone-300 selection:text-stone-900 bg-stone-50">
      <Hero 
        coupleName1={coupleName1}
        coupleName2={coupleName2}
        subtitle={heroSubtitle}
        backgroundImage={heroBackgroundImage}
      />
      <Blessings 
        ganeshMantra={ganeshMantra}
        withBlessingsOf={withBlessingsOf}
        brideParents={brideParents}
        groomParents={groomParents}
        brideName={brideName}
        groomName={groomName}
        brideMother={brideMother}
        brideFather={brideFather}
      />
      <Events 
        events={events}
        sectionTitle={eventsSectionTitle}
      />
      <Story 
        title={storyTitle}
        description={storyDescription}
        imageSrc={storyImageSrc}
      />
      <Info 
        rsvpTitle={rsvpTitle}
        rsvpDescription={rsvpDescription}
        whatsappNumber={whatsappNumber}
        whatsappMessage={whatsappMessage}
        thingsToKnowTitle={thingsToKnowTitle}
        hashtag={hashtag}
        hashtagDescription={hashtagDescription}
        weather={weather}
        weatherDescription={weatherDescription}
      />
    </div>
  );
}
