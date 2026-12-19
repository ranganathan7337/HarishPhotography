import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/media';

export const FloatingCallButton: React.FC = () => (
  <a
    href={BUSINESS_INFO.phoneHref}
    aria-label={`Call Harish Photo Studios at ${BUSINESS_INFO.phoneDisplay}`}
    className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-[#E8D5AE]/40 bg-[#B65E32] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5EFE5] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#9c4e28] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AE] sm:bottom-7 sm:right-7"
  >
    <Phone className="h-4 w-4" />
    <span>Call Now</span>
  </a>
);
