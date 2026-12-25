'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/site-data';

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-[#1F2937] shadow-md backdrop-blur-xs transition-colors hover:border-[#F26B6B]/50 hover:text-[#F26B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={buildWhatsAppUrl(BUSINESS_INFO.whatsappDefaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ivory Events on WhatsApp"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#F26B6B] px-4 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(242,107,107,0.36)] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#E05555] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
