import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FlipCardProps {
  digit: string;
  label: string;
}

// Individual 3D Flip Card for Days, Hours, Minutes, Seconds
const FlipCard: React.FC<FlipCardProps> = ({ digit, label }) => {
  const [currentDigit, setCurrentDigit] = useState(digit);
  const [previousDigit, setPreviousDigit] = useState(digit);
  const [isFlipping, setIsFlipping] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (digit !== currentDigit) {
      setPreviousDigit(currentDigit);
      setCurrentDigit(digit);
      setIsFlipping(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setIsFlipping(false);
        setPreviousDigit(digit);
      }, 550);
    }
  }, [digit, currentDigit]);

  return (
    <div className="flex flex-col items-center">
      {/* 3D Flip Box Container */}
      <div 
        className="relative w-16 sm:w-20 md:w-24 lg:w-28 h-20 sm:h-24 md:h-28 lg:h-32 rounded-xl sm:rounded-2xl bg-[#11141d] border border-white/[0.08] shadow-[0_15px_35px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.12)] overflow-hidden"
        style={{ perspective: '600px' }}
      >
        {/* Subtle inner gradient lighting */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/60 pointer-events-none z-10" />

        {/* ================= BACKGROUND CARDS ================= */}
        {/* Top Static Half (Displays Next/Current Digit) */}
        <div className="absolute top-0 left-0 right-0 h-1/2 overflow-hidden bg-[#131722] border-b border-black/80 rounded-t-xl sm:rounded-t-2xl">
          <div className="absolute top-0 left-0 right-0 h-20 sm:h-24 md:h-28 lg:h-32 flex items-center justify-center">
            <span className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight select-none">
              {currentDigit}
            </span>
          </div>
          {/* Top subtle highlight */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-white/20" />
        </div>

        {/* Bottom Static Half (Displays Previous Digit until flip finishes) */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 overflow-hidden bg-[#0e111a] rounded-b-xl sm:rounded-b-2xl">
          <div className="absolute -top-10 sm:-top-12 md:-top-14 lg:-top-16 left-0 right-0 h-20 sm:h-24 md:h-28 lg:h-32 flex items-center justify-center">
            <span className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white/95 tracking-tight select-none">
              {isFlipping ? previousDigit : currentDigit}
            </span>
          </div>
          {/* Bottom subtle shadow */}
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-black/40" />
        </div>

        {/* ================= 3D FLIPPING LEAVES ================= */}
        <AnimatePresence>
          {isFlipping && (
            <>
              {/* Top Flipping Leaf (Flips down from 0deg to -90deg) */}
              <motion.div
                key={`top-flip-${previousDigit}-${currentDigit}`}
                initial={{ rotateX: 0 }}
                animate={{ rotateX: -90 }}
                transition={{ duration: 0.28, ease: 'easeIn' }}
                className="absolute top-0 left-0 right-0 h-1/2 overflow-hidden bg-[#151926] border-b border-black/80 rounded-t-xl sm:rounded-t-2xl z-20"
                style={{
                  transformOrigin: 'bottom',
                  backfaceVisibility: 'hidden',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-20 sm:h-24 md:h-28 lg:h-32 flex items-center justify-center">
                  <span className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight select-none">
                    {previousDigit}
                  </span>
                </div>
                {/* Shadow overlay darkening as it tilts */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ duration: 0.28 }}
                  className="absolute inset-0 bg-black"
                />
              </motion.div>

              {/* Bottom Flipping Leaf (Flips in from 90deg to 0deg) */}
              <motion.div
                key={`bot-flip-${currentDigit}`}
                initial={{ rotateX: 90 }}
                animate={{ rotateX: 0 }}
                transition={{ duration: 0.28, delay: 0.26, ease: 'easeOut' }}
                className="absolute bottom-0 left-0 right-0 h-1/2 overflow-hidden bg-[#10131d] rounded-b-xl sm:rounded-b-2xl z-20"
                style={{
                  transformOrigin: 'top',
                  backfaceVisibility: 'hidden',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="absolute -top-10 sm:-top-12 md:-top-14 lg:-top-16 left-0 right-0 h-20 sm:h-24 md:h-28 lg:h-32 flex items-center justify-center">
                  <span className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight select-none">
                    {currentDigit}
                  </span>
                </div>
                {/* Shadow overlay lifting as it opens */}
                <motion.div 
                  initial={{ opacity: 0.6 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.28, delay: 0.26 }}
                  className="absolute inset-0 bg-black"
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ================= SPLIT SEAM & MECHANICAL NOTCHES ================= */}
        {/* Center horizontal split cut line */}
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2px] bg-black/90 z-30 shadow-[0_1px_0_rgba(255,255,255,0.08)]" />

        {/* Left side hinge notch */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-3 bg-[#07090e] rounded-r-sm z-30 border-r border-t border-b border-white/10" />
        
        {/* Right side hinge notch */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-3 bg-[#07090e] rounded-l-sm z-30 border-l border-t border-b border-white/10" />
      </div>

      {/* Card Label Underneath */}
      <span className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-[#38B34A] font-display drop-shadow-[0_0_8px_rgba(56,179,74,0.3)]">
        {label}
      </span>
    </div>
  );
};

// Colon Separator between cards
const FlipColon: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 py-6 sm:py-8 px-0.5 sm:px-1">
      <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
      <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
    </div>
  );
};

export const FlipCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  }>({
    days: '07',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    // Hardcode to August 28, 2026, so it acts like a real global deadline
    // and won't reset if opened on another device.
    const targetTime = '2026-08-28T20:00:00Z';

    const pad = (n: number) => n.toString().padStart(2, '0');

    const updateCountdown = () => {
      const diff = new Date(targetTime).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / 1000 / 60) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        days: pad(d),
        hours: pad(h),
        minutes: pad(m),
        seconds: pad(s),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto my-8 sm:my-10 flex flex-col items-center justify-center px-2">
      {/* Eyebrow / Small header */}
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2 h-2 rounded-full bg-[#38B34A] animate-pulse" />
        <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 font-display">
          We're almost ready!
        </span>
      </div>

      {/* Big "Launching in.." Heading matching Image 2 */}
      <div className="relative mb-6 sm:mb-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white font-display tracking-[-0.03em] flex items-center justify-center gap-1.5">
          Launching in<span className="text-[#38B34A]">..</span>
        </h2>
        {/* Subtle decorative underline highlight */}
        <div className="mt-1.5 mx-auto w-24 sm:w-32 h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#38B34A] to-transparent opacity-80" />
      </div>

      {/* Classic Split-Flap Flip Clock Grid matching Image 1 */}
      <div className="p-4 sm:p-6 md:p-8 rounded-3xl bg-[#0a0c13]/80 border border-white/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl flex items-center justify-center gap-1.5 sm:gap-3 md:gap-4 lg:gap-5">
        <FlipCard digit={timeLeft.days} label="DAYS" />
        <FlipColon />
        <FlipCard digit={timeLeft.hours} label="HOURS" />
        <FlipColon />
        <FlipCard digit={timeLeft.minutes} label="MINUTES" />
        <FlipColon />
        <FlipCard digit={timeLeft.seconds} label="SECONDS" />
      </div>
    </div>
  );
};
