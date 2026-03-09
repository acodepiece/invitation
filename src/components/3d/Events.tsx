import FadeUp from './FadeUp';
import { MapPin } from 'lucide-react';

interface Event {
  title: string;
  date: string;
  venue: string;
  time: string;
  mapLink: string;
}

interface EventsProps {
  events?: Event[];
  sectionTitle?: string;
}

const defaultEvents: Event[] = [
  { title: "Mehendi", date: "Friday, March 9th 2026", venue: "Rambagh, Jaipur", time: "6pm Onwards", mapLink: "#" },
  { title: "Haldi", date: "Saturday, March 10th 2026", venue: "Rambagh, Jaipur", time: "10am Onwards", mapLink: "#" },
  { title: "Shaadi", date: "Monday, March 12th 2026", venue: "Rambagh, Jaipur", time: "7pm Onwards", mapLink: "#" },
];

export default function Events({ events = defaultEvents, sectionTitle = "On the following events" }: EventsProps) {
  return (
    <section className="py-24 px-6 bg-[#F3EFE9]">
      <div className="max-w-4xl mx-auto">
        <FadeUp>
          <h2 className="text-center font-serif text-4xl mb-16">{sectionTitle}</h2>
        </FadeUp>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <FadeUp key={index} delay={index * 0.1} className="bg-stone-50 p-8 rounded-xl shadow-sm border border-stone-200/50 hover:shadow-md transition-shadow">
              <h3 className="font-serif text-3xl text-stone-800 mb-4">{event.title}</h3>
              <div className="space-y-2 text-stone-600 font-medium">
                <p>{event.date}</p>
                <p>{event.time}</p>
                <p>{event.venue}</p>
              </div>
              <a
                href={event.mapLink}
                className="inline-flex items-center gap-2 mt-8 text-sm uppercase tracking-widest text-stone-800 border-b border-stone-800 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors"
              >
                <MapPin size={16} /> See the route
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
