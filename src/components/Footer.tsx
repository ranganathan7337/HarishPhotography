import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/media';
import { BrandLogo } from './BrandLogo';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate: (targetId: string) => void;
  onBackToTop: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Packages', target: 'packages' },
  { label: 'Services', target: 'services' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Contact', target: 'contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onBackToTop }) => {
  const footerRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !dividerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        dividerRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          transformOrigin: 'center center',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const whatsappQuick = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.defaultWhatsappMessage
  )}`;

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#1b1310] text-[#F5EFE5] pt-16 pb-10 border-t border-[#E8D5AE]/15"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="md:col-span-3 space-y-4">
            <BrandLogo variant="full" />
            <p className="text-sm text-[#D8C5AA]/85 max-w-sm leading-relaxed pt-2">
              Wedding photography, candid storytelling, wedding videography, and sacred milestone
              celebration coverage in Thirukkadaiyur.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] tracking-[0.3em] uppercase text-[#E8D5AE] font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.target}>
                  <a
                    href={`#${link.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.target);
                    }}
                    className="text-sm text-[#D8C5AA] hover:text-[#E8D5AE] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] tracking-[0.3em] uppercase text-[#E8D5AE] font-semibold mb-4">
              Specialities
            </h3>
            <ul className="space-y-2 text-sm text-[#D8C5AA]">
              {[
                '60th Birthday (Shashti) Photography',
                '70th Birthday (Bhimaratha) Photography',
                '80th Birthday (Sadabishegam) Photography',
                'Temple Photography',
                'Wedding Muhurtham Photography',
              ].map((speciality) => (
                <li key={speciality} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B65E32]"
                  />
                  <span>{speciality}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Details Column */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] tracking-[0.3em] uppercase text-[#E8D5AE] font-semibold mb-4">
              Studio Details
            </h3>
            <ul className="space-y-3 text-sm text-[#D8C5AA]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B65E32] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#E8D5AE] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B65E32]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E8D5AE]"
                >
                  <Mail className="h-4 w-4 text-[#B65E32]" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E8D5AE] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#B65E32]" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>

            {/* Social / Quick Icons */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Harish Photo Studios"
                className="w-10 h-10 rounded-full border border-[#E8D5AE]/30 flex items-center justify-center text-[#E8D5AE] hover:bg-[#B65E32] hover:border-[#B65E32] hover:text-[#F5EFE5] transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={whatsappQuick}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Harish Photo Studios"
                className="w-10 h-10 rounded-full border border-[#E8D5AE]/30 flex items-center justify-center text-[#E8D5AE] hover:bg-[#B65E32] hover:border-[#B65E32] hover:text-[#F5EFE5] transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harish Photo Studios Instagram"
                className="w-10 h-10 rounded-full border border-[#E8D5AE]/30 flex items-center justify-center text-[#E8D5AE] hover:bg-[#B65E32] hover:border-[#B65E32] hover:text-[#F5EFE5] transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Animated Gold Divider */}
        <div
          ref={dividerRef}
          aria-hidden="true"
          className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#E8D5AE]/45 to-transparent mb-8"
        />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C5AA]/75">
          <p>{BUSINESS_INFO.copyright}</p>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2.5 text-[11px] tracking-[0.26em] uppercase text-[#E8D5AE] hover:text-[#F5EFE5] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <span className="w-9 h-9 rounded-full border border-[#E8D5AE]/35 group-hover:bg-[#B65E32] group-hover:border-[#B65E32] flex items-center justify-center transition-all duration-300 group-hover:-translate-y-0.5">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
