import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CityTemplate } from '../components/3d';
import { useWedding } from '../context/WeddingContext';

export default function _3DPreviewPage() {
  const navigate = useNavigate();
  const { config } = useWedding();

  // Transform wedding config into City template props
  const coupleNames = config.groom.split(' ');
  const groomName1 = coupleNames[0] || 'GROOM';
  
  const brideNames = config.bride.split(' ');
  const brideName1 = brideNames[0] || 'BRIDE';

  // Transform timeline events to City template format
  const events = config.timeline.map((event) => ({
    title: event.title,
    date: config.date,
    venue: config.venues[0]?.name || 'Venue TBD',
    time: event.time,
    mapLink: '#',
  }));

  return (
    <div className="relative">
      {/* Back Button - Fixed Position */}
      <button
        onClick={() => navigate('/form')}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 bg-stone-900/90 text-stone-50 rounded-full shadow-lg hover:bg-stone-800 transition-all backdrop-blur-sm"
        style={{ fontFamily: '"Montserrat", sans-serif' }}
      >
        <ArrowLeft size={16} />
        <span className="text-xs uppercase tracking-widest">Back to Editor</span>
      </button>

      {/* City Template */}
      <CityTemplate
        coupleName1={groomName1.toUpperCase()}
        coupleName2={brideName1.toUpperCase()}
        heroSubtitle={`${config.groom} weds ${config.bride}`}
        heroBackgroundImage="https://images.unsplash.com/photo-1583089892943-e02e5bb98bc1?q=80&w=2000&auto=format&fit=crop"
        
        // Blessings
        ganeshMantra="ॐ श्री गणेशाय नम"
        groomParents="With the blessings of Groom's Parents"
        brideParents="With the blessings of Bride's Parents"
        groomName={groomName1}
        brideName={brideName1}
        brideMother="Bride's Mother"
        brideFather="Bride's Father"
        
        // Events
        events={events}
        eventsSectionTitle="On the following events"
        
        // Story
        storyTitle="our love story"
        storyDescription={config.loveStory[0]?.description || "We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives."}
        storyImageSrc="https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1000&auto=format&fit=crop"
        
        // Info
        rsvpTitle="Please RSVP"
        rsvpDescription="Kindly let us know if you'll be able to join us in our celebrations."
        whatsappNumber="9876543210"
        whatsappMessage={`Hello! I am RSVPing for ${config.groom} & ${config.bride}'s wedding!`}
        hashtag={`#${groomName1.toLowerCase()}${brideName1.toLowerCase()}`}
        hashtagDescription="While posting photos on social media please use the hashtag"
        weather="Weather"
        weatherDescription="It will be mostly sunny with temperature reaching a pleasant 25°C. Light evening jackets are recommended."
      />
    </div>
  );
}
