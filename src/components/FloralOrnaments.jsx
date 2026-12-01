import { motion } from 'framer-motion';

/**
 * Delicate blush pink rose & champagne gold botanical corner spray.
 */
export function FloralCornerSpray({ className = '', flipX = false, flipY = false }) {
  const scaleTransform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;

  return (
    <motion.svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: scaleTransform }}
      animate={{ rotate: [0, 1.4, 0, -1.2, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="roseOuter" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff0f5" />
          <stop offset="55%" stopColor="#f8bbd0" />
          <stop offset="100%" stopColor="#d4899a" />
        </radialGradient>
        <radialGradient id="roseInner" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#fce4ec" />
          <stop offset="70%" stopColor="#f48fb1" />
          <stop offset="100%" stopColor="#b76e79" />
        </radialGradient>
        <linearGradient id="goldStem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#b76e79" />
        </linearGradient>
      </defs>

      {/* Delicate golden botanical stems */}
      <path
        d="M14 148 C30 100, 48 62, 118 22"
        stroke="url(#goldStem)"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M22 118 C46 105, 86 88, 146 54"
        stroke="url(#goldStem)"
        strokeWidth="1"
        strokeOpacity="0.55"
      />

      {/* Sage & rose-gold leaves */}
      <path d="M52 72 C68 58, 88 58, 96 66 C80 76, 62 78, 52 72Z" fill="#e5b8b7" fillOpacity="0.45" />
      <path d="M78 44 C92 28, 110 24, 122 30 C108 42, 92 48, 78 44Z" fill="#d4af37" fillOpacity="0.28" />
      <path d="M28 96 C14 82, 14 66, 22 56 C32 68, 36 84, 28 96Z" fill="#e5b8b7" fillOpacity="0.42" />
      <path d="M98 78 C116 68, 132 72, 142 82 C126 90, 110 88, 98 78Z" fill="#f8bbd0" fillOpacity="0.55" />

      {/* Main Blush Rose */}
      <g transform="translate(46, 46)">
        <circle cx="0" cy="0" r="24" fill="url(#roseOuter)" />
        <path
          d="M-16,-6 C-12,-20 12,-20 16,-6 C20,8 8,20 -4,18 C-16,16 -20,4 -16,-6Z"
          fill="url(#roseInner)"
          fillOpacity="0.82"
        />
        <path
          d="M-9,-4 C-6,-12 7,-12 9,-3 C11,6 3,12 -4,10 C-10,8 -12,1 -9,-4Z"
          fill="#fff5f8"
          fillOpacity="0.72"
        />
        <path
          d="M-4,-2 C-2,-6 4,-6 5,-1 C6,3 2,6 -2,5 C-5,4 -5,0 -4,-2Z"
          fill="#b76e79"
          fillOpacity="0.65"
        />
      </g>

      {/* Secondary Rose Bud Top-Right */}
      <g transform="translate(108, 28)">
        <circle cx="0" cy="0" r="14" fill="url(#roseOuter)" />
        <path
          d="M-8,-2 C-6,-10 6,-10 8,-2 C10,6 4,10 -2,9 C-8,8 -10,2 -8,-2Z"
          fill="url(#roseInner)"
          fillOpacity="0.78"
        />
        <circle cx="0" cy="0" r="4" fill="#fff5f8" fillOpacity="0.8" />
      </g>

      {/* Secondary Rose Bud Lower-Left */}
      <g transform="translate(26, 112)">
        <circle cx="0" cy="0" r="13" fill="url(#roseOuter)" />
        <path
          d="M-7,-2 C-5,-9 5,-9 7,-2 C9,5 3,9 -2,8 C-7,7 -9,2 -7,-2Z"
          fill="url(#roseInner)"
          fillOpacity="0.78"
        />
        <circle cx="0" cy="0" r="3.5" fill="#fff5f8" fillOpacity="0.8" />
      </g>

      {/* Pearl & Gold Sparkle Accents */}
      <circle cx="136" cy="24" r="2.2" fill="#d4af37" fillOpacity="0.75" />
      <circle cx="152" cy="48" r="1.8" fill="#d4af37" fillOpacity="0.6" />
      <circle cx="20" cy="144" r="2.2" fill="#d4af37" fillOpacity="0.75" />
      <circle cx="72" cy="18" r="2" fill="#fff" fillOpacity="0.9" />
    </motion.svg>
  );
}

/**
 * Ornamental Champagne-Gold Islamic Mandala / Arch Divider
 */
export function OrnamentalDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-xs mx-auto ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/65 to-[#b76e79]/70" />
      <svg width="42" height="24" viewBox="0 0 42 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M21 2L24.5 8.5L31 12L24.5 15.5L21 22L17.5 15.5L11 12L17.5 8.5L21 2Z"
          stroke="#c9a050"
          strokeWidth="1.2"
          fill="#fce4ec"
          fillOpacity="0.75"
        />
        <circle cx="21" cy="12" r="2.5" fill="#b76e79" />
        <circle cx="6" cy="12" r="1.6" fill="#d4af37" />
        <circle cx="36" cy="12" r="1.6" fill="#d4af37" />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/65 to-[#b76e79]/70" />
    </div>
  );
}

/**
 * Rose-Gold Monogram Wax Seal ("S & U")
 */
export function MonogramSeal({ className = '' }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full shadow-lg ${className}`}
      style={{
        background: 'radial-gradient(circle at 32% 28%, #f8bbd0 0%, #c88a92 48%, #9b5260 100%)',
        boxShadow:
          '0 10px 25px rgba(155, 82, 96, 0.38), inset 0 2px 5px rgba(255,255,255,0.65), inset 0 -3px 8px rgba(92,42,58,0.45)',
      }}
    >
      <div className="w-[82%] h-[82%] rounded-full border border-[#f3e5ab]/70 flex flex-col items-center justify-center">
        <span className="font-cursive text-xl sm:text-2xl text-[#fff8fa] leading-none drop-shadow-sm">
          S &amp; U
        </span>
      </div>
    </div>
  );
}
