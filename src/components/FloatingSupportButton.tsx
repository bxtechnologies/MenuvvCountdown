import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Headphones } from 'lucide-react';

export const FloatingSupportButton: React.FC = () => {
  const [isSupportInView, setIsSupportInView] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    // 1. Observe when the #support section is currently in view
    const supportElement = document.getElementById('support');
    if (!supportElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsSupportInView(entry.isIntersecting);
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(supportElement);

    // 2. Track initial scroll so button appears smoothly
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollToSupport = () => {
    const supportElement = document.getElementById('support');
    if (supportElement) {
      supportElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Button is visible when scrolled AND when support section is not currently in view
  const shouldShow = hasScrolled && !isSupportInView;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40"
        >
          <button
            type="button"
            onClick={handleScrollToSupport}
            title="Support"
            aria-label="Scroll to Support Center"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0A0E17] hover:bg-[#121927] border border-white/15 hover:border-[#38B34A] text-slate-200 hover:text-[#38B34A] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.8)] transition-colors duration-200 cursor-pointer"
          >
            <Headphones className="w-5 h-5 stroke-[2]" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
