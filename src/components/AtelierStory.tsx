import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { ATELIER_CHAPTERS, ATELIER_IMAGE, PRODUCTS } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface AtelierStoryProps {
  onOpenAtelierPage: () => void;
}

export function AtelierStory({ onOpenAtelierPage }: AtelierStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const expandFrameRef = useRef<HTMLDivElement>(null);
  const expandImgRef = useRef<HTMLImageElement>(null);
  const floatingRingRef = useRef<HTMLDivElement>(null);
  const parallaxCopyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Expand atelier image smoothly as the user scrolls
        if (expandFrameRef.current && expandImgRef.current) {
          gsap.fromTo(
            expandFrameRef.current,
            { scale: 0.86, clipPath: 'inset(6% 8% 6% 8%)' },
            {
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: expandFrameRef.current,
                start: 'top 85%',
                end: 'center 42%',
                scrub: 0.65,
              },
            }
          );

          gsap.fromTo(
            expandImgRef.current,
            { scale: 1.18, yPercent: -6 },
            {
              scale: 1.0,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: expandFrameRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }

        // Opposing-speed parallax editorial text block
        if (parallaxCopyRef.current) {
          gsap.fromTo(
            parallaxCopyRef.current,
            { y: 55 },
            {
              y: -35,
              ease: 'none',
              scrollTrigger: {
                trigger: parallaxCopyRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }

        // Floating jewellery cameo drifting gracefully between dark/light chapters
        if (floatingRingRef.current) {
          gsap.fromTo(
            floatingRingRef.current,
            { y: -60, rotateZ: -6, scale: 0.92 },
            {
              y: 50,
              rotateZ: 5,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="relative w-full bg-[#F4EFE6] text-[#171411] py-24 md:py-36 overflow-hidden -mt-px"
    >
      {/* Subtle overlapping top bevel band transitioning from Obsidian to Alabaster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#0B0A09]/12 to-transparent"
      />

      {/* Floating jewellery plate overlapping section boundary */}
      <div
        ref={floatingRingRef}
        className="hidden xl:block pointer-events-none absolute right-[5%] top-12 z-20 w-[210px] aspect-[4/3] overflow-hidden shadow-[0_28px_60px_-18px_rgba(23,20,17,0.38)] will-change-transform"
      >
        <img
          src={PRODUCTS[3].image}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Intro Split: Left-to-right eyebrow + Right-to-left prose */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end mb-16">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ x: -24, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.2em] text-[#8E6A28]"
            >
              Parisian Craftsmanship · Savoir-Faire
            </motion.p>
            <div className="mt-3 overflow-hidden">
              <motion.h2
                initial={{ y: '108%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.5rem,4.6vw,4.4rem)] font-normal leading-[1.03] text-[#171411] [text-wrap:balance]"
              >
                Forged Slow, <span className="italic text-[#8E6A28]">Measured</span> by Hand
              </motion.h2>
            </div>
          </div>

          <motion.div
            ref={parallaxCopyRef}
            initial={{ x: 36, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 will-change-transform"
          >
            <p className="text-[15px] leading-[1.72] text-[#4C443A] max-w-[48ch]">
              Behind a quiet courtyard doorway at 14 Place Vendôme, nine master goldsmiths, engravers, and gem setters devote between 50 and 190 hours to every single silhouette.
            </p>
            <button
              type="button"
              onClick={onOpenAtelierPage}
              className="group mt-6 inline-flex items-center gap-2.5 border-b border-[#171411]/40 pb-1 text-[13px] font-medium tracking-[0.06em] text-[#171411] hover:border-[#8E6A28] hover:text-[#8E6A28] transition-colors cursor-pointer"
            >
              <span>Visit the Atelier</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>

        {/* Scroll-expanding cinematic photography plate */}
        <div
          ref={expandFrameRef}
          className="relative aspect-[16/9] w-full overflow-hidden bg-[#171411] will-change-transform"
        >
          <img
            ref={expandImgRef}
            src={ATELIER_IMAGE}
            alt="Master goldsmith measuring a diamond ring setting with brass calipers inside the Orvéa Parisian atelier"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover will-change-transform"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0A09]/70 via-[#0B0A09]/25 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5F0E6]/90">
            <span>Place Vendôme Bench No. 04 · Setting & Finishing</span>
            <span className="tabular-nums">40× Stereoscopic Inspection</span>
          </div>
        </div>

        {/* Three Craftsmanship Chapters with alternating slide entrances */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3">
          {ATELIER_CHAPTERS.map((chapter, idx) => (
            <motion.div
              key={chapter.index}
              initial={{
                opacity: 0,
                x: idx === 0 ? -36 : idx === 2 ? 36 : 0,
                y: idx === 1 ? 36 : 0,
              }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#171411]/16 pt-6"
            >
              <span className="text-xs tracking-[0.2em] text-[#8E6A28] tabular-nums">
                {chapter.index}
              </span>
              <h3 className="mt-3 font-display text-[26px] leading-[1.18] text-[#171411]">
                {chapter.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#554C41]">
                {chapter.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
