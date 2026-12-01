import { useMemo } from 'react';

/**
 * Lightweight, GPU-accelerated ambient floating rose petals, subtle sparkles,
 * and delicate rising hearts. Designed for 60fps mobile & desktop performance.
 */
export function AmbientParticles({ intensity = 'normal' }) {
  const petalCount = intensity === 'celebration' ? 16 : 10;
  const sparkleCount = intensity === 'celebration' ? 18 : 12;
  const heartCount = intensity === 'celebration' ? 8 : 5;

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: `petal-${i}`,
        left: `${(i * 9.7 + 4) % 94}%`,
        size: 12 + ((i * 5) % 10),
        duration: `${12 + ((i * 3) % 8)}s`,
        delay: `${-((i * 2.3) % 12)}s`,
        driftX: `${(i % 2 === 0 ? 1 : -1) * (25 + ((i * 11) % 45))}px`,
        spinDeg: `${180 + ((i * 45) % 180)}deg`,
        variant: i % 3,
      })),
    [petalCount]
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: sparkleCount }, (_, i) => ({
        id: `sparkle-${i}`,
        left: `${(i * 13.3 + 6) % 92}%`,
        top: `${(i * 17.1 + 8) % 88}%`,
        size: 8 + ((i * 3) % 8),
        duration: `${2.8 + ((i * 0.7) % 2.4)}s`,
        delay: `${(i * 0.45) % 3}s`,
      })),
    [sparkleCount]
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: heartCount }, (_, i) => ({
        id: `heart-${i}`,
        left: `${(i * 19 + 8) % 88}%`,
        bottom: `${6 + ((i * 11) % 24)}%`,
        size: 12 + ((i * 3) % 8),
        duration: `${6.5 + ((i * 1.4) % 4)}s`,
        delay: `${-((i * 1.9) % 6)}s`,
        driftX: `${(i % 2 === 0 ? 1 : -1) * (12 + ((i * 7) % 20))}px`,
      })),
    [heartCount]
  );

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    >
      {/* Falling Rose Petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal-particle absolute -top-8"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            '--duration': p.duration,
            '--delay': p.delay,
            '--drift-x': p.driftX,
            '--spin-deg': p.spinDeg,
          }}
        >
          <svg viewBox="0 0 24 30" className="w-full h-full drop-shadow-sm">
            <path
              d="M12 2C18 6 22 14 19 22C16 28 8 28 5 22C2 14 6 6 12 2Z"
              fill={p.variant === 0 ? '#f8bbd0' : p.variant === 1 ? '#f48fb1' : '#fce4ec'}
              fillOpacity="0.72"
            />
          </svg>
        </div>
      ))}

      {/* Twinkling Gold Sparkles */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle-particle absolute"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            '--duration': s.duration,
            '--delay': s.delay,
          }}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <path
              d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
              fill="#d4af37"
              fillOpacity="0.55"
            />
          </svg>
        </div>
      ))}

      {/* Gentle Floating Hearts */}
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart-particle absolute"
          style={{
            left: h.left,
            bottom: h.bottom,
            width: `${h.size}px`,
            height: `${h.size}px`,
            '--duration': h.duration,
            '--delay': h.delay,
            '--drift-x': h.driftX,
          }}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="#b76e79"
              fillOpacity="0.32"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
