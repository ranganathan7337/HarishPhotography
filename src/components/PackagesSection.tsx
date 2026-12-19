import React, { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/media';

const PACKAGE_OPTIONS = [
  {
    name: 'Unlimited Photo Soft Copies',
    oneDayPrice: '₹2,000',
    twoDayPrice: '₹2,500',
    features: [
      'Unlimited photo soft copies',
      `Delivery by email (${BUSINESS_INFO.email}) and WhatsApp`,
    ],
  },
  {
    name: 'Unlimited Photo Soft Copies with Pendrive',
    oneDayPrice: '₹2,500',
    twoDayPrice: '₹3,000',
    features: ['Unlimited photo soft copies', 'Photos provided on a pendrive'],
  },
  {
    name: 'Photo and Video',
    oneDayPrice: '₹5,500',
    twoDayPrice: '₹7,000',
    features: [
      'Photo and video coverage',
      'Photo soft copies',
      'Edited video',
      'Pendrive sent by courier (courier included)',
    ],
  },
  {
    name: 'Photo and Video with 100-Photo Album',
    oneDayPrice: '₹8,000',
    twoDayPrice: '₹10,000',
    features: [
      'Photo and video coverage',
      'Printed album with 100 selected photos',
      'Video editing',
      'Pendrive sent by courier (courier included)',
    ],
  },
  {
    name: 'Photo and Video with 150-Photo Album',
    oneDayPrice: '₹9,500',
    twoDayPrice: '₹11,500',
    features: [
      'Photo and video coverage',
      'Printed album with 150 selected photos',
      'Video editing',
      '3–5 minute highlight video',
      '32GB pendrive sent by courier (courier included)',
    ],
  },
] as const;

export const PackagesSection: React.FC = () => {
  const [duration, setDuration] = useState<'one-day' | 'two-day'>('one-day');
  const whatsappMessage = encodeURIComponent(
    'Hello Harish Photo Studios, I would like to enquire about the Milestone Temple Events packages. Please share availability and details.'
  );
  const durationLabel = duration === 'one-day' ? 'One Day' : 'Two Day';

  return (
    <section
      id="packages"
      className="relative border-t border-[#E8D5AE]/10 bg-gradient-to-b from-[#241A16] via-[#604638]/25 to-[#241A16] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <article className="flex flex-col overflow-hidden rounded-sm border border-[#E8D5AE]/25 bg-[#241A16] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="relative">
            <img
              src="./images/milestone-temple-events.jpeg"
              alt="Colorful Hindu temple entrance with a gopuram under a clear blue sky"
              className="h-64 w-full object-cover sm:h-80"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241A16]/85 to-transparent px-6 pb-5 pt-14 sm:px-8"
            >
              <p className="font-[var(--font-engraved)] text-lg font-semibold uppercase tracking-[0.3em] text-[#F5EFE5] drop-shadow sm:text-2xl">
                Harish Photography
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#E8D5AE] drop-shadow sm:text-xs">
                15+ Years of Experience
              </p>
            </div>
          </div>
          <div className="border-b border-[#E8D5AE]/15 p-5 sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E8D5AE]">
                  Photography Package
                </p>
                <h1 className="font-[var(--font-display)] text-3xl tracking-[0.03em] text-[#F5EFE5] sm:text-5xl">
                  Milestone Temple Events
                </h1>
              </div>
              <div
                className="inline-flex w-full rounded-sm border border-[#E8D5AE]/30 p-1 sm:w-fit"
                role="group"
                aria-label="Select package duration"
              >
                {([
                  { value: 'one-day', label: 'One Day Package' },
                  { value: 'two-day', label: 'Two Day Package' },
                ] as const).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={duration === option.value}
                    onClick={() => setDuration(option.value)}
                    className={`flex-1 px-1 py-2.5 text-xs font-semibold uppercase tracking-[0.03em] transition-colors sm:flex-none sm:px-4 sm:text-sm sm:tracking-[0.1em] ${
                      duration === option.value
                        ? 'bg-[#B65E32] text-[#F5EFE5]'
                        : 'text-[#D8C5AA] hover:text-[#F5EFE5]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-sm leading-relaxed text-[#D8C5AA]">
                {durationLabel} photography coverage for temple ceremonies and milestone celebrations.
              </p>

              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E8D5AE]">
                  Package Options
                </p>
                <div className="mt-3 space-y-3">
                  {PACKAGE_OPTIONS.map((option, index) => (
                    <section
                      key={option.name}
                      className="border border-[#E8D5AE]/20 px-4 py-4 sm:px-5"
                      aria-labelledby={`package-option-${index + 1}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3
                          id={`package-option-${index + 1}`}
                          className="text-sm font-semibold leading-relaxed text-[#F5EFE5]"
                        >
                          {index + 1}. {option.name}
                        </h3>
                        <p className="shrink-0 text-lg font-semibold text-[#E8D5AE]">
                          {duration === 'one-day' ? option.oneDayPrice : option.twoDayPrice}
                        </p>
                      </div>
                      <ul className="mt-3 space-y-1.5 pl-5 text-sm leading-relaxed text-[#D8C5AA]">
                        {option.features.map((feature) => (
                          <li key={feature} className="list-disc">
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                          `Hello Harish Photo Studios, I would like to choose the ${durationLabel} Package ${index + 1}: ${option.name} (${duration === 'one-day' ? option.oneDayPrice : option.twoDayPrice}). Included: ${option.features.join('; ')}. Please share availability and booking details.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm border border-[#E8D5AE]/35 bg-[#B65E32] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5EFE5] shadow-[0_6px_20px_rgba(182,94,50,0.25)] transition-colors hover:bg-[#9c4e28]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Choose this package on WhatsApp
                      </a>
                    </section>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E8D5AE]/30 bg-[#604638]/70 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5EFE5] transition-colors hover:bg-[#604638]"
              >
                <Phone className="h-4 w-4 text-[#E8D5AE]" />
                Call
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E8D5AE]/35 bg-[#B65E32] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5EFE5] transition-colors hover:bg-[#9c4e28]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
