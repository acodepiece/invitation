import FadeUp from './FadeUp';

interface FooterProps {
  groomName?: string;
  brideName?: string;
  tagline?: string;
  hashtag?: string;
  weddingDate?: string;
}

const goldStrong = 'rgba(215,181,56,0.65)';
const goldWeak   = 'rgba(215,181,56,0.20)';

export default function Footer({
  groomName = 'Siddharth',
  brideName = 'Anjali',
  tagline = 'Made with love, for our loved ones',
  hashtag,
  weddingDate,
}: FooterProps) {
  return (
    <footer className="relative py-24 px-6 text-center overflow-hidden"
      style={{ backgroundColor: '#1C1410' }}>
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(184,147,32,0.08) 0%, transparent 70%)' }} />

      <div className="relative max-w-xl mx-auto">
        <FadeUp>
          {/* Gold divider top */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${goldWeak})` }} />
            <svg width="28" height="14" viewBox="0 0 48 24" fill="none">
              <path d="M24 12 C24 12 20 6 16 4 C16 4 20 8 20 12 C20 12 16 16 16 20 C20 18 24 12 24 12Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.6" />
              <path d="M24 12 C24 12 28 6 32 4 C32 4 28 8 28 12 C28 12 32 16 32 20 C28 18 24 12 24 12Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.6" />
              <circle cx="24" cy="12" r="2.2" fill={goldStrong} opacity="0.9" />
            </svg>
            <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${goldWeak}, transparent)` }} />
          </div>

          {weddingDate && (
            <p className="uppercase tracking-[0.3em] text-xs mb-4"
              style={{ fontFamily: '"Lato", sans-serif', color: 'rgba(215,181,56,0.6)' }}>
              {weddingDate}
            </p>
          )}

          <h2 className="text-3xl md:text-4xl mb-2"
            style={{ fontFamily: '"Playfair Display", serif', color: '#F7E7CE' }}>
            {groomName}
          </h2>
          <p className="text-lg mb-2"
            style={{ fontFamily: '"Cormorant Garamond", serif', color: 'rgba(215,181,56,0.5)', letterSpacing: '0.3em' }}>
            &amp;
          </p>
          <h2 className="text-3xl md:text-4xl mb-8"
            style={{ fontFamily: '"Playfair Display", serif', color: '#F7E7CE' }}>
            {brideName}
          </h2>

          {hashtag && (
            <p className="text-sm mb-6 tracking-widest"
              style={{ fontFamily: '"Lato", sans-serif', color: 'rgba(215,181,56,0.55)' }}>
              {hashtag}
            </p>
          )}

          {/* Gold divider bottom */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${goldWeak})` }} />
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: goldStrong }} />
            <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${goldWeak}, transparent)` }} />
          </div>

          <p className="text-sm italic"
            style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '16px', color: 'rgba(247,231,206,0.35)' }}>
            {tagline}
          </p>
        </FadeUp>
      </div>
    </footer>
  );
}
