import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

interface StickyCTAProps {
  onClaimOffer: () => void;
}

export const StickyCTA: React.FC<StickyCTAProps> = ({ onClaimOffer }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      id="sticky-conversion-bar"
      className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-3.5 bg-white/95 border-t border-slate-200 backdrop-blur-md shadow-lg transition-all animate-in slide-in-from-bottom duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left Status & Countdown */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Launch Special:
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-600 font-medium hidden sm:inline">
              $1 Founder Pass locks out in:
            </span>
            <CountdownTimer compact={true} />
          </div>
        </div>

        {/* Right CTA Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <span className="text-xs text-slate-500 hidden md:inline">
            7-day trial for $1, then $15/mo.
          </span>
          <button
            id="sticky-claim-btn"
            onClick={onClaimOffer}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm active:scale-98 transition-all cursor-pointer"
          >
            <span>Lock In $1 Trial</span>
            <ArrowRight className="w-4 h-4 text-emerald-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
