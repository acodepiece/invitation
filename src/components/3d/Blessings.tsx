import FadeUp from './FadeUp';
import ganeshImg from '../../assets/img/ganesh.png';

interface BlessingsProps {
  ganeshMantra?: string;
  withBlessingsOf?: string;
  brideParents?: string;
  groomParents?: string;
  brideName?: string;
  groomName?: string;
}

const goldStrong = 'rgba(184,147,32,0.75)';
const goldWeak   = 'rgba(184,147,32,0.22)';

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2 w-full max-w-sm mx-auto">
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${goldWeak} 40%, ${goldStrong})` }} />
      <svg width="48" height="24" viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
        <path d="M24 12 C24 12 20 6 16 4 C16 4 20 8 20 12 C20 12 16 16 16 20 C20 18 24 12 24 12Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.5" />
        <path d="M24 12 C24 12 28 6 32 4 C32 4 28 8 28 12 C28 12 32 16 32 20 C28 18 24 12 24 12Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.5" />
        <path d="M24 12 C24 12 14 10 10 8 C10 8 16 10 18 12 C16 14 10 16 10 16 C14 14 24 12 24 12Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.4" opacity="0.7" />
        <path d="M24 12 C24 12 34 10 38 8 C38 8 32 10 30 12 C32 14 38 16 38 16 C34 14 24 12 24 12Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.4" opacity="0.7" />
        <circle cx="24" cy="12" r="2"   fill={goldStrong} opacity="0.9" />
        <circle cx="24" cy="12" r="3.5" fill="none" stroke={goldStrong} strokeWidth="0.5" opacity="0.45" />
        <circle cx="6"  cy="12" r="1"   fill={goldStrong} opacity="0.35" />
        <circle cx="42" cy="12" r="1"   fill={goldStrong} opacity="0.35" />
      </svg>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${goldStrong}, ${goldWeak} 60%, transparent)` }} />
    </div>
  );
}

// Subtle floral SVG tile rendered as a background
const floralPattern = `
<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'>
  <g fill='none' stroke='rgba(184,147,32,0.18)' stroke-width='0.6'>
    <path d='M40 20 C40 20 35 30 40 40 C45 30 40 20 40 20Z'/>
    <path d='M40 60 C40 60 35 50 40 40 C45 50 40 60 40 60Z'/>
    <path d='M20 40 C20 40 30 35 40 40 C30 45 20 40 20 40Z'/>
    <path d='M60 40 C60 40 50 35 40 40 C50 45 60 40 60 40Z'/>
    <path d='M25 25 C25 25 32 32 40 40 C32 32 25 25 25 25Z'/>
    <path d='M55 55 C55 55 48 48 40 40 C48 48 55 55 55 55Z'/>
    <path d='M55 25 C55 25 48 32 40 40 C48 32 55 25 55 25Z'/>
    <path d='M25 55 C25 55 32 48 40 40 C32 48 25 55 25 55Z'/>
    <circle cx='40' cy='40' r='3'/>
    <circle cx='40' cy='40' r='6' stroke-width='0.3' opacity='0.5'/>
    <circle cx='10' cy='10' r='1' fill='rgba(184,147,32,0.12)' stroke='none'/>
    <circle cx='70' cy='10' r='1' fill='rgba(184,147,32,0.12)' stroke='none'/>
    <circle cx='10' cy='70' r='1' fill='rgba(184,147,32,0.12)' stroke='none'/>
    <circle cx='70' cy='70' r='1' fill='rgba(184,147,32,0.12)' stroke='none'/>
  </g>
</svg>
`;
const patternUrl = `url("data:image/svg+xml,${encodeURIComponent(floralPattern)}")`;

export default function Blessings({
  ganeshMantra = "ॐ श्री गणेशाय नम",
  withBlessingsOf = "With the blessings of",
  brideParents = "",
  groomParents = "",
  brideName = "",
  groomName = "",
}: BlessingsProps) {
  return (
    <section
      className="relative py-16 px-6 text-center overflow-hidden"
      style={{ backgroundColor: '#FCF8F2' }}
    >
      {/* Floral background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: patternUrl, backgroundSize: '80px 80px', opacity: 0.5 }}
      />

      <div className="relative max-w-2xl mx-auto flex flex-col items-center gap-4">

        {/* Ganesh image */}
        <FadeUp>
          <img src={ganeshImg} alt="Ganesh" className="w-32 md:w-40 select-none" style={{ filter: 'brightness(0.55) sepia(1) saturate(4) hue-rotate(5deg)' }} />
        </FadeUp>

        {/* Top ornamental divider */}
        <FadeUp>
          <OrnamentalDivider />
        </FadeUp>

        {/* Ganesh mantra */}
        <FadeUp delay={0.1}>
          <p
            className="text-xl md:text-2xl italic leading-relaxed"
            style={{ fontFamily: '"Cormorant Garamond", serif', color: '#B89320' }}
          >
            {ganeshMantra}
          </p>
        </FadeUp>

        {/* Thin gold rule */}
        {/* <FadeUp delay={0.15}>
          <div className="w-24 h-px mx-auto" style={{ backgroundColor: goldStrong, opacity: 0.5 }} />
        </FadeUp> */}

        {/* With blessings of label */}
        

        {/* Groom parents */}
        {/* <FadeUp delay={0.25}>
          <p
            className="text-2xl md:text-3xl leading-snug"
            style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}
          >
            {groomParents}
          </p>
        </FadeUp> */}

        {/* Floral ornament between parents */}
        {/* <FadeUp delay={0.28}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 4 C16 4 13 10 16 16 C19 10 16 4 16 4Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.7" />
            <path d="M16 28 C16 28 13 22 16 16 C19 22 16 28 16 28Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.7" />
            <path d="M4 16 C4 16 10 13 16 16 C10 19 4 16 4 16Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.7" />
            <path d="M28 16 C28 16 22 13 16 16 C22 19 28 16 28 16Z" fill={goldWeak} stroke={goldStrong} strokeWidth="0.7" />
            <circle cx="16" cy="16" r="2.5" fill={goldStrong} opacity="0.85" />
            <circle cx="16" cy="16" r="4" fill="none" stroke={goldStrong} strokeWidth="0.5" opacity="0.4" />
          </svg>
        </FadeUp> */}

        {/* Bride parents */}
        {/* <FadeUp delay={0.3}>
          <p
            className="text-2xl md:text-3xl leading-snug"
            style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}
          >
            {brideParents}
          </p>
        </FadeUp> */}

        {/* Thin gold rule */}
        <FadeUp delay={0.35}>
          <div className="w-24 h-px mx-auto" style={{ backgroundColor: goldStrong, opacity: 0.5 }} />
        </FadeUp>

        {/* INVITE label */}
        <FadeUp delay={0.4}>
          <p className="uppercase tracking-[0.35em] text-xs"
            style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
            Invite
          </p>
        </FadeUp>

        {/* Invite text */}
        <FadeUp delay={0.42}>
          <p className="text-lg md:text-xl italic leading-relaxed max-w-md mx-auto"
            style={{ fontFamily: '"Cormorant Garamond", serif', color: '#78716c' }}>
            You to join us in the wedding celebrations of
          </p>
        </FadeUp>
  {groomParents && (
              <p className="text-sm italic"
                style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '17px', color: '#78716c' }}>
                Son of {groomParents}
              </p>
            )}
        {/* Groom — Son of groomParents */}
        <FadeUp delay={0.46}>
          <div className="flex flex-col items-center gap-1">
            <p className="text-3xl md:text-4xl leading-tight"
              style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
              {groomName}
            </p>
          
          </div>
        </FadeUp>

        {/* & separator */}
        <FadeUp delay={0.5}>
          <p className="text-2xl" style={{ fontFamily: '"Cormorant Garamond", serif', color: goldStrong }}>
            &amp;
          </p>
        </FadeUp>

        {/* Bride — Daughter of brideParents */}
        <FadeUp delay={0.54}>
          <div className="flex flex-col items-center gap-1">
            <p className="text-3xl md:text-4xl leading-tight"
              style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
              {brideName}
            </p>
            
          </div>
          
        </FadeUp>
{brideParents && (
              <p className="text-sm italic"
                style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '17px', color: '#78716c' }}>
                Daughter of {brideParents}
              </p>
            )}
        {/* Bottom ornamental divider */}
        <FadeUp delay={0.6}>
          <OrnamentalDivider />
        </FadeUp>
<FadeUp delay={0.2}>
  <h1>Blessings of</h1>
          <p
            className="uppercase tracking-[0.3em] text-xs"
            style={{ fontFamily: '"Lato", sans-serif', color: '#78716c' }}
          >
            {withBlessingsOf}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
