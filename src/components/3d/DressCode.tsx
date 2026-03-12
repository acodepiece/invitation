import FadeUp from './FadeUp';

interface DressCodeProps {
  ladies?: string[];
  gents?: string[];
  colors?: string[];
  paletteNote?: string;
  sectionTitle?: string;
}

const goldStrong = 'rgba(184,147,32,0.75)';
const goldWeak   = 'rgba(184,147,32,0.22)';

// Map color names to approximate CSS colors for swatches
const colorNameMap: Record<string, string> = {
  'deep ruby': '#9B2335',
  'ruby': '#9B2335',
  'marigold': '#F5A623',
  'emerald': '#2E8B57',
  'emerald green': '#2E8B57',
  'navy': '#1B2A4A',
  'navy blue': '#1B2A4A',
  'ivory': '#FFFFF0',
  'cream': '#FFFDD0',
  'gold': '#D4AF37',
  'rose': '#FF007F',
  'dusty rose': '#DCAE96',
  'blush': '#FFB6C1',
  'sage': '#B2AC88',
  'sage green': '#B2AC88',
  'burgundy': '#800020',
  'champagne': '#F7E7CE',
  'teal': '#008080',
  'coral': '#FF6B6B',
  'lilac': '#C8A2C8',
  'lavender': '#E6E6FA',
  'mustard': '#FFDB58',
  'terracotta': '#E2725B',
  'olive': '#808000',
  'peach': '#FFCBA4',
  'mint': '#98FF98',
  'white': '#F9F9F9',
  'black': '#1A1A1A',
};

function colorToCss(name: string): string {
  return colorNameMap[name.toLowerCase()] || '#D4AF37';
}

const defaultLadies = ['Kanjeevaram saree', 'Traditional jewellery', 'Silk blouse'];
const defaultGents  = ['Veshti with silk shirt', 'Sherwani', 'Blazer with pocket square'];
const defaultColors = ['Deep Ruby', 'Marigold', 'Emerald Green'];

export default function DressCode({
  ladies = defaultLadies,
  gents = defaultGents,
  colors = defaultColors,
  paletteNote,
  sectionTitle = "Dress Code",
}: DressCodeProps) {
  const filteredLadies = ladies.filter(Boolean);
  const filteredGents  = gents.filter(Boolean);
  const filteredColors = colors.filter(Boolean);

  return (
    <section className="py-24 px-6" style={{ backgroundColor: '#FCF8F2' }}>
      <div className="max-w-4xl mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-xs mb-3"
              style={{ fontFamily: '"Lato", sans-serif', color: '#78716c' }}>
              What to wear
            </p>
            <h2 className="text-4xl md:text-5xl"
              style={{ fontFamily: '"Playfair Display", serif', color: '#2E211A' }}>
              {sectionTitle}
            </h2>
            <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: goldStrong }} />
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Ladies */}
          {filteredLadies.length > 0 && (
            <FadeUp delay={0.1}>
              <div className="p-7 rounded-2xl border h-full"
                style={{ backgroundColor: 'rgba(252,248,242,0.95)', borderColor: goldWeak }}>
                <p className="uppercase tracking-[0.25em] text-xs mb-5"
                  style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                  Ladies
                </p>
                <ul className="space-y-3">
                  {filteredLadies.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: goldStrong }} />
                      <span style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '18px', color: '#2E211A' }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          )}

          {/* Gents */}
          {filteredGents.length > 0 && (
            <FadeUp delay={0.15}>
              <div className="p-7 rounded-2xl border h-full"
                style={{ backgroundColor: 'rgba(252,248,242,0.95)', borderColor: goldWeak }}>
                <p className="uppercase tracking-[0.25em] text-xs mb-5"
                  style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                  Gentlemen
                </p>
                <ul className="space-y-3">
                  {filteredGents.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: goldStrong }} />
                      <span style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '18px', color: '#2E211A' }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          )}
        </div>

        {/* Color Palette */}
        {filteredColors.length > 0 && (
          <FadeUp delay={0.2}>
            <div className="p-7 rounded-2xl border text-center"
              style={{ backgroundColor: 'rgba(252,248,242,0.95)', borderColor: goldWeak }}>
              <p className="uppercase tracking-[0.25em] text-xs mb-6"
                style={{ fontFamily: '"Lato", sans-serif', color: '#B89320' }}>
                Colour Palette
              </p>
              <div className="flex flex-wrap justify-center gap-5 mb-5">
                {filteredColors.map((color, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full shadow-sm border"
                      style={{ backgroundColor: colorToCss(color), borderColor: goldWeak }} />
                    <span className="text-xs"
                      style={{ fontFamily: '"Lato", sans-serif', color: '#78716c', letterSpacing: '0.05em' }}>
                      {color}
                    </span>
                  </div>
                ))}
              </div>
              {paletteNote && (
                <p className="italic text-sm mt-2"
                  style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '16px', color: '#a8a29e' }}>
                  {paletteNote}
                </p>
              )}
            </div>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
