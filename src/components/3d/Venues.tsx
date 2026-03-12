import FadeUp from './FadeUp';
import { MapPin } from 'lucide-react';

interface Venue {
  label: string;
  name: string;
  location: string;
  note?: string;
  mapLink?: string;
}

interface VenuesProps {
  venues?: Venue[];
  sectionTitle?: string;
}

const goldStrong = 'rgba(184,147,32,0.75)';
const goldWeak   = 'rgba(184,147,32,0.22)';

const floralPattern = `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'><g fill='none' stroke='rgba(184,147,32,0.12)' stroke-width='0.5'><path d='M30 10 C30 10 27 18 30 26 C33 18 30 10 30 10Z'/><path d='M30 50 C30 50 27 42 30 34 C33 42 30 50 30 50Z'/><path d='M10 30 C10 30 18 27 26 30 C18 33 10 30 10 30Z'/><path d='M50 30 C50 30 42 27 34 30 C42 33 50 30 50 30Z'/><circle cx='30' cy='30' r='2.5' fill='rgba(184,147,32,0.1)' stroke='none'/></g></svg>`;
const patternUrl = `url("data:image/svg+xml,${encodeURIComponent(floralPattern)}")`;

const defaultVenues: Venue[] = [
  { label: 'Muhurtham', name: 'The Beachfront Mandapam', location: "Taj Fisherman's Cove, Covelong Beach", note: 'Traditional Nadaswaram will welcome guests from 3:00 PM.' },
  { label: 'Reception', name: 'Grand Ballroom', location: 'The Leela Palace, MG Road', note: 'Cocktails & dinner from 7:00 PM.' },
];

export default function Venues({ venues = defaultVenues, sectionTitle = "Venues" }: VenuesProps) {
  return (
    <section className="relative py-24 px-6 overflow-hidden" style={{ backgroundColor: '#F3EFE9' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: patternUrl, backgroundSize: '60px 60px', opacity: 0.6 }} />
      <div className="relative max-w-4xl mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-xs mb-3" style={{ fontFamily: '"Lato", sans-serif', color: '#78716c' }}>
              Join us at
            </p>
            <h2 className="text-4xl md:text-5xl" style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
              {sectionTitle}
            </h2>
            <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: goldStrong }} />
          </div>
        </FadeUp>

        <div className={`grid gap-6 ${venues.length === 1 ? 'max-w-lg mx-auto' : venues.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {venues.map((venue, i) => (
            <FadeUp key={i} delay={i * 0.12}>
              <div className="relative p-8 rounded-2xl border transition-all hover:shadow-lg group"
                style={{ backgroundColor: 'rgba(252,248,242,0.9)', borderColor: goldWeak, backdropFilter: 'blur(4px)' }}>
                {/* Label badge */}
                <div className="inline-block mb-4 px-3 py-1 rounded-full text-xs uppercase tracking-[0.2em]"
                  style={{ fontFamily: '"Lato", sans-serif', backgroundColor: 'rgba(184,147,32,0.1)', color: '#B89320', border: `1px solid ${goldWeak}` }}>
                  {venue.label}
                </div>
                <h3 className="text-2xl mb-2 leading-snug"
                  style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
                  {venue.name}
                </h3>
                <p className="text-sm mb-4 flex items-start gap-1.5"
                  style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '16px', color: '#78716c' }}>
                  <MapPin size={14} className="mt-1 flex-shrink-0" style={{ color: goldStrong }} />
                  {venue.location}
                </p>
                {venue.note && (
                  <p className="text-sm italic border-t pt-4 mt-4"
                    style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '15px', color: '#a8a29e', borderColor: goldWeak }}>
                    {venue.note}
                  </p>
                )}
                {venue.mapLink && venue.mapLink !== '#' && (
                  <a href={venue.mapLink} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 mt-5 text-xs uppercase tracking-widest pb-0.5 transition-colors hover:opacity-70"
                    style={{ color: '#B89320', borderBottom: `1px solid ${goldStrong}`, fontFamily: '"Lato", sans-serif' }}>
                    <MapPin size={13} /> Get directions
                  </a>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
