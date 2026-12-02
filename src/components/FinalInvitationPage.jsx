import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCornerSpray, MonogramSeal, OrnamentalDivider } from './FloralOrnaments';

export function FinalInvitationPage() {
  const finalInvitation = weddingConfig.finalInvitation;

  return (
    <section
      id="final-invitation"
      className="relative z-20 min-h-[100dvh] w-full flex items-center justify-center px-4 py-16 sm:py-20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[460px] w-[460px] sm:h-[620px] sm:w-[620px] rounded-full bg-gradient-to-br from-[#f8bbd0]/45 via-[#fff8fa]/70 to-[#d4af37]/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 34, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl rounded-[32px] p-[2px] shadow-[0_28px_80px_-20px_rgba(143,69,88,0.32)]"
        style={{
          background:
            'linear-gradient(135deg, #d4af37 0%, #f8bbd0 35%, #b76e79 70%, #e7c582 100%)',
        }}
      >
        <div className="relative rounded-[30px] paper-texture px-6 py-14 sm:px-12 sm:py-16 text-center overflow-hidden">
          <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[22px] border border-[#d4af37]/45" />
          <div className="pointer-events-none absolute inset-5 sm:inset-6 rounded-[18px] border border-[#b76e79]/25" />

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

          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#b76e79] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              {finalInvitation.eyebrow}
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            </span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18, duration: 0.75 }}
              className="mt-5 font-cursive text-5xl sm:text-7xl leading-[1.05] text-gold-gradient py-2 drop-shadow-sm"
            >
              {finalInvitation.heading}
            </motion.h2>

            <OrnamentalDivider className="my-6 sm:my-8" />

            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MonogramSeal />
            </motion.div>

            <p className="mt-6 max-w-md font-serif italic text-lg sm:text-2xl text-[#5c2a3a] leading-relaxed">
              “{finalInvitation.message}”
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#d4af37]/70" />
              <Heart className="w-5 h-5 fill-[#f48fb1] text-[#b76e79]" />
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#d4af37]/70" />
            </div>

            <p className="mt-6 text-[10px] sm:text-xs uppercase tracking-[0.24em] text-[#9b5260] font-medium">
              {finalInvitation.dateLabel}
            </p>
            <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#5c2a3a]">
              {finalInvitation.date}
            </p>

            <p className="mt-6 font-cursive text-3xl sm:text-4xl text-gold-gradient leading-tight py-1">
              {finalInvitation.signature}
            </p>
          </div>
        </div>
        
      </motion.div>
    </section>
      );
}
