'use client';

import {
  BadgeIndianRupee,
  CalendarCheck,
  Clock,
  Palette,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US, type WhyChooseUsItem } from '@/lib/site-data';

function WhyIcon({ name }: { name: WhyChooseUsItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#F26B6B]';
  switch (name) {
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'pricing':
      return <BadgeIndianRupee className={iconClass} aria-hidden="true" />;
    case 'theme':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'calendar':
      return <CalendarCheck className={iconClass} aria-hidden="true" />;
  }
}

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F26B6B]">Why Choose Us</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1F2937] text-balance sm:text-4xl">
            Reliable styling, honest pricing, and zero stress
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
            Families across Badlapur return to us for every celebration because
            we deliver creative styling, transparent pricing, and on-time execution.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-[20px] border border-neutral-200/80 bg-[#FAFAF8] p-5 transition-colors duration-150 hover:border-[#F26B6B]/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDECEC]">
                <WhyIcon name={item.iconName} />
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-[#1F2937]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
