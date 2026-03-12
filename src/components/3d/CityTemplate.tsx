import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import templeBg from '../../assets/temple.jpg';
import Hero from './Hero';
import Blessings from './Blessings';
import Venues from './Venues';
import Timeline from './Timeline';
import Story from './Story';
import Accommodation from './Accommodation';
import DressCode from './DressCode';
import Footer from './Footer';

interface VenueItem {
  label: string;
  name: string;
  location: string;
  note?: string;
  mapLink?: string;
}

interface TimelineEvent {
  time: string;
  title: string;
  subtitle?: string;
}

interface HotelItem {
  name: string;
  location: string;
  tag?: string;
  note?: string;
}

interface CityTemplateProps {
  // Hero
  coupleName1?: string;
  coupleName2?: string;
  heroSubtitle?: string;
  heroBackgroundImage?: string;

  // Blessings
  ganeshMantra?: string;
  withBlessingsOf?: string;
  brideParents?: string;
  groomParents?: string;
  brideName?: string;
  groomName?: string;

  // Venues
  venues?: VenueItem[];

  // Timeline / Programme
  timelineEvents?: TimelineEvent[];
  weddingDate?: string;

  // Story
  storyTitle?: string;
  storyDescription?: string;
  storyImageSrc?: string;

  // Accommodation
  hotels?: HotelItem[];
  airportCode?: string;
  airportName?: string;
  airportDistanceNote?: string;
  airportShuttleNote?: string;

  // Dress Code
  dressCodeLadies?: string[];
  dressCodeGents?: string[];
  dressCodeColors?: string[];
  dressCodePaletteNote?: string;

  // Footer
  hashtag?: string;
  footerTagline?: string;
}

export default function CityTemplate({
  // Hero
  coupleName1 = "SIDDHARTH",
  coupleName2 = "ANJALI",
  heroSubtitle = "Siddharth weds Anjali",
  heroBackgroundImage = templeBg,

  // Blessings
  ganeshMantra = "ॐ श्री गणेशाय नम",
  withBlessingsOf = "With the blessings of",
  brideParents = "",
  groomParents = "",
  brideName = "",
  groomName = "",

  // Venues
  venues,

  // Timeline
  timelineEvents,
  weddingDate,

  // Story
  storyTitle = "meet the<br/>bride and groom",
  storyDescription = "We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.",
  storyImageSrc,

  // Accommodation
  hotels,
  airportCode,
  airportName,
  airportDistanceNote,
  airportShuttleNote,

  // Dress Code
  dressCodeLadies,
  dressCodeGents,
  dressCodeColors,
  dressCodePaletteNote,

  // Footer
  hashtag,
  footerTagline,
}: CityTemplateProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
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

  const showDressCode = (dressCodeLadies?.filter(Boolean).length ?? 0) > 0
    || (dressCodeGents?.filter(Boolean).length ?? 0) > 0;

  const showAccommodation = (hotels?.length ?? 0) > 0 || airportCode || airportName;

  return (
    <div className="min-h-screen font-sans selection:bg-stone-300 selection:text-stone-900" style={{ backgroundColor: '#FCF8F2' }}>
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
      />
      {venues && venues.length > 0 && (
        <Venues venues={venues} sectionTitle="Our Venues" />
      )}
      {timelineEvents && timelineEvents.length > 0 && (
        <Timeline events={timelineEvents} weddingDate={weddingDate} sectionTitle="The Programme" />
      )}
      <Story
        title={storyTitle}
        description={storyDescription}
        imageSrc={storyImageSrc}
      />
      {showAccommodation && (
        <Accommodation
          hotels={hotels}
          airportCode={airportCode}
          airportName={airportName}
          airportDistanceNote={airportDistanceNote}
          airportShuttleNote={airportShuttleNote}
        />
      )}
      {showDressCode && (
        <DressCode
          ladies={dressCodeLadies}
          gents={dressCodeGents}
          colors={dressCodeColors}
          paletteNote={dressCodePaletteNote}
        />
      )}
      <Footer
        groomName={groomName}
        brideName={brideName}
        tagline={footerTagline}
        hashtag={hashtag}
        weddingDate={weddingDate}
      />
    </div>
  );
}
