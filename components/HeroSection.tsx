'use client';

import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, HERO_MEDIA, buildWhatsAppUrl } from '@/lib/site-data';
import SafeImage from './SafeImage';

export default function HeroSection() {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_INFO.whatsappDefaultMessage);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Subtle minimal celebration atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#FDECEC]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 h-72 w-72 rounded-full bg-[#FEF6E0]/70 blur-3xl"
      />

      {/* Minimal balloon-silhouette line motif (tasteful, low-contrast) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-8 hidden h-28 w-20 text-[#F26B6B]/15 lg:block"
        viewBox="0 0 80 120"
        fill="none"
      >
        <ellipse
          cx="40"
          cy="36"
          rx="24"
          ry="30"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M40 66 C38 78, 44 92, 39 116"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Proposition & Primary Action */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            {/* Clean unboxed location & brand kicker */}
            <p className="mb-4 text-sm font-medium text-[#6B7280]">
              <span className="text-[#1F2937] font-semibold">
                {BUSINESS_INFO.subtitle}
              </span>
              <span aria-hidden="true" className="mx-2 text-[#C9A227]">
                ·
              </span>
              <span>Katrap, Badlapur East</span>
            </p>

            <h1
              className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[#1F2937] text-balance"
            >
              We turn your celebrations into beautiful memories
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Led by {BUSINESS_INFO.founder}, we craft birthday setups, baby
              showers, engagement stages, mehndi decor, and floral styling
              across Badlapur East &amp; nearby areas.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#F26B6B] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(242,107,107,0.24)] transition-all duration-150 hover:bg-[#E05555] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
              >
                <span>Book Your Event</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-[#1F2937] transition-colors duration-150 hover:border-[#F26B6B]/40 hover:bg-[#FDECEC]/40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#F26B6B]"
                  aria-hidden="true"
                />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Google Rating Proof Anchor */}
            <a
              href="#reviews"
              className="mt-8 inline-flex w-fit items-center gap-2.5 text-sm text-[#4B5563] transition-colors hover:text-[#1F2937] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26B6B]"
            >
              <span
                className="inline-flex items-center gap-0.5 text-[#C9A227]"
                aria-hidden="true"
              >
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="tabular-nums">
                <strong className="font-semibold text-[#1F2937]">
                  {BUSINESS_INFO.rating}
                </strong>{' '}
                rated on Google
              </span>
              <span aria-hidden="true" className="text-neutral-300">
                ·
              </span>
              <span className="tabular-nums">
                {BUSINESS_INFO.reviewCount} reviews
              </span>
            </a>
          </motion.div>

          {/* Right Column: Layered Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative lg:col-span-6"
          >
            <div className="relative grid grid-cols-12 gap-3 sm:gap-4 lg:content-center">
              {/* Main Showcase Frame (16:9 2K) */}
              <div className="relative col-span-12 aspect-[16/9] overflow-hidden rounded-[22px] border border-neutral-100 bg-[#FAFAF8] shadow-[0_18px_45px_rgba(31,41,55,0.08)]">
                <SafeImage
                  src={HERO_MEDIA.primary.src}
                  alt={HERO_MEDIA.primary.alt}
                  fallbackLabel={HERO_MEDIA.primary.caption}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="scale-[1.04] object-cover"
                />
              </div>

              {/* Two Balanced Secondary Accent Frames Below (16:9 2K) */}
              <div className="relative col-span-6 aspect-[16/9] overflow-hidden rounded-[18px] border border-neutral-100 bg-[#FAFAF8] shadow-[0_10px_28px_rgba(31,41,55,0.06)]">
                <SafeImage
                  src={HERO_MEDIA.secondary.src}
                  alt={HERO_MEDIA.secondary.alt}
                  fallbackLabel={HERO_MEDIA.secondary.caption}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="scale-[1.04] object-cover"
                />
              </div>

              <div className="relative col-span-6 aspect-[16/9] overflow-hidden rounded-[18px] border border-neutral-100 bg-[#FAFAF8] shadow-[0_10px_28px_rgba(31,41,55,0.06)]">
                <SafeImage
                  src={HERO_MEDIA.tertiary.src}
                  alt={HERO_MEDIA.tertiary.alt}
                  fallbackLabel={HERO_MEDIA.tertiary.caption}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="scale-[1.04] object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
