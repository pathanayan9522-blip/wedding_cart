import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles, Hand } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCornerSpray, MonogramSeal, OrnamentalDivider } from './FloralOrnaments';

/**
 * Interactive Scratch-to-Reveal Pink Luxury Envelope Cover
 * Supports desktop mouse and mobile touch via unified Pointer Events + touch-action: none.
 * Automatically reveals the full invitation once ~55% of the foil is scratched off,
 * then plays a 3D envelope & card unfolding animation when "Tap to Open Invitation" is clicked.
 */
export function ScratchInvitationCover({ onOpenComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const lastCheckTimeRef = useRef(0);
  const initializedWidthRef = useRef(0);

  const [hasStarted, setHasStarted] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const threshold = weddingConfig.cover.scratchThresholdPercent || 55;

  // Draw the luxury rose-gold & blush pink metallic scratch foil onto the canvas
  const paintFoilLayer = useCallback((canvas, width, height) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'source-over';

    // Base metallic blush-to-rose-gold foil gradient
    const foilGrad = ctx.createLinearGradient(0, 0, width, height);
    foilGrad.addColorStop(0, '#f7cad9');
    foilGrad.addColorStop(0.28, '#e8a7be');
    foilGrad.addColorStop(0.52, '#f9dce6');
    foilGrad.addColorStop(0.78, '#d98ca4');
    foilGrad.addColorStop(1, '#ecc0ce');
    ctx.fillStyle = foilGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal silk texture lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.65, height);
      ctx.stroke();
    }

    // Delicate inner champagne-gold foil frame
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Center embossed medallion
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.24;

    const medalGrad = ctx.createRadialGradient(
      cx - radius * 0.25,
      cy - radius * 0.25,
      4,
      cx,
      cy,
      radius
    );
    medalGrad.addColorStop(0, '#fff5f8');
    medalGrad.addColorStop(0.55, '#e5b2c2');
    medalGrad.addColorStop(1, '#b76e79');

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = medalGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius - 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 248, 250, 0.8)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Foil prompt text
    ctx.fillStyle = '#5c2a3a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.max(12, Math.round(width * 0.042))}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText('SCRATCH HERE', cx, cy - 8);

    ctx.fillStyle = '#7b3e50';
    ctx.font = `italic ${Math.max(11, Math.round(width * 0.036))}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText('to reveal your invite', cx, cy + 12);

    // Tiny decorative gold sparkle dots on foil
    const sparkles = [
      [width * 0.18, height * 0.22],
      [width * 0.82, height * 0.24],
      [width * 0.2, height * 0.78],
      [width * 0.8, height * 0.76],
    ];
    ctx.fillStyle = 'rgba(255, 250, 235, 0.85)';
    sparkles.forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }, []);

  // Initialize and handle responsive width changes without wiping active scratches on minor mobile viewport shifts
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || isRevealed) return;

    const setupCanvas = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      // Only repaint if first setup or significant width change (e.g. orientation change) before reveal
      if (Math.abs(rect.width - initializedWidthRef.current) > 16) {
        initializedWidthRef.current = rect.width;
        paintFoilLayer(canvas, rect.width, rect.height);
        setScratchPercent(0);
        setHasStarted(false);
      }
    };

    setupCanvas();
    const observer = new ResizeObserver(setupCanvas);
    observer.observe(container);

    return () => observer.disconnect();
  }, [isRevealed, paintFoilLayer]);

  const computeScratchProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;

    const { width, height } = canvas;
    if (!width || !height) return 0;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    // Sample every 12th pixel (48 bytes stride) for instant mobile performance
    const stride = 48;
    let totalSampled = 0;
    let clearedSampled = 0;

    for (let i = 3; i < imageData.length; i += stride) {
      totalSampled += 1;
      if (imageData[i] < 128) {
        clearedSampled += 1;
      }
    }

    if (totalSampled === 0) return 0;
    return Math.min(100, Math.round((clearedSampled / totalSampled) * 100));
  }, []);

  const eraseAtPoint = useCallback((x, y, prevPoint) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = canvas.width / container.getBoundingClientRect().width || 1;
    const brushRadius = Math.max(22, Math.min(34, container.clientWidth * 0.085));

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushRadius * 2;

    if (prevPoint) {
      ctx.beginPath();
      ctx.moveTo(prevPoint.x, prevPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }, []);

  const getRelativeCoords = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const evaluateProgress = useCallback(
    (force = false) => {
      if (isRevealed) return;
      const now = performance.now();
      if (!force && now - lastCheckTimeRef.current < 110) return;
      lastCheckTimeRef.current = now;

      const percent = computeScratchProgress();
      setScratchPercent(percent);
      if (percent >= threshold) {
        setIsRevealed(true);
        isDrawingRef.current = false;
      }
    },
    [computeScratchProgress, isRevealed, threshold]
  );

  const handlePointerDown = (e) => {
    if (isRevealed || isOpening) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore on browsers where pointer capture is unavailable
    }

    const pt = getRelativeCoords(e);
    if (!pt) return;

    isDrawingRef.current = true;
    lastPointRef.current = pt;
    setHasStarted(true);
    eraseAtPoint(pt.x, pt.y, null);
    evaluateProgress(false);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isRevealed || isOpening) return;
    e.preventDefault();

    const pt = getRelativeCoords(e);
    if (!pt) return;

    eraseAtPoint(pt.x, pt.y, lastPointRef.current);
    lastPointRef.current = pt;
    evaluateProgress(false);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    evaluateProgress(true);
  };

  const handleOpenInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpenComplete();
    }, 1050);
  };

  return (
    <motion.section
      key="scratch-cover-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-8 sm:py-12 overflow-hidden"
    >
      {/* 3D Perspective Luxury Envelope Wrapper */}
      <div className="perspective-1500 w-full max-w-md mx-auto">
        <motion.div
          animate={
            isOpening
              ? {
                  rotateY: [0, 12, -165],
                  scale: [1, 1.04, 1.12],
                  opacity: [1, 1, 0],
                  y: [0, -10, -28],
                }
              : { rotateY: 0, scale: 1, opacity: 1, y: 0 }
          }
          transition={
            isOpening
              ? { duration: 1.05, ease: [0.4, 0, 0.2, 1] }
              : { duration: 0.7, ease: 'easeOut' }
          }
          className="preserve-3d relative rounded-[28px] p-[2px] shadow-[0_30px_75px_-15px_rgba(143,69,88,0.34)]"
          style={{
            background: 'linear-gradient(135deg, #e7c582 0%, #f8bbd0 45%, #b76e79 75%, #e7c582 100%)',
          }}
        >
          {/* Main Pink Luxury Envelope Body */}
          <div
            className="relative rounded-[26px] px-5 pt-10 pb-7 sm:px-8 sm:pt-12 sm:pb-9 overflow-hidden"
            style={{
              background:
                'linear-gradient(165deg, #fff5f8 0%, #fce4ec 42%, #f8d0de 100%)',
            }}
          >
            {/* Animated Top 3D Envelope Flap */}
            <motion.div
              aria-hidden="true"
              animate={isOpening ? { rotateX: -165, opacity: 0.6 } : { rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.75, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center' }}
              className="pointer-events-none absolute top-0 left-0 right-0 h-28 sm:h-32 z-10 overflow-hidden"
            >
              <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="w-full h-full">
                <defs>
                  <linearGradient id="flapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fde6ee" />
                    <stop offset="50%" stopColor="#f5c6d6" />
                    <stop offset="100%" stopColor="#eeb3c7" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L400,0 L200,98 Z"
                  fill="url(#flapGrad)"
                  stroke="#d4af37"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Corner Florals */}
            <FloralCornerSpray className="absolute -top-2 -left-2 w-24 h-24 sm:w-28 sm:h-28 opacity-85 z-10" />
            <FloralCornerSpray
              flipX
              className="absolute -top-2 -right-2 w-24 h-24 sm:w-28 sm:h-28 opacity-85 z-10"
            />

            {/* Envelope Header Content */}
            <div className="relative z-20 text-center">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.55 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-white/80 px-4 py-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#8d4a5c] shadow-sm backdrop-blur-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{weddingConfig.cover.badge}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.65 }}
                className="mt-4 font-cursive text-5xl sm:text-6xl text-gold-gradient leading-tight py-1 drop-shadow-sm"
              >
                {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
              </motion.h1>

              {/* Instruction Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-1.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-serif italic text-[#7a3f50]"
              >
                {!isRevealed ? (
                  <motion.span
                    animate={{ opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Hand className="w-3.5 h-3.5 text-[#b76e79] animate-pulse" />
                    <span>{weddingConfig.cover.instruction}</span>
                  </motion.span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#9b5260] font-medium not-italic">
                    <Heart className="w-3.5 h-3.5 fill-[#f48fb1] text-[#b76e79]" />
                    <span>Invitation Revealed!</span>
                  </span>
                )}
              </motion.div>
            </div>

            {/* Interactive Scratch Window */}
            <div className="relative z-20 mt-5">
              <div
                ref={containerRef}
                className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden gold-hairline-frame paper-texture select-none"
              >
                {/* Underlying Revealed Luxury Card Design */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 py-4 text-center">
                  <div className="absolute inset-2 rounded-xl border border-[#d4af37]/45 pointer-events-none" />
                  <div className="absolute inset-3 rounded-lg border border-[#b76e79]/25 pointer-events-none" />

                  <p className="font-serif text-sm sm:text-base text-[#8d4a5c] tracking-wide">
                    {weddingConfig.blessing.arabic}
                  </p>

                  <OrnamentalDivider className="my-1.5 max-w-[170px]" />

                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-[#9b5260] font-medium">
                    {weddingConfig.invitation.ceremonyTag}
                  </p>

                  <p className="mt-1 font-cursive text-3xl sm:text-4xl text-[#5c2a3a]">
                    {weddingConfig.couple.bride}{' '}
                    <span className="text-[#d4af37] text-2xl sm:text-3xl">&amp;</span>{' '}
                    {weddingConfig.couple.groom}
                  </p>

                  <p className="mt-1.5 font-serif text-xs sm:text-sm font-medium text-[#7a3f50]">
                    {weddingConfig.details.weddingDate} &bull; {weddingConfig.details.weddingTime}
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-[#9b5260] line-clamp-1 max-w-[90%]">
                    {weddingConfig.details.weddingVenue}
                  </p>
                </div>

                {/* HTML5 Canvas Scratch Foil Layer */}
                <motion.canvas
                  ref={canvasRef}
                  aria-label="Scratch off layer to reveal wedding invitation"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  animate={{
                    opacity: isRevealed ? 0 : 1,
                    scale: isRevealed ? 1.03 : 1,
                  }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  style={{ touchAction: 'none' }}
                  className={`absolute inset-0 w-full h-full z-10 ${
                    isRevealed ? 'pointer-events-none' : 'cursor-crosshair'
                  }`}
                />

                {/* Subtle shimmer sweep before scratching begins */}
                {!hasStarted && !isRevealed && (
                  <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                    <div className="animate-shimmer h-full w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                  </div>
                )}
              </div>

              {/* Scratch Progress Indicator (shown while scratching) */}
              <div className="mt-3 flex items-center justify-between text-[11px] text-[#8d4a5c]/80 px-1">
                <span>
                  {isRevealed
                    ? 'Ready to open your card'
                    : hasStarted
                      ? `Scratched ${Math.min(100, Math.round((scratchPercent / threshold) * 100))}%`
                      : 'Swipe across the rose-gold seal'}
                </span>
                <span className="font-medium text-[#b76e79]">
                  {isRevealed ? '100%' : `${scratchPercent}% / ${threshold}%`}
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-white/70 overflow-hidden border border-[#f8bbd0]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#f48fb1] via-[#b76e79] to-[#d4af37]"
                  animate={{
                    width: isRevealed
                      ? '100%'
                      : `${Math.min(100, Math.round((scratchPercent / threshold) * 100))}%`,
                  }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </div>

            {/* Action Area: "Tap to Open Invitation" blooms prominently after scratching */}
            <div className="relative z-20 mt-6 min-h-[58px] flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                {isRevealed ? (
                  <motion.button
                    key="open-invitation-btn"
                    type="button"
                    onClick={handleOpenInvitation}
                    initial={{ opacity: 0, y: 14, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide text-white shadow-[0_14px_30px_-6px_rgba(183,110,121,0.55)] cursor-pointer overflow-hidden"
                    style={{
                      background:
                        'linear-gradient(135deg, #c97d8a 0%, #b76e79 50%, #c9a050 100%)',
                    }}
                  >
                    <span className="animate-shimmer pointer-events-none absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    <Sparkles className="w-4 h-4 text-[#fff5d6]" />
                    <span>{weddingConfig.cover.openButtonText}</span>
                    <Heart className="w-4 h-4 fill-white/85 text-white transition-transform group-hover:scale-110" />
                  </motion.button>
                ) : (
                  <motion.div
                    key="seal-waiting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <MonogramSeal className="scale-90" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
