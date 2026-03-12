import '../components/palace/src/styles/framer.css'
import { useFramerAnimations } from '../components/palace/src/hooks/useFramerAnimations'
import MusicPlayer from '../components/palace/src/components/MusicPlayer'
import Section1 from '../components/palace/src/components/Section1'
import Gallery from '../components/palace/src/components/Gallery'
import ThingsToKnow from '../components/palace/src/components/ThingsToKnow'
import Footer from '../components/palace/src/components/Footer'

const CSS_VARS = `
  :root {
    --color-teal: #45a086;
    --color-gold: rgb(231, 147, 0);
    --color-orange: rgb(248, 104, 0);
    --color-olive: rgb(105, 107, 54);
    --color-cream: rgb(218, 220, 163);
    --color-peach: rgb(251, 237, 226);
    --color-ink: #050505;
  }
`

const GOOGLE_FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Cormorant+Upright:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Manrope:wght@200;300;400;500;600;700;800&family=Gotu&display=swap');
`

export default function PalacePage() {
  useFramerAnimations()

  return (
    <>
      <style>{CSS_VARS}</style>
      <style>{GOOGLE_FONTS}</style>
      <div
        className="framer-OAC31 framer-faqwma"
        data-framer-root=""
        style={{ minHeight: '100vh', width: 'auto' }}
      >
        <div className="framer-pmdlb0" data-framer-name="Main Container" id="main-container">
          <MusicPlayer />
          <Section1 />
          <Gallery />
          <ThingsToKnow />
          <Footer />
        </div>
      </div>
    </>
  )
}
