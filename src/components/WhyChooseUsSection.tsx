import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Aperture, Eye, HeartHandshake, Sparkles } from 'lucide-react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: HeartHandshake,
    number: '01',
    title: 'Emotion-Focused Storytelling',
    description:
      'Every frame centers on genuine human connection—the quiet anticipation, shared tears of joy, and warm family blessings.',
  },
  {
    icon: Eye,
    number: '02',
    title: 'Attention to Every Detail',
    description:
      'From woven Kanjeevaram borders and temple garlands to sacred rituals, we honor the artistry woven into your celebration.',
  },
  {
    icon: Aperture,
    number: '03',
    title: 'Beautiful Visual Memories',
    description:
      'Warm cinematic tones, thoughtful lighting, and timeless compositions designed to feel treasured for generations.',
  },
  {
    icon: Sparkles,
    number: '04',
    title: 'Personalized Photography Experience',
    description:
      'Every celebration is planned thoughtfully around your schedule, traditions, and comfort so you feel effortlessly present.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-heading',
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

      gsap.fromTo(
        '.why-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid',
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
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#241A16] border-t border-[#E8D5AE]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="why-heading inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#B65E32]" />
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#E8D5AE] font-semibold">
              Our Philosophy
            </span>
            <span className="h-[1px] w-8 bg-[#B65E32]" />
          </div>

          <h2 className="why-heading font-[var(--font-display)] text-4xl sm:text-5xl md:text-6xl tracking-[0.03em] text-[#F5EFE5]">
            EVERY DETAIL <span className="italic text-[#E8D5AE]">MATTERS.</span>
          </h2>
        </div>

        <div className="why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="why-card group relative p-7 sm:p-8 rounded-sm bg-gradient-to-b from-[#604638]/25 to-[#241A16] border border-[#E8D5AE]/20 hover:border-[#E8D5AE]/60 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-full border border-[#E8D5AE]/35 bg-[#241A16] flex items-center justify-center text-[#E8D5AE] group-hover:bg-[#B65E32] group-hover:border-[#B65E32] group-hover:text-[#F5EFE5] group-hover:scale-105 transition-all duration-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-[var(--font-display)] text-2xl text-[#E8D5AE]/40 group-hover:text-[#E8D5AE] transition-colors">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-display)] text-2xl text-[#F5EFE5] group-hover:text-[#E8D5AE] transition-colors mb-3 leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#D8C5AA]/90 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-8 h-[1px] w-10 group-hover:w-full bg-gradient-to-r from-[#B65E32] to-[#E8D5AE] transition-all duration-500"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
