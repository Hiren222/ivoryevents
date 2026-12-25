import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/site-data';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About & Services', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_INFO.whatsappDefaultMessage);

  return (
    <footer className="border-t border-[#F3DCDC] bg-[#FDECEC]/45 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-2xl font-semibold tracking-tight text-[#1F2937]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-1 text-sm font-medium text-[#6B7280]">
              {BUSINESS_INFO.subtitle} · Led by {BUSINESS_INFO.founder}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4B5563]">
              {BUSINESS_INFO.tagline}
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200/80 bg-white text-[#1F2937] transition-colors hover:border-[#F26B6B]/50 hover:text-[#F26B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200/80 bg-white text-[#1F2937] transition-colors hover:border-[#F26B6B]/50 hover:text-[#F26B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200/80 bg-white text-[#1F2937] transition-colors hover:border-[#F26B6B]/50 hover:text-[#F26B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#1F2937]">Quick Links</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4B5563]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F26B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#1F2937]">
              Contact &amp; Hours
            </h3>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4B5563]">
              <p>{BUSINESS_INFO.address}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#1F2937] tabular-nums transition-colors hover:text-[#F26B6B]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>{BUSINESS_INFO.hoursSummary}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#F3DCDC] pt-6 text-center text-xs text-[#6B7280] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 Ivory Events. All rights reserved.</p>
          <p className="mt-1 sm:mt-0">
            Katrap, Badlapur East · Rated {BUSINESS_INFO.rating}★ on Google
          </p>
        </div>
      </div>
    </footer>
  );
}
