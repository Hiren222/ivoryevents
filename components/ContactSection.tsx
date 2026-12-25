'use client';

import { useState, useSyncExternalStore } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_TYPES,
  OPENING_HOURS,
  buildWhatsAppUrl,
  type EventTypeOption,
} from '@/lib/site-data';

interface ContactSectionProps {
  selectedEventType: EventTypeOption;
  onEventTypeChange: (eventType: EventTypeOption) => void;
}

interface FormState {
  name: string;
  phone: string;
  eventDate: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  eventDate?: string;
}

const emptySubscribe = () => () => {};

export default function ContactSection({
  selectedEventType,
  onEventTypeChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    eventDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const now = isClient ? new Date() : null;
  const todayIndex = now ? now.getDay() : null;
  const openStatus = now
    ? (() => {
        const hour = now.getHours();
        const isOpen =
          hour >= BUSINESS_INFO.openHour && hour < BUSINESS_INFO.closeHour;
        return {
          isOpen,
          label: isOpen ? 'Open now · Closes 10 PM' : 'Closed now · Opens 10 AM',
        };
      })()
    : null;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.eventDate) {
      nextErrors.eventDate = 'Please choose your preferred event date.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const lines = [
      `Hello Ivory Events! I'd like to plan an event.`,
      ``,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Event Type: ${selectedEventType}`,
      `Event Date: ${form.eventDate}`,
    ];
    if (form.message.trim()) {
      lines.push(`Details: ${form.message.trim()}`);
    }

    const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(whatsappUrl);

    // Trigger anchor click cleanly without window.open / window.alert
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      id="contact"
      className="border-t border-neutral-100 bg-[#FAFAF8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F26B6B]">
            Plan Your Celebration
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1F2937] text-balance sm:text-4xl">
            Let&apos;s bring your event ideas to life
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
            Share your event date and theme below to chat directly with our
            Badlapur team on WhatsApp, or visit us opposite Croma in Katrap.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-[22px] border border-neutral-200/80 bg-white p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#1F2937]">
                Contact Us / Plan Your Event
              </h3>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Fill in your details and we will confirm availability right away.
              </p>

              {submittedUrl ? (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#F26B6B]/30 bg-white p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-base font-semibold text-[#1F2937]">
                        Your inquiry is ready for WhatsApp
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        Thank you, {form.name.trim()}. If WhatsApp did not open
                        automatically, tap the button below to send your{' '}
                        {selectedEventType.toLowerCase()} inquiry directly.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F26B6B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E05555] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedUrl(null);
                        setForm((prev) => ({
                          ...prev,
                          message: '',
                        }));
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-neutral-200 bg-[#FAFAF8] px-4 py-2.5 text-sm font-medium text-[#1F2937] transition-colors hover:bg-white"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#1F2937]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Suvarna Pawar"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      className="mt-1.5 block w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#F26B6B] focus:outline-none focus:ring-2 focus:ring-[#F26B6B]/20"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#1F2937]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="e.g. 98765 43210"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone)
                          setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'contact-phone-error' : undefined
                      }
                      className="mt-1.5 block w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#F26B6B] focus:outline-none focus:ring-2 focus:ring-[#F26B6B]/20"
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-event-type"
                        className="block text-sm font-medium text-[#1F2937]"
                      >
                        Event Type
                      </label>
                      <select
                        id="contact-event-type"
                        name="eventType"
                        value={selectedEventType}
                        onChange={(e) => {
                          onEventTypeChange(e.target.value as EventTypeOption);
                        }}
                        className="mt-1.5 block w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#1F2937] focus:border-[#F26B6B] focus:outline-none focus:ring-2 focus:ring-[#F26B6B]/20"
                      >
                        {EVENT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-event-date"
                        className="block text-sm font-medium text-[#1F2937]"
                      >
                        Event Date
                      </label>
                      <input
                        id="contact-event-date"
                        name="eventDate"
                        type="date"
                        required
                        value={form.eventDate}
                        onChange={(e) => {
                          setForm({ ...form, eventDate: e.target.value });
                          if (errors.eventDate)
                            setErrors({ ...errors, eventDate: undefined });
                        }}
                        aria-invalid={Boolean(errors.eventDate)}
                        aria-describedby={
                          errors.eventDate
                            ? 'contact-event-date-error'
                            : undefined
                        }
                        className="mt-1.5 block w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#1F2937] focus:border-[#F26B6B] focus:outline-none focus:ring-2 focus:ring-[#F26B6B]/20"
                      />
                      {errors.eventDate && (
                        <p
                          id="contact-event-date-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>{errors.eventDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#1F2937]"
                    >
                      Theme, Venue Area &amp; Notes
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Tell us your venue area in Badlapur/nearby, preferred colors, or theme ideas (e.g. baby shower, engagement stage, mehndi, neon birthday)..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="mt-1.5 block w-full resize-y rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#F26B6B] focus:outline-none focus:ring-2 focus:ring-[#F26B6B]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#F26B6B] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(242,107,107,0.24)] transition-colors duration-150 hover:bg-[#E05555] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Inquiry on WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Address, Click-to-Call, Hours, and Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-[22px] border border-neutral-200/80 bg-white p-6 sm:p-8">
              <div className="space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDECEC] text-[#F26B6B]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1F2937]">
                      Visit Our Studio
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Click-to-call Phone */}
                <div className="flex items-start gap-3.5 border-t border-neutral-100 pt-5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDECEC] text-[#F26B6B]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1F2937]">
                      Call Directly
                    </h3>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-semibold text-[#1F2937] tabular-nums transition-colors hover:text-[#F26B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#6B7280]">
                      Tap to call for quick bookings &amp; availability
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="border-t border-neutral-100 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2937]">
                      <Clock
                        className="h-4 w-4 text-[#F26B6B]"
                        aria-hidden="true"
                      />
                      <span>Opening Hours</span>
                    </div>

                    {openStatus && (
                      <span
                        className={`text-xs font-semibold ${
                          openStatus.isOpen
                            ? 'text-[#15803D]'
                            : 'text-[#6B7280]'
                        }`}
                      >
                        {openStatus.label}
                      </span>
                    )}
                  </div>

                  <dl className="mt-3 divide-y divide-neutral-100 text-sm">
                    {OPENING_HOURS.map((row) => {
                      const isToday = todayIndex === row.dayIndex;
                      return (
                        <div
                          key={row.day}
                          className={`flex items-center justify-between py-1.5 ${
                            isToday
                              ? 'font-semibold text-[#1F2937]'
                              : 'text-[#4B5563]'
                          }`}
                        >
                          <dt>{row.day}</dt>
                          <dd className="tabular-nums">{row.hours}</dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>
            </div>

            {/* Embedded Google Map + Get Directions */}
            <div className="overflow-hidden rounded-[22px] border border-neutral-200/80 bg-[#FAFAF8]">
              <div className="relative h-60 w-full sm:h-64">
                <iframe
                  title="Ivory Events location in Katrap, Badlapur East"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/70 bg-white px-5 py-3.5">
                <p className="text-xs font-medium text-[#6B7280]">
                  Katrap, Badlapur East · 421503
                </p>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FAFAF8] border border-neutral-200 px-3.5 py-2 text-xs font-semibold text-[#1F2937] transition-colors hover:border-[#F26B6B]/40 hover:bg-[#FDECEC]/40 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B6B]"
                >
                  <Navigation
                    className="h-3.5 w-3.5 text-[#F26B6B]"
                    aria-hidden="true"
                  />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
