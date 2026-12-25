'use client';

import { useEffect, useRef, useState } from 'react';
import { STATS_ITEMS, type StatCounterItem } from '@/lib/site-data';

function AnimatedStatValue({ item }: { item: StatCounterItem }) {
  const [displayValue, setDisplayValue] = useState<number>(item.target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || hasAnimated) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated) return;

        setHasAnimated(true);
        const duration = 1100;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = item.target * eased;
          setDisplayValue(current);

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplayValue(item.target);
          }
        };

        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, item.target]);

  const formatted =
    item.decimals !== undefined
      ? displayValue.toFixed(item.decimals)
      : Math.round(displayValue).toString();

  return (
    <p
      ref={elRef}
      className="font-display text-3xl font-semibold tracking-tight text-[#1F2937] tabular-nums sm:text-4xl"
    >
      <span>{formatted}</span>
      <span className={item.suffix.includes('★') ? 'text-[#C9A227]' : 'text-[#F26B6B]'}>
        {item.suffix}
      </span>
    </p>
  );
}

export default function StatsCounterBar() {
  return (
    <section
      aria-label="Ivory Events key statistics"
      className="border-y border-neutral-100 bg-[#FAFAF8] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200/80">
          {STATS_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center lg:px-6"
            >
              <AnimatedStatValue item={item} />
              <p className="mt-1.5 text-sm font-semibold text-[#1F2937]">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280]">{item.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
