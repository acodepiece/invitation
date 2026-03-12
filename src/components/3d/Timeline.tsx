import FadeUp from './FadeUp';

interface TimelineEvent {
  time: string;
  title: string;
  subtitle?: string;
}

interface TimelineProps {
  events?: TimelineEvent[];
  sectionTitle?: string;
  weddingDate?: string;
}

const goldStrong = 'rgba(184,147,32,0.75)';
const goldWeak   = 'rgba(184,147,32,0.22)';

const defaultEvents: TimelineEvent[] = [
  { time: '3:00 PM', title: 'Guest Arrival', subtitle: 'Welcome by Nadaswaram' },
  { time: '4:00 PM', title: 'Muhurtham Ceremony', subtitle: 'Exchange of garlands & vows' },
  { time: '7:00 PM', title: 'Reception & Dinner', subtitle: 'Celebrations with family & friends' },
];

export default function Timeline({ events = defaultEvents, sectionTitle = "The Programme", weddingDate }: TimelineProps) {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: '#FCF8F2' }}>
      <div className="max-w-2xl mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-xs mb-3"
              style={{ fontFamily: '"Lato", sans-serif', color: '#78716c' }}>
              {weddingDate || 'Schedule of events'}
            </p>
            <h2 className="text-4xl md:text-5xl"
              style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
              {sectionTitle}
            </h2>
            <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: goldStrong }} />
          </div>
        </FadeUp>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[calc(50%-0.5px)] top-0 bottom-0 w-px hidden md:block"
            style={{ background: `linear-gradient(180deg, transparent, ${goldStrong} 15%, ${goldStrong} 85%, transparent)`, opacity: 0.4 }} />

          <div className="space-y-0">
            {events.map((event, i) => {
              const isLeft = i % 2 === 0;
              return (
                <FadeUp key={i} delay={i * 0.12}>
                  {/* Mobile layout — stacked */}
                  <div className="md:hidden flex gap-5 items-start pb-10">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: goldStrong }} />
                      {i < events.length - 1 && (
                        <div className="w-px flex-1 mt-2" style={{ backgroundColor: goldWeak, minHeight: '40px' }} />
                      )}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] mb-1"
                        style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                        {event.time}
                      </p>
                      <h3 className="text-xl mb-1"
                        style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
                        {event.title}
                      </h3>
                      {event.subtitle && (
                        <p className="text-base italic"
                          style={{ fontFamily: '"Cormorant Garamond", serif', color: '#78716c' }}>
                          {event.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Desktop layout — alternating */}
                  <div className={`hidden md:grid grid-cols-2 gap-8 pb-12 ${isLeft ? '' : ''}`}>
                    {isLeft ? (
                      <>
                        <div className="text-right pr-8">
                          <p className="text-xs uppercase tracking-[0.2em] mb-1"
                            style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                            {event.time}
                          </p>
                          <h3 className="text-xl mb-1"
                            style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
                            {event.title}
                          </h3>
                          {event.subtitle && (
                            <p className="text-base italic"
                              style={{ fontFamily: '"Cormorant Garamond", serif', color: '#78716c' }}>
                              {event.subtitle}
                            </p>
                          )}
                        </div>
                        <div className="flex items-start pl-8">
                          <div className="w-3 h-3 rounded-full -ml-[calc(1.5rem+1.5px)] mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: goldStrong, boxShadow: `0 0 0 4px rgba(184,147,32,0.15)` }} />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start justify-end pr-8">
                          <div className="w-3 h-3 rounded-full -mr-[calc(1.5rem+1.5px)] mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: goldStrong, boxShadow: `0 0 0 4px rgba(184,147,32,0.15)` }} />
                        </div>
                        <div className="pl-8">
                          <p className="text-xs uppercase tracking-[0.2em] mb-1"
                            style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                            {event.time}
                          </p>
                          <h3 className="text-xl mb-1"
                            style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
                            {event.title}
                          </h3>
                          {event.subtitle && (
                            <p className="text-base italic"
                              style={{ fontFamily: '"Cormorant Garamond", serif', color: '#78716c' }}>
                              {event.subtitle}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
