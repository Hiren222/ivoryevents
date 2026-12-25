'use client';

import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  REVIEWS,
  getInitials,
  type ReviewItem,
} from '@/lib/site-data';

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="flex w-[305px] shrink-0 flex-col justify-between rounded-[20px] border border-neutral-200/80 bg-[#FAFAF8] p-6 shadow-[0_4px_20px_rgba(31,41,55,0.03)] sm:w-[355px]">
      <div>
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${review.avatarBg} ${review.avatarText}`}
          >
            {getInitials(review.name)}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-[#1F2937]">
              {review.name}
            </h3>
            <p className="text-xs text-[#6B7280]">{review.timeAgo}</p>
          </div>
        </div>

        <div
          aria-label="5 out of 5 stars"
          className="mt-4 flex items-center gap-0.5 text-[#C9A227]"
        >
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
          ))}
        </div>

        <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>
    </article>
  );
}

export default function ReviewsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleManualScroll = (direction: 'prev' | 'next') => {
    setManualMode(true);
    setIsPaused(true);
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = direction === 'next' ? 375 : -375;
    el.scrollBy({ left: step, behavior: 'smooth' });
  };

  const toggleAutoScroll = () => {
    if (manualMode) {
      setManualMode(false);
      setIsPaused(false);
    } else {
      setIsPaused((prev) => !prev);
    }
  };

  return (
    <section
      id="reviews"
      className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#F26B6B]">
              Client Testimonials
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1F2937] text-balance sm:text-4xl">
              Loved by Our Customers
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm text-[#4B5563]">
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-0.5 text-[#C9A227]"
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="font-semibold text-[#1F2937] tabular-nums">
                {BUSINESS_INFO.rating}
              </span>
              <span aria-hidden="true" className="text-neutral-300">
                ·
              </span>
              <span className="tabular-nums">
                {BUSINESS_INFO.reviewCount} reviews on Google
              </span>
            </div>
          </div>

          {/* Manual Swipe / Pause Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAutoScroll}
              aria-label={
                isPaused ? 'Resume review scroll' : 'Pause review scroll'
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-semibold text-[#1F2937] transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#F26B6B]" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#F26B6B]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleManualScroll('prev')}
              aria-label="Scroll reviews left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-[#1F2937] transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleManualScroll('next')}
              aria-label="Scroll reviews right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-[#1F2937] transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Marquee / Horizontal Scrollable Track */}
      <div
        ref={scrollContainerRef}
        onTouchStart={() => setManualMode(true)}
        className={`reviews-marquee-wrapper mt-10 ${
          manualMode
            ? 'overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8'
            : 'overflow-hidden'
        }`}
      >
        <div
          className={`flex gap-5 ${
            manualMode
              ? 'w-max'
              : `animate-reviews-marquee ${
                  isPaused ? 'reviews-marquee-paused' : ''
                }`
          }`}
        >
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}

          {/* Duplicate set for seamless marquee loop when auto-scrolling */}
          {!manualMode &&
            REVIEWS.map((review) => (
              <div key={`${review.id}-dup`} aria-hidden="true">
                <ReviewCard review={review} />
              </div>
            ))}
        </div>
      </div>

      {/* Google Reviews Link CTA */}
      <div className="mx-auto mt-10 flex max-w-6xl justify-center px-4 sm:px-6 lg:px-8">
        <a
          href={BUSINESS_INFO.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#1F2937] transition-colors duration-150 hover:border-[#F26B6B]/40 hover:bg-[#FDECEC]/40 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
        >
          <span>See all reviews on Google</span>
          <ExternalLink className="h-4 w-4 text-[#F26B6B]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
