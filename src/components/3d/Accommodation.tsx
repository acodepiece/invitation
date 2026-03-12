import FadeUp from './FadeUp';
import { Hotel, MapPin } from 'lucide-react';

interface HotelInfo {
  name: string;
  location: string;
  tag?: string;
  note?: string;
}

interface AccommodationProps {
  hotels?: HotelInfo[];
  sectionTitle?: string;
  airportCode?: string;
  airportName?: string;
  airportDistanceNote?: string;
  airportShuttleNote?: string;
}

const goldStrong = 'rgba(184,147,32,0.75)';
const goldWeak   = 'rgba(184,147,32,0.22)';

const defaultHotels: HotelInfo[] = [
  { name: "Taj Fisherman's Cove", location: 'Covelong Beach, Mahabalipuram', tag: 'Venue Hotel', note: 'Special rates for wedding guests. Mention code WEDDING2026.' },
];

export default function Accommodation({
  hotels = defaultHotels,
  sectionTitle = "Stay With Us",
  airportCode,
  airportName,
  airportDistanceNote,
  airportShuttleNote,
}: AccommodationProps) {
  const hasAirport = airportCode || airportName;

  return (
    <section className="py-24 px-6" style={{ backgroundColor: '#F3EFE9' }}>
      <div className="max-w-4xl mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-xs mb-3"
              style={{ fontFamily: '"Lato", sans-serif', color: '#78716c' }}>
              Getting here &amp; staying over
            </p>
            <h2 className="text-4xl md:text-5xl"
              style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
              {sectionTitle}
            </h2>
            <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: goldStrong }} />
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Hotels */}
          <div className="space-y-5">
            {hotels.map((hotel, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="p-7 rounded-2xl border transition-all hover:shadow-md"
                  style={{ backgroundColor: 'rgba(252,248,242,0.95)', borderColor: goldWeak }}>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: 'rgba(184,147,32,0.1)' }}>
                      <Hotel size={16} style={{ color: '#B89320' }} />
                    </div>
                    <div>
                      {hotel.tag && (
                        <p className="text-xs uppercase tracking-[0.2em] mb-0.5"
                          style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                          {hotel.tag}
                        </p>
                      )}
                      <h3 className="text-xl"
                        style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
                        {hotel.name}
                      </h3>
                    </div>
                  </div>
                  <p className="flex items-start gap-1.5 mb-3"
                    style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '16px', color: '#78716c' }}>
                    <MapPin size={13} className="mt-1 flex-shrink-0" style={{ color: goldStrong }} />
                    {hotel.location}
                  </p>
                  {hotel.note && (
                    <p className="text-sm italic border-t pt-3 mt-3"
                      style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '15px', color: '#a8a29e', borderColor: goldWeak }}>
                      {hotel.note}
                    </p>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Travel / Airport */}
          {hasAirport && (
            <FadeUp delay={0.15}>
              <div className="p-7 rounded-2xl border h-full"
                style={{ backgroundColor: 'rgba(252,248,242,0.95)', borderColor: goldWeak }}>
                <p className="uppercase tracking-[0.2em] text-xs mb-4"
                  style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                  Getting here
                </p>
                {(airportCode || airportName) && (
                  <div className="mb-5">
                    <h3 className="text-xl mb-1"
                      style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
                      {airportCode && <span className="text-2xl">{airportCode} </span>}
                      {airportName}
                    </h3>
                    {airportDistanceNote && (
                      <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '17px', color: '#78716c' }}>
                        {airportDistanceNote}
                      </p>
                    )}
                  </div>
                )}
                {airportShuttleNote && (
                  <div className="border-t pt-4" style={{ borderColor: goldWeak }}>
                    <p className="text-xs uppercase tracking-wider mb-2"
                      style={{ fontFamily: '"Lato", sans-serif', color: '#78716c' }}>
                      Shuttle &amp; Transfer
                    </p>
                    <p className="italic"
                      style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '16px', color: '#78716c' }}>
                      {airportShuttleNote}
                    </p>
                  </div>
                )}
              </div>
            </FadeUp>
          )}
        </div>
      </div>
    </section>
  );
}
