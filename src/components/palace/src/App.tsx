import MusicPlayer from './components/MusicPlayer'
import Section1 from './components/Section1'
import Gallery from './components/Gallery'
import ThingsToKnow from './components/ThingsToKnow'
import Footer from './components/Footer'
import { useFramerAnimations } from './hooks/useFramerAnimations'
import { WeddingProvider } from '../../../../context/WeddingContext'

function PalaceInner() {
  useFramerAnimations()
  return (
    <div className="framer-OAC31 framer-faqwma" data-framer-root=""
      style={{ minHeight: '100vh', width: 'auto' }}>
      <div className="framer-pmdlb0" data-framer-name="Main Container" id="main-container">
        <MusicPlayer />
        <Section1 />
        <Gallery />
        <ThingsToKnow />
        <Footer />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <WeddingProvider>
      <PalaceInner />
    </WeddingProvider>
  )
}
