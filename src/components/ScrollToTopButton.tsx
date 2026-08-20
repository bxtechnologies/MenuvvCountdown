import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';

export const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down more than 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, x: '-50%', scale: 0.85 }}
          animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
          exit={{ opacity: 0, y: 20, x: '-50%', scale: 0.85 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 sm:bottom-8 left-1/2 z-50 pointer-events-auto"
        >
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="group flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0a0e17]/90 hover:bg-[#121824] backdrop-blur-md border border-white/20 hover:border-[#38B34A]/80 text-slate-200 hover:text-[#4ade80] shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_15px_rgba(56,179,74,0.2)] hover:shadow-[0_10px_35px_rgba(0,0,0,0.9),0_0_22px_rgba(56,179,74,0.4)] transition-all duration-300 cursor-pointer active:scale-90"
          >
            <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-slate-200 group-hover:text-[#38B34A] group-hover:-translate-y-0.5 transition-transform duration-200 stroke-[2.75]" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
