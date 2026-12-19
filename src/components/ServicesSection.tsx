import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, ServiceItem } from '../data/media';
import { LuxuryImage } from './LuxuryImage';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

interface ServiceCardProps {
  service: ServiceItem;
  reducedMotion: boolean;
  packagesPage: boolean;
  onExplore: (service: ServiceItem) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  reducedMotion,
  packagesPage,
  onExplore,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [detailsOpen, setDetailsOpen] = React.useState(false);

  useEffect(() => {
    if (!detailsOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousActiveElement =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDetailsOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailsOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(
      2
    )}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-media="EXPLORE"
      className="service-card group relative flex flex-col bg-[#241A16] border border-[#E8D5AE]/20 hover:border-[#E8D5AE]/65 rounded-sm overflow-hidden transition-[border-color,box-shadow,transform] duration-500 ease-out shadow-[0_14px_38px_rgba(0,0,0,0.4)] hover:shadow-[0_24px_54px_rgba(0,0,0,0.65)] will-change-transform"
    >
      {/* Animated gold corner accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-0 h-[1.5px] bg-[#E8D5AE] group-hover:w-full transition-all duration-500 z-20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-0 h-[1.5px] bg-[#B65E32] group-hover:w-full transition-all duration-500 z-20"
      />

      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <LuxuryImage
          src={service.image}
          alt={service.alt}
          wrapperClassName="w-full h-full"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#241A16] via-[#241A16]/25 to-transparent"
        />

        {/* Index Badge */}
        <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#241A16]/80 backdrop-blur-xs border border-[#E8D5AE]/30 rounded-sm">
          <span className="text-[10px] tracking-[0.28em] text-[#E8D5AE] font-medium">
            {service.number}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 justify-between p-4 sm:p-6">
        <div>
          <h3 className="font-[var(--font-display)] text-lg sm:text-2xl text-[#F5EFE5] group-hover:text-[#E8D5AE] transition-colors duration-300 mb-3">
            {service.title}
          </h3>
          {!packagesPage && (
            <p className="text-xs sm:text-sm text-[#D8C5AA]/90 leading-relaxed mb-4 line-clamp-3">
              {service.description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => (packagesPage ? setDetailsOpen(true) : onExplore(service))}
          aria-haspopup={packagesPage ? 'dialog' : undefined}
          className="inline-flex items-center justify-between w-full pt-4 border-t border-[#E8D5AE]/15 text-xs tracking-[0.26em] uppercase text-[#E8D5AE] group-hover:text-[#F5EFE5] transition-colors cursor-pointer"
        >
          <span>{packagesPage ? 'Explore Package' : 'Explore Service'}</span>
          <span className="w-8 h-8 rounded-full border border-[#E8D5AE]/35 group-hover:bg-[#B65E32] group-hover:border-[#B65E32] flex items-center justify-center transition-all duration-300">
            <ChevronDown className="w-3.5 h-3.5 -rotate-90 transition-transform duration-300" />
          </span>
        </button>

        {!packagesPage && <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-3 py-2.5 sm:py-3 bg-[#604638]/70 hover:bg-[#604638] text-[#F5EFE5] text-[10px] tracking-[0.12em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/30 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#E8D5AE]" />
            <span>Call</span>
          </a>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
              `Hello Harish Photo Studios, I would like to enquire about ${service.title}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-3 py-2.5 sm:py-3 bg-[#B65E32] hover:bg-[#9c4e28] text-[#F5EFE5] text-[10px] tracking-[0.12em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/35 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>}
      </div>

      {detailsOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#120d0b]/90 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setDetailsOpen(false)}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`service-dialog-title-${service.id}`}
              className="relative w-full max-w-3xl max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain rounded-sm border border-[#E8D5AE]/30 bg-[#241A16] shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setDetailsOpen(false)}
                aria-label="Close package details"
                className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D5AE]/45 bg-[#241A16]/85 text-[#E8D5AE] hover:bg-[#B65E32] hover:text-[#F5EFE5] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <img src={service.image} alt={service.alt} className="h-52 sm:h-72 w-full object-cover" />

              <div className="p-6 sm:p-9">
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#B65E32] font-semibold mb-2">
                  {service.subtitle}
                </p>
                <h2
                  id={`service-dialog-title-${service.id}`}
                  className="font-[var(--font-display)] text-2xl sm:text-4xl text-[#F5EFE5] mb-4"
                >
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-[#D8C5AA] leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 border-t border-[#E8D5AE]/20 pt-6">
                  <h3 className="text-[11px] tracking-[0.24em] uppercase text-[#E8D5AE] font-semibold mb-3">
                    Package Details
                  </h3>
                  <p className="text-sm text-[#D8C5AA] leading-relaxed">{service.details}</p>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#604638]/70 hover:bg-[#604638] text-[#F5EFE5] text-xs tracking-[0.12em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/30 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#E8D5AE]" />
                    Call Studio
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Harish Photo Studios, I would like to enquire about ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#B65E32] hover:bg-[#9c4e28] text-[#F5EFE5] text-xs tracking-[0.12em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/35 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </article>
  );
};

interface ServicesSectionProps {
  packagesPage?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ packagesPage = false }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLElement>(null);
  const [selectedService, setSelectedService] = React.useState<ServiceItem | null>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (!selectedService) return;
    detailsRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [selectedService, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.services-heading',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.service-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id={packagesPage ? 'packages' : 'services'}
      ref={sectionRef}
      className={`relative py-24 sm:py-32 bg-gradient-to-b from-[#241A16] via-[#604638]/40 to-[#241A16] border-t border-[#E8D5AE]/10 ${
        packagesPage ? 'min-h-screen' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <div className="services-heading inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#B65E32]" />
              <span className="text-[11px] tracking-[0.35em] uppercase text-[#E8D5AE] font-semibold">
                {packagesPage ? 'Our Packages' : 'Photography Services'}
              </span>
            </div>
            <h2 className="services-heading font-sans text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] tracking-[0.04em] text-[#F5EFE5]">
                {packagesPage ? (
                  <>
                    SERVICE <span className="italic text-[#E8D5AE]">PACKAGES</span>
                  </>
                ) : (
                  <>
                    OUR <span className="text-[#E8D5AE]">SERVICES</span>
                  </>
                )}
            </h2>
          </div>

          <p className="services-heading max-w-md text-sm sm:text-base text-[#D8C5AA] leading-relaxed">
            {packagesPage
              ? 'Browse packages for weddings, housewarmings, birthdays, and milestone celebrations. Select a package to view its full details.'
              : 'Photography for weddings, housewarmings, birthdays, and pre-wedding sessions.'}
          </p>
        </div>

        {/* Service Editorial Grid */}
        <div className="services-grid grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              reducedMotion={reducedMotion}
              packagesPage={packagesPage}
              onExplore={setSelectedService}
            />
          ))}
        </div>

        {!packagesPage && selectedService && (
          <section
            ref={detailsRef}
            aria-labelledby="selected-service-title"
            className="scroll-mt-24 mt-12 sm:mt-16 border border-[#E8D5AE]/25 bg-[#241A16]/80"
          >
            <div className="grid md:grid-cols-2">
              <img
                src={selectedService.image}
                alt={selectedService.alt}
                className="w-full h-64 sm:h-80 md:h-full min-h-64 object-cover"
              />
              <div className="p-6 sm:p-9 lg:p-12">
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#B65E32] font-semibold mb-2">
                  {selectedService.subtitle}
                </p>
                <h3
                  id="selected-service-title"
                  className="font-[var(--font-display)] text-3xl sm:text-4xl text-[#F5EFE5] mb-4"
                >
                  {selectedService.title}
                </h3>
                <p className="text-sm sm:text-base text-[#D8C5AA] leading-relaxed">
                  {selectedService.description}
                </p>
                <div className="mt-6 border-t border-[#E8D5AE]/20 pt-6">
                  <h4 className="text-[11px] tracking-[0.24em] uppercase text-[#E8D5AE] font-semibold mb-3">
                    Service Details
                  </h4>
                  <p className="text-sm text-[#D8C5AA] leading-relaxed">
                    {selectedService.details}
                  </p>
                </div>
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#604638]/70 hover:bg-[#604638] text-[#F5EFE5] text-xs tracking-[0.12em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/30 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#E8D5AE]" />
                    Call Studio
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Harish Photo Studios, I would like to enquire about ${selectedService.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#B65E32] hover:bg-[#9c4e28] text-[#F5EFE5] text-xs tracking-[0.12em] uppercase font-semibold rounded-sm border border-[#E8D5AE]/35 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(null);
                    sectionRef.current?.scrollIntoView({
                      behavior: reducedMotion ? 'auto' : 'smooth',
                      block: 'start',
                    });
                  }}
                  className="mt-6 text-xs tracking-[0.2em] uppercase text-[#E8D5AE] hover:text-[#F5EFE5] transition-colors"
                >
                  Back to Services
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </section>
  );
};
