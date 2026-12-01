import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AmbientParticles } from './components/AmbientParticles';
import { FinalInvitationPage } from './components/FinalInvitationPage';
import { MainInvitationHero } from './components/MainInvitationHero';
import { MusicToggle } from './components/MusicToggle';
import { PhotoGallery } from './components/PhotoGallery';
import { ScratchInvitationCover } from './components/ScratchInvitationCover';
import { ShareAndClosing } from './components/ShareAndClosing';
import { WeddingDetails } from './components/WeddingDetails';
import { weddingConfig } from './config/weddingConfig';
import { musicEngine } from './utils/romanticMusicEngine';

export default function App() {
  const [isCardOpened, setIsCardOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [coverSessionKey, setCoverSessionKey] = useState(0);

  // Stop synthesized/audio playback cleanly on unmount
  useEffect(() => {
    return () => {
      musicEngine.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    const nextState = musicEngine.toggle(weddingConfig.music.audioUrl);
    setIsMusicPlaying(nextState);
  };

  const handleOpenComplete = () => {
    setIsCardOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReplayScratch = () => {
    setIsCardOpened(false);
    setCoverSessionKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToDetails = () => {
    const el = document.getElementById('wedding-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full bg-luxury-floral text-[#4a2530] overflow-x-clip">
      {/* Ambient Floating Rose Petals, Gold Sparkles & Subtle Hearts */}
      <AmbientParticles intensity={isCardOpened ? 'celebration' : 'normal'} />

      {/* User-Controlled Music Toggle (No autoplay before user interaction) */}
      <MusicToggle isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />

      <AnimatePresence mode="wait">
        {!isCardOpened ? (
          <ScratchInvitationCover
            key={`cover-${coverSessionKey}`}
            onOpenComplete={handleOpenComplete}
          />
        ) : (
          <motion.main
            key="main-invitation"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="relative z-20 flex flex-col items-center w-full"
          >
            <MainInvitationHero onScrollToDetails={scrollToDetails} />
            <WeddingDetails />
            <PhotoGallery />
            <ShareAndClosing onReplayScratch={handleReplayScratch} />
            <FinalInvitationPage />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
