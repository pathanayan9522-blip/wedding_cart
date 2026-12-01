import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Heart, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './FloralOrnaments';

/**
 * Couple Photo Gallery with luxury rose-gold arch frames and interactive Lightbox
 */
export function PhotoGallery() {
  const photos = weddingConfig.gallery || [];
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(
    (e) => {
      e?.stopPropagation();
      setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
    },
    [photos.length]
  );

  const showNext = useCallback(
    (e) => {
      e?.stopPropagation();
      setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
    },
    [photos.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  if (photos.length === 0) return null;

  return (
    <section className="relative z-20 w-full max-w-5xl mx-auto px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="text-center"
      >
        <span className="text-xs uppercase tracking-[0.28em] text-[#b76e79] font-medium">
          Cherished Moments
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#5c2a3a]">
          Our Story in Frames
        </h2>
        <OrnamentalDivider className="mt-4" />
        <p className="mt-3 font-serif italic text-base sm:text-lg text-[#7a3f50]/90 max-w-md mx-auto">
          A glimpse into the warmth, love, and elegance leading up to our forever.
        </p>
      </motion.div>

      {/* Responsive Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
        {photos.map((photo, index) => (
          <motion.button
            key={photo.id || index}
            type="button"
            onClick={() => setSelectedIndex(index)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col text-left rounded-t-[110px] rounded-b-2xl p-2 bg-white/85 gold-hairline-frame overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b76e79]"
          >
            <div className="relative w-full aspect-[3/4] rounded-t-[102px] rounded-b-xl overflow-hidden bg-[#fce4ec]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4a2530]/60 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />

              {/* Top Expand Icon */}
              <span className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#5c2a3a] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm backdrop-blur-sm">
                <Expand className="w-3.5 h-3.5" />
              </span>

              {/* Caption Overlay */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                {photo.tag && (
                  <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#fce4ec] font-medium">
                    {photo.tag}
                  </span>
                )}
                <p className="font-serif text-lg leading-tight text-white drop-shadow-sm">
                  {photo.caption}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && photos[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c121b]/85 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery preview"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-[#fff8fa] p-3 sm:p-4 shadow-2xl border border-[#d4af37]/50"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="absolute -top-3 -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#5c2a3a] shadow-lg border border-[#f8bbd0] hover:bg-[#fce4ec] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#fce4ec]">
                <img
                  src={photos[selectedIndex].src}
                  alt={photos[selectedIndex].alt}
                  className="w-full h-full object-cover"
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#5c2a3a] shadow-md backdrop-blur-sm hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#5c2a3a] shadow-md backdrop-blur-sm hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#5c2a3a]">
                    {photos[selectedIndex].caption}
                  </p>
                  {photos[selectedIndex].tag && (
                    <p className="text-xs uppercase tracking-[0.2em] text-[#b76e79]">
                      {photos[selectedIndex].tag}
                    </p>
                  )}
                </div>
                <Heart className="w-5 h-5 fill-[#f48fb1] text-[#b76e79]" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
