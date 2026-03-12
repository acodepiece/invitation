import { useState } from 'react';
import { motion } from 'framer-motion';
import { Routes, Route, useParams, Navigate } from 'react-router-dom';
import Hero from './components/elegent/Hero';
import CountdownTimer from './components/elegent/CountdownTimer';
import VenueCards from './components/elegent/VenueCards';
import Timeline from './components/elegent/Timeline';
import LoveStory from './components/elegent/LoveStory';
// import DressCode from './components/DressCode';
import TravelStay from './components/elegent/TravelStay';
import Gallery from './components/elegent/Gallery';
// import RSVPForm from './components/RSVPForm';
import AudioPlayer from './components/elegent/AudioPlayer';
import Divider from './components/elegent/Divider';
import Footer from './components/elegent/Footer';
import AdminPanel from './components/common/AdminPanel';
import RevealScreen from './components/common/RevealScreen';
import FormPage from './pages/FormPage';
import _3DPreviewPage from './pages/3DPreviewPage';
import PalacePage from './pages/PalacePage';
import SouthIndianPage from './pages/SouthIndianPage';
import { useWedding, WeddingProvider } from './context/WeddingContext';
import './index.css';

const navItems = [
  { href: '#',          label: 'Hero' },
  { href: '#countdown', label: 'Countdown' },
  { href: '#venues',    label: 'Venues' },
  { href: '#timeline',  label: 'Timeline' },
  { href: '#story',     label: 'Our Story' },
  { href: '#dresscode', label: 'Dress Code' },
  { href: '#travel',    label: 'Travel' },
  { href: '#gallery',   label: 'Gallery' },
  { href: '#rsvp',      label: 'RSVP' },
];

function AppInner() {
  const [revealed, setRevealed] = useState(false);
  const { config } = useWedding();
  const { slug } = useParams();

  // If the slug in the URL doesn't match the one in config, show a 404 or redirect
  if (slug !== config.footer.slug) {
    return (
      <div className="min-h-screen bg-[#0a0907] flex flex-col items-center justify-center text-[#F7E7CE] font-sans">
        <h1 className="text-4xl mb-4 font-script">Invitation Not Found</h1>
        <p className="text-sm opacity-60 mb-8">The link you followed seems to be incorrect.</p>
      </div>
    );
  }

  return (
    <>
      {!revealed && <RevealScreen onReveal={() => setRevealed(true)} />}

      {/* Main site — scales in from slightly smaller once revealed */}
      <motion.div
        className="relative w-full min-h-screen"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
      <AudioPlayer />

      {/* Navigation dots — desktop only */}
      <nav className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-3">
        {navItems.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="group flex items-center gap-2 justify-end"
            aria-label={label}
          >
            <span
              className="text-xs font-sans font-light tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ color: 'rgba(212,175,55,0.7)', fontSize: '10px', letterSpacing: '0.15em' }}
            >
              {label}
            </span>
            <div
              className="w-1.5 h-1.5 rounded-full transition-all duration-300 group-hover:scale-150"
              style={{ background: 'rgba(212,175,55,0.35)' }}
            />
          </a>
        ))}
      </nav>

      {/* Sections */}
      <Hero />
      <CountdownTimer />
      <Divider />
      <VenueCards />
      <Divider />
      <Timeline />
      <Divider />
      <LoveStory />
      <Divider />
      {/* <DressCode />
      <Divider /> */}
      <TravelStay />
      <Divider />
      <Gallery />
      <Divider dark />
      {/* <RSVPForm /> */}
      <Footer />
      <AdminPanel />
      </motion.div>
    </>
  );
}

function App() {
  return (
    <WeddingProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/siddharth-anjali" replace />} />
        <Route path="/:slug" element={<AppInner />} />
        <Route path="/palace" element={<PalacePage />} />
        <Route path="/south-indian" element={<SouthIndianPage />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/3d-preview" element={<_3DPreviewPage />} />
      </Routes>
    </WeddingProvider>
  );
}

export default App;
