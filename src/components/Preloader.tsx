import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

interface PreloaderProps {
  onComplete: () => void;
}

const BRAND_LETTERS = 'HARISH PHOTO STUDIOS'.split('');

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotionPref();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const timer = setTimeout(() => {
        setExiting(true);
        setTimeout(onComplete, 200);
      }, 150);
      return () => clearTimeout(timer);
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 550);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#241A16] text-[#F5EFE5] overflow-hidden select-none"
          aria-label="Loading Harish Photo Studios"
          role="status"
        >
          {/* Ambient radial mocha glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(96,70,56,0.45)_0%,rgba(36,26,22,0.98)_70%)]"
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Animated Champagne Gold Camera Aperture */}
            <motion.div
              initial={reducedMotion ? false : { scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <svg
                viewBox="0 0 220 140"
                className="h-24 w-40 md:h-28 md:w-48"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M32 38h50l16-20c2.3-3 5.2-4.5 9-4.5h22c3.8 0 6.7 1.5 9 4.5l16 20h34c8 0 14 6 14 14v52c0 8-6 14-14 14H32c-8 0-14-6-14-14V52c0-8 6-14 14-14Z"
                  stroke="#E8D5AE"
                  strokeWidth="2"
                  strokeOpacity="0.85"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: 'easeInOut' }}
                />
                <path
                  d="M45 38v-7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v7"
                  stroke="#E8D5AE"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <rect
                  x="169"
                  y="48"
                  width="19"
                  height="10"
                  rx="2.5"
                  stroke="#E8D5AE"
                  strokeWidth="2"
                />
                <motion.circle
                  cx="110"
                  cy="78"
                  r="42"
                  stroke="#E8D5AE"
                  strokeWidth="1.8"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: 'easeInOut' }}
                />
                <motion.g
                  stroke="#E8D5AE"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  animate={reducedMotion ? {} : { scale: [0.92, 1.04, 1] }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: '110px', originY: '78px' }}
                >
                  <path d="M110 44 L120 67" />
                  <path d="M134 54 L122 73" />
                  <path d="M144 78 L122 88" />
                  <path d="M134 102 L113 89" />
                  <path d="M110 112 L100 89" />
                  <path d="M86 102 L98 83" />
                  <path d="M76 78 L98 68" />
                  <path d="M86 54 L107 67" />
                </motion.g>
                <circle cx="110" cy="78" r="13" stroke="#E8D5AE" strokeWidth="1.8" />
                <circle cx="110" cy="78" r="4" fill="#B65E32" />
              </svg>
            </motion.div>

            {/* Letter-by-letter Brand Reveal */}
            <div className="flex flex-wrap justify-center gap-x-[0.06em] mb-3 max-w-xl">
              {BRAND_LETTERS.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`font-[var(--font-engraved)] text-lg sm:text-2xl md:text-3xl tracking-[0.22em] text-[#E8D5AE] font-semibold ${
                    char === ' ' ? 'w-3 sm:w-4' : ''
                  }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-[10px] sm:text-xs tracking-[0.42em] uppercase text-[#D8C5AA] mb-8"
            >
              THIRUKKADAIYUR
            </motion.p>

            {/* Golden Progress Bar */}
            <div className="w-56 sm:w-64 flex flex-col items-center gap-2.5">
              <div className="w-full h-[1.5px] bg-[#604638]/60 overflow-hidden rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-[#B65E32] via-[#E8D5AE] to-[#E8D5AE] transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-[10px] tracking-[0.35em] text-[#E8D5AE]/80 tabular-nums">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
