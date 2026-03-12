import { useState, useRef, useEffect } from 'react';
import { Pause, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay blocked — user interaction required
      });
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <audio ref={audioRef} loop src="/assets/romantic-bgm.mp3" />

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="px-4 py-3 text-right"
            style={{
              background: 'rgba(13, 11, 8, 0.92)',
              border: '1px solid rgba(212,175,55,0.2)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <p className="font-serif italic text-white text-xs mb-0.5">Kalyana Malai</p>
            <p className="text-xs tracking-wide font-sans font-light" style={{ color: 'rgba(215,181,56,0.6)', fontSize: '10px' }}>
              Carnatic Instrumental
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={togglePlay}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className="relative flex items-center justify-center"
        style={{
          width: 48,
          height: 48,
          background: 'rgba(13, 11, 8, 0.92)',
          border: '1px solid rgba(212,175,55,0.35)',
          backdropFilter: 'blur(10px)',
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {/* Pulse ring when playing */}
        {isPlaying && (
          <motion.div
            className="absolute inset-0"
            style={{ border: '1px solid rgba(212,175,55,0.2)' }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          />
        )}

        {isPlaying ? (
          <Pause size={16} style={{ color: '#D4AF37' }} />
        ) : (
          <Music size={16} style={{ color: 'rgba(212,175,55,0.7)' }} />
        )}
      </motion.button>
    </div>
  );
}
