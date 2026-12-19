import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Mail, MapPin, MessageCircle, Phone, Send, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/media';
import { MagneticButton } from './MagneticButton';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  selectedEventType: string;
  onEventTypeChange: (val: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedEventType,
  onEventTypeChange,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();
  const mapUrl =
    'https://maps.google.com/maps?sca_esv=5df70a09f2286b21&mstk=AUtExfCDuJESJni6HGqvhVjZ6SvDRON-EB48kkmj6YnZdUgNzSv1rTLKaauI_PE5YAwV0PZgpyyTd5NaqhKXl1OLEk2xnrBFS4_Og12jqnDZ-_p8kfN5vHE8OVJkgdIBqXqu6jiti3VnpgkxH5E7WFWJLXWYgjH6qRA&pvq=Cg0vZy8xMWtwdHF6eGRiSiFoYXJpc2ggcGhvdG9ncmFwaHkgdGhpcnVra2FkYWl5dXKAAQE&fvr=1&vet=10CAAQoqAOahcKEwjAwoijlNOYAxUAAAAAHQAAAAAQCg..i&cs=1&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3a55194307fefd69:0xc289d8ec86f5d249';
  const mapEmbedUrl = 'https://www.google.com/maps?q=Harish+Photography+Thirukkadaiyur&output=embed';

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.contact-gold-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const buildWhatsappUrl = (customText: string) =>
    `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(customText)}`;

  const quickWhatsappUrl = buildWhatsappUrl(BUSINESS_INFO.defaultWhatsappMessage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phoneNumber.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter your Full Name and Phone Number before sending on WhatsApp.');
      return;
    }

    if (!/^\d{10}$/.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    const lines = [
      BUSINESS_INFO.defaultWhatsappMessage,
      '',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Event Type: ${selectedEventType || 'Wedding Photography'}`,
    ];

    if (eventDate) {
      lines.push(`Event Date: ${eventDate}`);
    }
    if (trimmedMessage) {
      lines.push(`Message: ${trimmedMessage}`);
    }

    const url = buildWhatsappUrl(lines.join('\n'));
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#241A16] border-t border-[#E8D5AE]/15 overflow-hidden"
    >
      {/* Subtle Ambient Mocha Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 w-[36rem] h-[36rem] rounded-full bg-[#604638]/25 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Studio Info & Direct Actions */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="contact-reveal inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#B65E32]" />
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#E8D5AE] font-semibold">
              Contact &amp; Booking
            </span>
          </div>

          <h2 className="contact-reveal font-sans text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] tracking-[0.04em] text-[#F5EFE5] mb-5">
            LET&apos;S CREATE{' '}
            <span className="text-[#E8D5AE]">SOMETHING BEAUTIFUL.</span>
          </h2>

          <div
            aria-hidden="true"
            className="contact-gold-line w-24 h-[1.5px] bg-gradient-to-r from-[#E8D5AE] to-[#B65E32] mb-7"
          />

          <p className="contact-reveal text-sm sm:text-base text-[#D8C5AA] leading-relaxed mb-8">
            Reach out directly by phone, email, WhatsApp, or Instagram, or compose your enquiry below
            to start a WhatsApp conversation with your celebration details.
          </p>

          {/* Business Details Card */}
          <div className="contact-reveal p-6 sm:p-7 rounded-sm bg-[#604638]/25 border border-[#E8D5AE]/25 space-y-5 mb-7">
            <div>
              <p className="font-[var(--font-engraved)] text-lg tracking-[0.2em] text-[#E8D5AE]">
                {BUSINESS_INFO.name}
              </p>
              <p className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-[#D8C5AA] mt-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B65E32]" />
                {BUSINESS_INFO.city}, Tamil Nadu, India
              </p>
            </div>

            <div className="h-[1px] bg-[#E8D5AE]/15" />

            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3 text-[#F5EFE5] hover:text-[#E8D5AE] transition-colors"
              >
                <span className="w-9 h-9 rounded-full border border-[#E8D5AE]/30 bg-[#241A16] flex items-center justify-center text-[#E8D5AE]">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] tracking-[0.25em] uppercase text-[#D8C5AA]/75">
                    Phone
                  </span>
                  <span className="font-medium tracking-wider">{BUSINESS_INFO.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-3 text-[#F5EFE5] transition-colors hover:text-[#E8D5AE]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5AE]/30 bg-[#241A16] text-[#E8D5AE]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-[#D8C5AA]/75">
                    Email
                  </span>
                  <span className="font-medium tracking-wide">{BUSINESS_INFO.email}</span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F5EFE5] hover:text-[#E8D5AE] transition-colors"
              >
                <span className="w-9 h-9 rounded-full border border-[#E8D5AE]/30 bg-[#241A16] flex items-center justify-center text-[#E8D5AE]">
                  <Instagram className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] tracking-[0.25em] uppercase text-[#D8C5AA]/75">
                    Instagram
                  </span>
                  <span className="font-medium tracking-wider">{BUSINESS_INFO.instagramHandle}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Direct Action Buttons */}
          <div className="contact-reveal flex flex-wrap gap-3">
            <MagneticButton
              href={BUSINESS_INFO.phoneHref}
              className="flex-1 min-w-[140px] px-5 py-3.5 bg-[#604638]/70 hover:bg-[#604638] text-[#F5EFE5] text-[11px] tracking-[0.24em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/35 gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8D5AE]" />
              <span>Call Now</span>
            </MagneticButton>

            <MagneticButton
              href={quickWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[160px] px-5 py-3.5 bg-[#B65E32] hover:bg-[#9c4e28] text-[#F5EFE5] text-[11px] tracking-[0.24em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/40 gap-2 shadow-[0_8px_24px_rgba(182,94,50,0.3)]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </MagneticButton>

            <MagneticButton
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3.5 bg-[#241A16] hover:bg-[#604638]/50 text-[#E8D5AE] text-[11px] tracking-[0.24em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/35 gap-2"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: Enquiry Form -> Generates WhatsApp Conversation */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="contact-reveal p-7 sm:p-10 rounded-sm bg-gradient-to-br from-[#604638]/30 via-[#241A16] to-[#241A16] border border-[#E8D5AE]/25 shadow-[0_24px_64px_rgba(0,0,0,0.55)] space-y-6"
          >
            <div className="flex items-center justify-between border-b border-[#E8D5AE]/15 pb-4">
              <div>
                <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl text-[#F5EFE5]">
                  Session Enquiry
                </h3>
                <p className="text-xs text-[#D8C5AA]/80 mt-1">
                  Submitting opens WhatsApp with your message pre-filled for Harish Photo Studios.
                </p>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-sm bg-[#B65E32]/20 border border-[#B65E32] text-sm text-[#F5EFE5]"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#E8D5AE] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3.5 rounded-sm bg-[#241A16]/90 border border-[#E8D5AE]/25 focus:border-[#E8D5AE] focus:ring-1 focus:ring-[#E8D5AE] text-[#F5EFE5] placeholder-[#D8C5AA]/40 text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="phoneNumber"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#E8D5AE] mb-2"
                >
                  Phone Number *
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Your mobile number"
                  className="w-full px-4 py-3.5 rounded-sm bg-[#241A16]/90 border border-[#E8D5AE]/25 focus:border-[#E8D5AE] focus:ring-1 focus:ring-[#E8D5AE] text-[#F5EFE5] placeholder-[#D8C5AA]/40 text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="eventType"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#E8D5AE] mb-2"
                >
                  Event Type
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={selectedEventType}
                  onChange={(e) => onEventTypeChange(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-sm bg-[#241A16]/90 border border-[#E8D5AE]/25 focus:border-[#E8D5AE] focus:ring-1 focus:ring-[#E8D5AE] text-[#F5EFE5] text-sm outline-none transition-colors cursor-pointer"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title} className="bg-[#241A16] text-[#F5EFE5]">
                      {s.title}
                    </option>
                  ))}
                  <option value="Baby Shower Photography" className="bg-[#241A16] text-[#F5EFE5]">
                    Baby Shower Photography
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="eventDate"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#E8D5AE] mb-2"
                >
                  Event Date
                </label>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-sm bg-[#241A16]/90 border border-[#E8D5AE]/25 focus:border-[#E8D5AE] focus:ring-1 focus:ring-[#E8D5AE] text-[#F5EFE5] text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[11px] tracking-[0.24em] uppercase text-[#E8D5AE] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your venue, ceremony timings, or photography requirements..."
                className="w-full px-4 py-3.5 rounded-sm bg-[#241A16]/90 border border-[#E8D5AE]/25 focus:border-[#E8D5AE] focus:ring-1 focus:ring-[#E8D5AE] text-[#F5EFE5] placeholder-[#D8C5AA]/40 text-sm outline-none transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-[#B65E32] hover:bg-[#9c4e28] text-[#F5EFE5] text-xs tracking-[0.28em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/40 shadow-[0_10px_28px_rgba(182,94,50,0.35)] gap-2.5"
              >
                <Send className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </MagneticButton>

              <span className="text-[11px] text-[#D8C5AA]/75">
                Direct WhatsApp enquiry &bull; +91 {BUSINESS_INFO.phoneDisplay}
              </span>
            </div>

            {submittedUrl && (
              <div className="p-4 rounded-sm bg-[#604638]/35 border border-[#E8D5AE]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5EFE5]">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D5AE] shrink-0 mt-0.5" />
                  <span>
                    WhatsApp message prepared. If a new tab did not open automatically, use the
                    direct link.
                  </span>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-xs tracking-[0.22em] uppercase text-[#E8D5AE] underline underline-offset-4 hover:text-[#F5EFE5]"
                >
                  Open WhatsApp
                </a>
              </div>
            )}
          </form>
          <div className="contact-reveal mt-6 overflow-hidden rounded-sm border border-[#E8D5AE]/25 bg-[#604638]/20 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#E8D5AE]/15 px-5 py-4">
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#E8D5AE]">Our Location</p>
                <p className="mt-1 text-sm text-[#D8C5AA]">Harish Photography, Thirukkadaiyur</p>
              </div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[10px] tracking-[0.18em] uppercase text-[#E8D5AE] underline underline-offset-4 hover:text-[#F5EFE5]"
              >
                Open Map
              </a>
            </div>
            <iframe
              title="Harish Photography location map"
              src={mapEmbedUrl}
              width="100%"
              height="280"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
