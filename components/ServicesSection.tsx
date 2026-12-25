'use client';

import {
  ArrowUpRight,
  Baby,
  Cake,
  Candy,
  Flower2,
  HeartHandshake,
  PartyPopper,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICES,
  type EventTypeOption,
  type ServiceItem,
} from '@/lib/site-data';

interface ServicesSectionProps {
  onSelectEventType: (eventType: EventTypeOption) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#F26B6B]';
  switch (name) {
    case 'cake':
      return <Cake className={iconClass} aria-hidden="true" />;
    case 'party':
      return <PartyPopper className={iconClass} aria-hidden="true" />;
    case 'baby':
      return <Baby className={iconClass} aria-hidden="true" />;
    case 'candy':
      return <Candy className={iconClass} aria-hidden="true" />;
    case 'flower':
      return <Flower2 className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
  }
}

export default function ServicesSection({
  onSelectEventType,
}: ServicesSectionProps) {
  const handleServiceInquiry = (eventType: EventTypeOption) => {
    onSelectEventType(eventType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="border-y border-neutral-100 bg-[#FAFAF8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F26B6B]">
            About Ivory Events
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1F2937] text-balance sm:text-4xl">
            Thoughtful decor crafted around your family&apos;s special day
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Based in Katrap, Badlapur East, Reshma Jade and the Ivory Events
            team handle everything from creative theme planning to on-time
            installation. Whether it&apos;s an intimate baby shower, a surprise
            birthday, a mehndi setup, or a grand engagement stage, every detail
            is tailored to your vision and budget.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: Math.min(index * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-[20px] border border-neutral-200/80 bg-white p-6 transition-all duration-200 hover:border-[#F26B6B]/40 hover:shadow-[0_10px_28px_rgba(31,41,55,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDECEC] transition-colors duration-200 group-hover:bg-[#F26B6B]/15">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="text-xs font-semibold text-[#9CA3AF] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#1F2937]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B5563]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => handleServiceInquiry(service.eventType)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1F2937] transition-colors duration-150 hover:text-[#F26B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                >
                  <span>Inquire for this setup</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#F26B6B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
