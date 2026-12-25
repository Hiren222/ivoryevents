'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FEATURED_SHOWCASE,
  type EventTypeOption,
} from '@/lib/site-data';
import SafeImage from './SafeImage';

interface BeforeAfterSectionProps {
  onSelectEventType: (eventType: EventTypeOption) => void;
}

export default function BeforeAfterSection({
  onSelectEventType,
}: BeforeAfterSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = FEATURED_SHOWCASE[activeIndex] ?? FEATURED_SHOWCASE[0];

  const handleBookStyle = (eventType: EventTypeOption) => {
    onSelectEventType(eventType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="signature-setups"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F26B6B]">
              Signature Setups
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1F2937] text-balance sm:text-4xl">
              Crafted stages that bring your vision to life
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Explore a few of our most requested floral, haldi, and engagement
              setups styled for families across Badlapur.
            </p>
          </div>

          {/* Style Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Signature setup styles"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-neutral-200/80 bg-[#FAFAF8] p-1 w-fit shrink-0"
          >
            {FEATURED_SHOWCASE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F26B6B] sm:text-sm ${
                    isActive
                      ? 'bg-white text-[#1F2937] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Showcase Card */}
        <div className="mt-8 overflow-hidden rounded-[22px] border border-neutral-200/80 bg-[#FAFAF8] shadow-[0_18px_45px_rgba(31,41,55,0.06)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Wide Stage Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white lg:col-span-7 lg:aspect-auto lg:min-h-[400px]">
                <SafeImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fallbackLabel={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="scale-[1.03] object-cover"
                />
              </div>

              {/* Setup Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#F26B6B] uppercase">
                    {activeItem.label}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#1F2937] sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563]">
                    {activeItem.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {activeItem.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#374151]"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FDECEC] text-[#F26B6B]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-neutral-200/70">
                  <button
                    type="button"
                    onClick={() => handleBookStyle(activeItem.eventType)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F26B6B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E05555] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                  >
                    <span>Book a Similar Setup</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
