import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation, Sparkles, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getGoogleMapsLink, weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './FloralOrnaments';

function calculateTimeRemaining(targetISO) {
  const targetMs = new Date(targetISO).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function CountdownBox({ label, value }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#d4af37]/40 bg-white/85 px-2.5 py-3.5 sm:px-4 sm:py-5 shadow-[0_10px_28px_-10px_rgba(183,110,121,0.28)] backdrop-blur-sm">
      <div className="relative h-9 sm:h-12 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-gold-gradient tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#8d4a5c]">
        {label}
      </span>
    </div>
  );
}

/**
 * Wedding Details Section
 * Displays editable Date, Day, Time, Venue, Full Address, Ceremony Schedule,
 * live updating Countdown Timer, and Google Maps "View Location" action.
 */
export function WeddingDetails() {
  const [countdown, setCountdown] = useState(() =>
    calculateTimeRemaining(weddingConfig.details.countdownTargetISO)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(calculateTimeRemaining(weddingConfig.details.countdownTargetISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const detailItems = [
    {
      icon: Calendar,
      label: 'Wedding Date',
      value: weddingConfig.details.weddingDate,
    },
    {
      icon: Sun,
      label: 'Wedding Day',
      value: weddingConfig.details.weddingDay,
    },
    {
      icon: Clock,
      label: 'Wedding Time',
      value: weddingConfig.details.weddingTime,
    },
    {
      icon: Sparkles,
      label: 'Wedding Venue',
      value: weddingConfig.details.weddingVenue,
    },
  ];

  const mapsUrl = getGoogleMapsLink();

  return (
    <section
      id="wedding-details"
      className="relative z-20 w-full max-w-4xl mx-auto px-4 py-14 sm:py-20"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="text-center"
      >
        <span className="text-xs uppercase tracking-[0.28em] text-[#b76e79] font-medium">
          Save The Date
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#5c2a3a]">
          Wedding Celebration Details
        </h2>
        <OrnamentalDivider className="mt-4" />
      </motion.div>

      {/* Live Countdown Timer */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-10"
      >
        <p className="text-center font-serif italic text-base sm:text-lg text-[#7a3f50] mb-4">
          {countdown.isPast
            ? 'The blessed celebration has arrived!'
            : 'Counting every moment until we celebrate together'}
        </p>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-xl mx-auto">
          <CountdownBox label="Days" value={countdown.days} />
          <CountdownBox label="Hours" value={countdown.hours} />
          <CountdownBox label="Minutes" value={countdown.minutes} />
          <CountdownBox label="Seconds" value={countdown.seconds} />
        </div>
      </motion.div>

      {/* Details Card Grid */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.15 }}
        className="mt-10 rounded-[28px] paper-texture gold-hairline-frame p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {detailItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-[#f8bbd0]/70 bg-white/75 p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#fce4ec] to-[#f8bbd0] border border-[#d4af37]/40 text-[#9b5260] shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#9b5260] font-medium">
                    {item.label}
                  </p>
                  <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#4a2530] break-words">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Address & Google Maps CTA */}
        {/* <div className="mt-5 sm:mt-6 rounded-2xl border border-[#d4af37]/35 bg-white/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#fce4ec] to-[#f8bbd0] border border-[#d4af37]/40 text-[#9b5260] shadow-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9b5260] font-medium">
                Full Address
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl text-[#4a2530] leading-snug">
                {weddingConfig.details.fullAddress}
              </p>
            </div>
          </div>

          <motion.a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_25px_-8px_rgba(183,110,121,0.55)] transition-all"
            style={{
              background: 'linear-gradient(135deg, #c97d8a 0%, #b76e79 55%, #c9a050 100%)',
            }}
          >
            <Navigation className="w-4 h-4" />
            <span>View Location</span>
          </motion.a>
        </div> */}

        {/* Ceremony Schedule Highlights */}
        {weddingConfig.events?.length > 0 && (
          <div className="mt-6 pt-6 border-t border-[#d4af37]/25 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {weddingConfig.events.map((ev) => (
              <div
                key={ev.title}
                className="rounded-2xl bg-[#fdf2f5]/75 border border-[#f8bbd0]/60 px-5 py-4 text-center sm:text-left"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h3 className="font-serif text-lg font-semibold text-[#5c2a3a]">
                    {ev.title}
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#b76e79]">
                    {ev.time}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#7a3f50]/85">{ev.note}</p>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
