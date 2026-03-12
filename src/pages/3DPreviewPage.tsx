import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CityTemplate } from '../components/3d';
import templeBg from '../assets/temple.jpg';
import { useWedding } from '../context/WeddingContext';
import coupleImg from "../assets/img/_ (8).jpeg";

export default function _3DPreviewPage() {
  const navigate = useNavigate();
  const { config } = useWedding();

  const groomFirst = config.groom.split(' ')[0] || 'GROOM';
  const brideFirst = config.bride.split(' ')[0] || 'BRIDE';

  // Format wedding date for display
  const weddingDateDisplay = config.date
    ? new Date(config.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : undefined;

  // Transform venues
  const venues = config.venues.map((v) => ({
    label: v.label,
    name: v.name,
    location: v.location,
    note: v.note || undefined,
    mapLink: '#',
  }));

  // Transform timeline
  const timelineEvents = config.timeline.map((e) => ({
    time: e.time,
    title: e.title,
    subtitle: e.subtitle || undefined,
  }));

  // Transform hotels
  const hotels = config.hotels.map((h) => ({
    name: h.name,
    location: h.location,
    tag: h.tag || undefined,
    note: h.note || undefined,
  }));

  const hashtag = `#${groomFirst.toLowerCase()}${brideFirst.toLowerCase()}`;

  return (
    <div className="relative">
      {/* Back Button */}
      <button
        onClick={() => navigate('/form')}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 bg-stone-900/90 text-stone-50 rounded-full shadow-lg hover:bg-stone-800 transition-all backdrop-blur-sm"
        style={{ fontFamily: '"Montserrat", sans-serif' }}
      >
        <ArrowLeft size={16} />
        <span className="text-xs uppercase tracking-widest">Back to Editor</span>
      </button>

      <CityTemplate
        // Hero
        coupleName1={groomFirst.toUpperCase()}
        coupleName2={brideFirst.toUpperCase()}
        heroSubtitle={`${config.groom} weds ${config.bride}`}
        heroBackgroundImage={templeBg}

        // Blessings
        ganeshMantra="ॐ श्री गणेशाय नम"
        withBlessingsOf={config.groomFamilyBlessing || "With the blessings of"}
        groomParents={config.groomParents || "Groom's Parents"}
        brideParents={config.brideParents || "Bride's Parents"}
        groomName={config.groom}
        brideName={config.bride}

        // Venues
        venues={venues.length > 0 ? venues : undefined}

        // Timeline
        timelineEvents={timelineEvents.length > 0 ? timelineEvents : undefined}
        weddingDate={weddingDateDisplay}

        // Story
        storyTitle={`meet the<br/>bride and groom`}
        storyDescription={config.loveStory[0]?.description || "We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives."}
        storyImageSrc={coupleImg}

        // Accommodation
        hotels={hotels.length > 0 ? hotels : undefined}
        airportCode={config.airport.code || undefined}
        airportName={config.airport.name || undefined}
        airportDistanceNote={config.airport.distanceNote || undefined}
        airportShuttleNote={config.airport.shuttleNote || undefined}

        // Dress Code
        dressCodeLadies={config.dresscode.ladies}
        dressCodeGents={config.dresscode.gents}
        dressCodeColors={config.dresscode.colors}
        dressCodePaletteNote={config.dresscode.paletteNote || undefined}

        // Footer
        hashtag={hashtag}
        footerTagline={config.footer.tagline || "Made with love, for our loved ones"}
      />
    </div>
  );
}
