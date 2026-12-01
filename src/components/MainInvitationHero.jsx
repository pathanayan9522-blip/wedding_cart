import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Heart, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCornerSpray, OrnamentalDivider } from './FloralOrnaments';

/**
 * Full-screen Main Wedding Invitation Hero Card
 * Features Islamic pointed arch filigree, golden borders, subtle parallax,
 * and smooth fade-in / slide-up typography animations.
 */
export function MainInvitationHero({ onScrollToDetails }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const floralParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-14 sm:py-20 overflow-hidden"
    >
      {/* Subtle Parallax Background Halo */}
      <motion.div
        style={{ y: floralParallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] rounded-full bg-gradient-to-br from-[#f8bbd0]/35 via-[#fce4ec]/40 to-[#d4af37]/15 blur-3xl" />
      </motion.div>

      {/* Main Luxury Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-full max-w-2xl mx-auto rounded-[32px] p-[2px] shadow-[0_28px_80px_-20px_rgba(143,69,88,0.3)]"
        style={{
          y: cardParallaxY,
          background:
            'linear-gradient(135deg, #d4af37 0%, #f8bbd0 35%, #b76e79 70%, #e7c582 100%)',
        }}
      >
        <div className="relative rounded-[30px] paper-texture px-6 py-12 sm:px-12 sm:py-16 text-center overflow-hidden">
          {/* Double Inner Champagne-Gold Ornamental Frame */}
          <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[22px] border border-[#d4af37]/45" />
          <div className="pointer-events-none absolute inset-5 sm:inset-6 rounded-[18px] border border-[#b76e79]/25" />

          {/* Subtle Islamic Arch Silhouette Behind Header */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 440"
            className="pointer-events-none absolute inset-x-0 top-3 mx-auto w-[86%] max-w-[360px] opacity-20"
            fill="none"
          >
            <path
              d="M24 430V180C24 95 98 42 180 12C262 42 336 95 336 180V430"
              stroke="#d4af37"
              strokeWidth="1.5"
            />
            <path
              d="M36 430V184C36 106 104 56 180 28C256 56 324 106 324 184V430"
              stroke="#b76e79"
              strokeWidth="0.9"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Animated Floral Corners */}
          <FloralCornerSpray className="absolute -top-2 -left-2 w-28 h-28 sm:w-36 sm:h-36 opacity-90" />
          <FloralCornerSpray
            flipX
            className="absolute -top-2 -right-2 w-28 h-28 sm:w-36 sm:h-36 opacity-90"
          />
          <FloralCornerSpray
            flipY
            className="absolute -bottom-2 -left-2 w-24 h-24 sm:w-32 sm:h-32 opacity-75"
          />
          <FloralCornerSpray
            flipX
            flipY
            className="absolute -bottom-2 -right-2 w-24 h-24 sm:w-32 sm:h-32 opacity-75"
          />

          {/* Card Typography Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Bismillah Blessing */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="flex flex-col items-center"
            >
              <p className="font-serif text-xl sm:text-2xl text-[#8d4a5c] tracking-wide">
                {weddingConfig.blessing.arabic}
              </p>
              <p className="mt-1 text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#9b5260]/80">
                {weddingConfig.blessing.transliteration}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="w-full my-5 sm:my-6"
            >
              <OrnamentalDivider />
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="font-serif text-lg sm:text-2xl uppercase tracking-[0.22em] text-[#7a3f50] font-medium"
            >
              {weddingConfig.invitation.heading}
            </motion.h2>

            {/* Couple Names */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.85 }}
              className="my-5 sm:my-7 flex flex-col items-center"
            >
              <h1 className="font-cursive text-6xl sm:text-7xl md:text-8xl text-gold-gradient leading-none py-1 drop-shadow-sm">
                {weddingConfig.couple.bride}
              </h1>

              <div className="my-2 sm:my-3 flex items-center gap-3">
                <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#d4af37]/70" />
                <motion.span
                  animate={{ scale: [1, 1.16, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#fce4ec] border border-[#d4af37]/50 text-[#b76e79] shadow-sm font-serif italic text-lg"
                >
                  &amp;
                </motion.span>
                <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#d4af37]/70" />
              </div>

              <h1 className="font-cursive text-6xl sm:text-7xl md:text-8xl text-gold-gradient leading-none py-1 drop-shadow-sm">
                {weddingConfig.couple.groom}
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78, duration: 0.7 }}
              className="max-w-md font-serif italic text-base sm:text-xl text-[#5c2a3a] leading-relaxed"
            >
              {weddingConfig.invitation.subtitle}
            </motion.p>

            {/* Ceremony Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.92, duration: 0.6 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-white/75 px-5 py-2 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#8d4a5c] shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>{weddingConfig.invitation.ceremonyTag}</span>
              <Heart className="w-3.5 h-3.5 fill-[#f48fb1] text-[#b76e79]" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Down Prompt */}
      <motion.button
        type="button"
        onClick={onScrollToDetails}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.6 }}
        className="relative z-20 mt-8 inline-flex flex-col items-center gap-1 text-xs uppercase tracking-[0.22em] text-[#8d4a5c]/80 hover:text-[#5c2a3a] transition-colors cursor-pointer"
        aria-label="Scroll to wedding details"
      >
        <span>Wedding Details</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-[#b76e79]" />
        </motion.span>
      </motion.button>
    </section>
  );
}
