import { useWedding } from '../context/WeddingContext';
import Hero from '../components/southindian/Hero';
import Blessings from '../components/southindian/Blessings';
import EventCards from '../components/southindian/EventCards';
import Programme from '../components/southindian/Programme';
import Venues from '../components/southindian/Venues';
import KolamDivider from '../components/southindian/KolamDivider';
import LoveStory from '../components/southindian/LoveStory';
import DressCode from '../components/southindian/DressCode';
import Footer from '../components/southindian/Footer';

// ─── Color Palette Presets ────────────────────────────────────────────────────
const PALETTES: Record<string, Record<string, string>> = {
  muhurtham: {
    '--si-primary': '#8B1A1A',
    '--si-secondary': '#D4AF37',
    '--si-accent': '#C9902A',
    '--si-leaf-green': '#2D6A4F',
    '--si-bg': '#0D0705',
    '--si-bg-alt': '#130A06',
    '--si-card-bg': '#1A0E08',
    '--si-cream': '#F5ECD7',
    '--si-border': 'rgba(212,175,55,0.2)',
  },
  kanjeevaram: {
    '--si-primary': '#6B2737',
    '--si-secondary': '#C8963E',
    '--si-accent': '#E8B86D',
    '--si-leaf-green': '#3A5A40',
    '--si-bg': '#0A0608',
    '--si-bg-alt': '#120810',
    '--si-card-bg': '#1C0D14',
    '--si-cream': '#F9EFE2',
    '--si-border': 'rgba(200,150,62,0.2)',
  },
  temple: {
    '--si-primary': '#7B3F00',
    '--si-secondary': '#FFB347',
    '--si-accent': '#FF8C42',
    '--si-leaf-green': '#386641',
    '--si-bg': '#080502',
    '--si-bg-alt': '#100804',
    '--si-card-bg': '#180B03',
    '--si-cream': '#FFF3E0',
    '--si-border': 'rgba(255,179,71,0.2)',
  },
  peacock: {
    '--si-primary': '#003049',
    '--si-secondary': '#00B4D8',
    '--si-accent': '#48CAE4',
    '--si-leaf-green': '#2D6A4F',
    '--si-bg': '#020609',
    '--si-bg-alt': '#030B0F',
    '--si-card-bg': '#051018',
    '--si-cream': '#E8F4F8',
    '--si-border': 'rgba(0,180,216,0.2)',
  },
};

const GOOGLE_FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Upright:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Gotu&family=Noto+Serif+Tamil:wght@300;400;500&display=swap');
`;

export default function SouthIndianPage() {
  const { config } = useWedding();
  const si = config.southIndian;

  // Resolve palette — preset first, then custom overrides
  const paletteVars = PALETTES[si.colorPalette] ?? PALETTES.muhurtham;
  const resolved = { ...paletteVars };
  if (si.customPrimaryColor)   resolved['--si-primary']   = si.customPrimaryColor;
  if (si.customSecondaryColor) resolved['--si-secondary'] = si.customSecondaryColor;
  if (si.customAccentColor)    resolved['--si-accent']    = si.customAccentColor;

  const cssVars =
    ':root {\n' +
    Object.entries(resolved)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n') +
    '\n}';

  return (
    <>
      <style>{GOOGLE_FONTS}</style>
      <style>{cssVars}</style>

      <main style={{ background: 'var(--si-bg)', minHeight: '100vh' }}>
        <Hero />
        <Blessings />
        <KolamDivider scroll />
        <EventCards />
        <KolamDivider />
        <Programme />
        <KolamDivider scroll />
        <Venues />
        <KolamDivider scroll />
        <LoveStory />
        <KolamDivider />
        <DressCode />
        <Footer />
      </main>
    </>
  );
}
