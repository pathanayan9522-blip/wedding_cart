import { motion } from 'framer-motion';
import { Check, Copy, Heart, RotateCcw, Share2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCornerSpray, MonogramSeal, OrnamentalDivider } from './FloralOrnaments';

/**
 * WhatsApp Share Section & Luxury Closing Card
 */
export function ShareAndClosing({ onReplayScratch }) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return '';
  };

  const handleWhatsAppShare = () => {
    const currentUrl = getShareUrl();
    const message = weddingConfig.whatsapp.buildMessage(currentUrl);
    const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = async () => {
    const currentUrl = getShareUrl();
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = currentUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer className="relative z-20 w-full max-w-3xl mx-auto px-4 pt-10 pb-16 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="relative rounded-[32px] p-[2px] shadow-[0_26px_70px_-18px_rgba(143,69,88,0.28)]"
        style={{
          background:
            'linear-gradient(135deg, #e7c582 0%, #f8bbd0 45%, #b76e79 75%, #d4af37 100%)',
        }}
      >
        <div className="relative rounded-[30px] paper-texture px-6 py-12 sm:px-12 sm:py-14 text-center overflow-hidden">
          <FloralCornerSpray
            flipY
            className="absolute -bottom-2 -left-2 w-24 h-24 sm:w-32 sm:h-32 opacity-75"
          />
          <FloralCornerSpray
            flipX
            flipY
            className="absolute -bottom-2 -right-2 w-24 h-24 sm:w-32 sm:h-32 opacity-75"
          />

          {/* Share Section */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.26em] text-[#b76e79] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Spread the Joy</span>
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            </span>

            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#5c2a3a]">
              Share With Loved Ones
            </h2>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <motion.button
                type="button"
                onClick={handleWhatsAppShare}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_14px_28px_-8px_rgba(183,110,121,0.55)] cursor-pointer"
                style={{
                  background:
                    'linear-gradient(135deg, #c97d8a 0%, #b76e79 55%, #c9a050 100%)',
                }}
              >
                <Share2 className="w-4 h-4" />
                <span>{weddingConfig.whatsapp.buttonText}</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={handleCopyLink}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 bg-white/85 px-6 py-3.5 text-sm font-medium text-[#5c2a3a] shadow-sm hover:bg-[#fff8fa] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#b76e79]" />
                    <span>Copy Invite Link</span>
                  </>
                )}
              </motion.button>
            </div>

            <OrnamentalDivider className="my-8 sm:my-10" />

            {/* Closing Blessing & Signature */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-4"
            >
              <MonogramSeal />
            </motion.div>

            <p className="max-w-md font-serif italic text-lg sm:text-2xl text-[#5c2a3a] leading-relaxed">
              &ldquo;{weddingConfig.closing.message}&rdquo;
            </p>

            <p className="mt-5 font-cursive text-4xl sm:text-5xl text-gold-gradient leading-tight py-1">
              {weddingConfig.closing.signature}
            </p>

            <div className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#9b5260]/80">
              <Heart className="w-3.5 h-3.5 fill-[#f48fb1] text-[#b76e79]" />
              <span>Made with Duas &amp; Love</span>
              <Heart className="w-3.5 h-3.5 fill-[#f48fb1] text-[#b76e79]" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subtle Replay Scratch Card Option */}
      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={onReplayScratch}
          className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#7a3f50] hover:bg-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#b76e79]" />
          <span>Replay Scratch Card</span>
        </button>
      </div>
    </footer>
  );
}
