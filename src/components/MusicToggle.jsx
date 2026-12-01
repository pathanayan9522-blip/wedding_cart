import { motion } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Floating Music ON/OFF button.
 * Strictly requires user click interaction before starting audio.
 */
export function MusicToggle({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label={isPlaying ? 'Turn background music off' : 'Turn background music on'}
      aria-pressed={isPlaying}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-white/85 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#5c2a3a] shadow-[0_8px_24px_rgba(183,110,121,0.22)] backdrop-blur-md transition-colors hover:bg-[#fff8fa] cursor-pointer"
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#f8bbd0] to-[#b76e79] text-white shadow-inner">
        {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        {isPlaying && (
          <motion.span
            className="absolute inset-0 rounded-full border border-[#d4af37]"
            animate={{ scale: [1, 1.45], opacity: [0.65, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </span>

      <span className="hidden xs:inline sm:inline tracking-wide">
        {isPlaying ? weddingConfig.music.labelOn : weddingConfig.music.labelOff}
      </span>

      {/* Animated Equalizer Bars when playing */}
      {isPlaying ? (
        <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
          {[0, 1, 2].map((bar) => (
            <motion.span
              key={bar}
              className="w-0.5 rounded-full bg-[#b76e79]"
              animate={{ height: ['35%', '100%', '45%'] }}
              transition={{
                duration: 0.7 + bar * 0.15,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
            />
          ))}
        </span>
      ) : (
        <Music className="h-3.5 w-3.5 text-[#b76e79]/75 sm:hidden" />
      )}
    </motion.button>
  );
}
