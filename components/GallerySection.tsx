'use client';

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GALLERY_ITEMS,
  type EventTypeOption,
  type GalleryCategory,
  type GalleryItem,
} from '@/lib/site-data';
import SafeImage from './SafeImage';

type FilterCategory = 'All' | GalleryCategory;

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Engagement & Floral',
  'Haldi & Traditional',
  'Birthdays & Themes',
];

interface GallerySectionProps {
  onSelectEventType: (eventType: EventTypeOption) => void;
}

export default function GallerySection({
  onSelectEventType,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const handleBookSimilar = (item: GalleryItem) => {
    onSelectEventType(item.eventType);
    setLightboxIndex(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="gallery"
      className="border-y border-neutral-100 bg-[#FAFAF8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Category Tabs */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#F26B6B]">Our Portfolio</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1F2937] text-balance sm:text-4xl">
              Recent setups &amp; celebration highlights
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by celebration type"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-white p-1 border border-neutral-200/80 w-fit"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B] sm:text-sm ${
                    isActive
                      ? 'bg-[#FAFAF8] text-[#1F2937] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Masonry Gallery */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.title} in lightbox`}
                className="relative block w-full overflow-hidden rounded-[20px] border border-neutral-100 bg-[#FAFAF8] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26B6B]"
              >
                <div className={`relative w-full ${item.aspectClass} overflow-hidden`}>
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="scale-[1.03] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.07]"
                  />

                  {/* Subtle hover scrim + expand indicator */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1F2937] opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>

              <figcaption className="mt-3 px-0.5">
                <h3 className="text-base font-semibold text-[#1F2937]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280]">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{item.location}</span>
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[22px] bg-white shadow-2xl"
            >
              {/* Top Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-neutral-100 px-5 py-3.5 sm:px-6">
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-semibold text-[#1F2937] sm:text-xl">
                    {activeItem.title}
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    {activeItem.category} · {activeItem.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#1F2937] transition-colors hover:bg-[#FAFAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Lightbox Media */}
              <div className="relative aspect-[4/3] w-full bg-[#FAFAF8] sm:aspect-[16/10]">
                <SafeImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fallbackLabel={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visibleItems.length) %
                            visibleItems.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1F2937] shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#F26B6B]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % visibleItems.length
                        )
                      }
                      aria-label="Next photo"
                      className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1F2937] shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#F26B6B]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 px-5 py-3.5 sm:px-6">
                <p className="text-xs font-medium text-[#6B7280] tabular-nums">
                  Photo {lightboxIndex + 1} of {visibleItems.length}
                </p>

                <button
                  type="button"
                  onClick={() => handleBookSimilar(activeItem)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#F26B6B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#E05555] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                >
                  <span>Book a Similar Setup</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
