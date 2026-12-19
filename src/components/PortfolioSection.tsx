import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/media';
import { LuxuryImage } from './LuxuryImage';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioSectionProps {
  activeCategory: GalleryCategory;
  onSelectCategory: (cat: GalleryCategory) => void;
  onOpenGallery?: () => void;
  fullPage?: boolean;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenGallery,
  fullPage = false,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotionPref();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = fullPage ? filteredItems : filteredItems.slice(0, 4);
  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-heading',
        { y: 24, opacity: 0 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Lightbox keyboard navigation & scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  // Reset lightbox if category changes while open
  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={`relative py-24 sm:py-32 bg-[#241A16] border-t border-[#E8D5AE]/10 ${
        fullPage ? 'min-h-screen' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="gallery-heading inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#E8D5AE]/60" />
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#B65E32] font-semibold">
              {fullPage ? 'Complete Portfolio' : 'Gallery Preview'}
            </span>
            <span className="h-[1px] w-8 bg-[#E8D5AE]/60" />
          </div>

          <h2 className="gallery-heading font-sans text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] tracking-[0.04em] text-[#F5EFE5] mb-4">
            STORIES TOLD THROUGH{' '}
            <span className="text-[#E8D5AE]">OUR LENS.</span>
          </h2>
          <p className="gallery-heading text-sm sm:text-base text-[#D8C5AA]">
            {fullPage
              ? 'Browse our complete collection of wedding, birthday, housewarming, milestone, bridal, candid, and ceremony photographs.'
              : 'A glimpse of the moments we capture. Select the photograph to preview it, or explore the full gallery.'}
          </p>
        </div>

        {/* Category Filter Tabs */}
        {fullPage && (
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="gallery-heading flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`relative px-4 sm:px-5 py-2 text-[11px] tracking-[0.22em] uppercase rounded-sm transition-colors duration-300 cursor-pointer border ${
                    active
                      ? 'text-[#241A16] border-[#E8D5AE] font-semibold'
                      : 'text-[#D8C5AA] border-[#E8D5AE]/20 hover:border-[#E8D5AE]/50 hover:text-[#E8D5AE] bg-[#2d211b]/60'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeGalleryFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#E8D5AE] rounded-[1px] -z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Responsive Editorial Masonry Layout */}
        <motion.div
          layout={!reducedMotion}
          id="gallery-photos"
          className={
            fullPage
              ? 'grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3'
              : 'grid grid-cols-2 max-w-4xl mx-auto gap-4 sm:gap-6'
          }
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.28) }}
                className={`${
                  fullPage ? 'w-full' : 'w-full'
                } group relative overflow-hidden rounded-sm border border-[#E8D5AE]/20 hover:border-[#E8D5AE]/65 bg-[#2d211b] shadow-[0_14px_38px_rgba(0,0,0,0.45)] transition-colors duration-400`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  data-cursor-media="VIEW"
                  aria-label={`Open ${item.title} (${item.category}) in lightbox`}
                  className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AE]"
                >
                  <div className={`relative w-full ${item.aspectClass} overflow-hidden bg-[#1b1310]`}>
                    <LuxuryImage
                      src={item.src}
                      alt={item.alt}
                      wrapperClassName="w-full h-full"
                      className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Subtle Gold Overlay */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#241A16]/90 via-[#241A16]/20 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-400"
                    />

                    {/* Expand icon */}
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#241A16]/75 border border-[#E8D5AE]/40 text-[#E8D5AE] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <Expand className="w-4 h-4" />
                    </span>

                    {/* Editorial Caption */}
                    <figcaption className="absolute bottom-0 inset-x-0 p-5 transform transition-transform duration-400 group-hover:-translate-y-1">
                      <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-[#B65E32] font-semibold mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-[var(--font-display)] text-2xl text-[#F5EFE5] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#D8C5AA]/80 mt-1">
                        {item.location}
                      </p>
                    </figcaption>
                  </div>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        {!fullPage && (
          <div className="gallery-heading mt-10 flex justify-center">
            <a
              href="#gallery"
              onClick={(event) => {
                if (!onOpenGallery) return;
                event.preventDefault();
                onOpenGallery();
              }}
              className="inline-flex items-center gap-3 border border-[#E8D5AE]/40 bg-[#B65E32] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F5EFE5] transition-colors hover:bg-[#9c4e28]"
            >
              Explore Gallery
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] bg-[#241A16]/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeLightboxItem.title} image preview`}
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full border border-[#E8D5AE]/40 bg-[#241A16]/80 text-[#E8D5AE] hover:bg-[#B65E32] hover:border-[#B65E32] hover:text-[#F5EFE5] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {visibleItems.length > 1 && (
              <>
                {/* Prev Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-[#E8D5AE]/35 bg-[#241A16]/80 text-[#E8D5AE] hover:bg-[#604638] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-[#E8D5AE]/35 bg-[#241A16]/80 text-[#E8D5AE] hover:bg-[#604638] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Lightbox Frame */}
            <motion.div
              key={activeLightboxItem.id}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[86vh] flex flex-col items-center"
            >
              <div className="relative w-full max-h-[72vh] overflow-hidden rounded-sm border border-[#E8D5AE]/35 bg-[#1b1310] shadow-[0_30px_80px_rgba(0,0,0,0.8)] flex items-center justify-center">
                <img
                  src={activeLightboxItem.srcLarge}
                  alt={activeLightboxItem.alt}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 px-1 text-left">
                <div>
                  <span className="text-[10px] tracking-[0.32em] uppercase text-[#B65E32] font-semibold">
                    {activeLightboxItem.category} &bull; {activeLightboxItem.location}
                  </span>
                  <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl text-[#F5EFE5]">
                    {activeLightboxItem.title}
                  </h3>
                </div>
                <span className="text-xs tracking-[0.28em] text-[#E8D5AE]/80 tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
