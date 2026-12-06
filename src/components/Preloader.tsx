import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoWhite from '../logo-white.svg';

interface PreloaderProps {
  onComplete: () => void;
  onStartReveal?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, onStartReveal }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            onStartReveal?.();
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        const inc = prev > 75 ? Math.floor(Math.random() * 8) + 4 : Math.floor(Math.random() * 6) + 3;
        return Math.min(prev + inc, 100);
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete, onStartReveal]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507] text-white overflow-hidden select-none"
        >
          {/* Giant faint brand watermark in background */}
          <div
            className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-150 ${
              isDone ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="watermark-text text-[15vw] tracking-tighter leading-none opacity-40">
              MAKSVISION
            </span>
          </div>

          {/* Minimalist container */}
          <div className="relative z-10 w-full max-w-4xl px-5 sm:px-8 flex justify-center md:justify-end items-center">
            {/* Vertical Indigo Gradient Progress Card (as seen in video) */}
            <div className="w-56 sm:w-64 h-80 sm:h-96 rounded-2xl bg-[#0D0E12] border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl">
              {/* Vertical fill gradient */}
              <motion.div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#A855F7]/60 via-[#9333EA]/30 to-transparent pointer-events-none"
                style={{ height: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />

              {/* Counter at top */}
              <div className="relative z-10 flex items-start justify-between">
                <span className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums font-mono text-white">
                  {progress}%
                </span>
                <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-ping mt-3" />
              </div>

              {/* Status at bottom */}
              <div className="relative z-10">
                <img src={logoWhite} alt="MaksVision logo" className="h-8 w-auto mb-4 opacity-90" />
                <div className="w-full bg-white/10 h-[2px] rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full bg-[#A855F7] transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="text-[11px] font-mono tracking-widest text-[#8E929F] uppercase">
                  Loading...
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
