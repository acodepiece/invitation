import FadeUp from './FadeUp';

interface InfoProps {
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

export default function Info({
  rsvpTitle = "Please RSVP",
  rsvpDescription = "Kindly let us know if you'll be able to join us in our celebrations.",
  whatsappNumber = "1234567890",
  whatsappMessage = "Hello! I am RSVPing for the wedding!",
  thingsToKnowTitle = "Things to know",
  hashtag = "#abkan",
  hashtagDescription = "While posting photos on social media please use the hashtag",
  weather = "Weather",
  weatherDescription = "It will be mostly sunny with temperature reaching a pleasant 25°C. Light evening jackets are recommended."
}: InfoProps) {
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="py-32 px-6 bg-stone-900 text-stone-50 text-center flex flex-col items-center">
      <FadeUp>
        <h2 className="font-serif text-5xl mb-6">{rsvpTitle}</h2>
        <p className="text-stone-300 mb-10 max-w-md mx-auto">
          {rsvpDescription}
        </p>

        {/* WhatsApp Deep Link Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="inline-block bg-stone-50 text-stone-900 px-10 py-5 rounded-full uppercase tracking-widest font-medium hover:bg-stone-200 transition-colors mb-24"
        >
          Click to message on WhatsApp
        </a>
      </FadeUp>

      <FadeUp delay={0.2}>
        <h3 className="font-serif text-3xl mb-12">{thingsToKnowTitle}</h3>
        <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto text-left">
          <div>
            <h4 className="font-serif text-xl mb-2 text-[#C5A059]">Hashtag</h4>
            <p className="text-stone-400">{hashtagDescription} - {hashtag}</p>
          </div>
          <div>
            <h4 className="font-serif text-xl mb-2 text-[#C5A059]">{weather}</h4>
            <p className="text-stone-400">{weatherDescription}</p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
