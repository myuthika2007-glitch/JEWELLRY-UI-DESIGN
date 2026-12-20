import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Compass } from 'lucide-react';
import { Product } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  featured: Product;
  onExploreCollection: () => void;
  onInspectProduct: (product: Product) => void;
  onOpen360: (product: Product) => void;
}

const HEADLINE_LINES = ['Sculpted', 'Gold in', 'Quiet Motion'];

export function HeroSection({
  featured,
  onExploreCollection,
  onInspectProduct,
  onOpen360,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const [heroLoaded, setHeroLoaded] = useState(true);
  const [heroMode, setHeroMode] = useState<'studio' | 'model'>('studio');

  // Subtle 3D tilt driven by pointer position on the hero centerpiece
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });
  const sheenX = useTransform(pointerX, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(pointerY, [-0.5, 0.5], ['15%', '85%']);
  const heroSheenGradient = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(245, 224, 172, 0.22) 0%, transparent 55%)`
  );

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleStageLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Background zooms in and drifts opposite to foreground on scroll
        if (bgLayerRef.current) {
          gsap.fromTo(
            bgLayerRef.current,
            { scale: 1.0, yPercent: 0 },
            {
              scale: 1.18,
              yPercent: -8,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }

        // Foreground typography gently slides downwards against background lift
        if (foregroundRef.current) {
          gsap.to(foregroundRef.current, {
            y: 68,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          });
        }

        // Jewellery floats gently downwards with slight counter-scale on exit
        if (imageWrapRef.current) {
          gsap.to(imageWrapRef.current, {
            y: -48,
            scale: 1.04,
            rotateZ: -1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.65,
            },
          });
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0B0A09] pt-[72px] flex flex-col justify-between"
    >
      {/* Parallax atmospheric background layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-center will-change-transform"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(212,175,106,0.16)_0%,rgba(20,16,12,0.78)_45%,#0B0A09_88%)]" />
        <img
          src={featured.image}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-[0.14] blur-[2px] scale-105"
        />
      </div>

      {/* Delicate drifting gold orbital lines */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1200 800"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        animate={{ y: [0, -14, 0], rotate: [0, 0.8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse
          cx="820"
          cy="410"
          rx="420"
          ry="290"
          fill="none"
          stroke="#D4AF6A"
          strokeWidth="0.7"
          strokeOpacity="0.45"
          transform="rotate(-14 820 410)"
        />
        <ellipse
          cx="840"
          cy="415"
          rx="340"
          ry="230"
          fill="none"
          stroke="#D4AF6A"
          strokeWidth="0.5"
          strokeOpacity="0.28"
          strokeDasharray="6 10"
          transform="rotate(10 840 415)"
        />
      </motion.svg>

      {/* Subtle floating gold spark nodes */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[24%] h-1.5 w-1.5 rounded-full bg-[#E5C989]/70"
        animate={{ y: [0, -18, 0], opacity: [0.35, 0.9, 0.35] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute left-[46%] bottom-[22%] h-1 w-1 rounded-full bg-[#D4AF6A]/60"
        animate={{ y: [0, 14, 0], opacity: [0.25, 0.75, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
      />

      {/* Main Split Campaign Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-6 py-10 md:px-10 lg:grid-cols-12 lg:gap-10 lg:py-16">
        {/* Left: Word-by-word masked headline + upward supporting text + spring CTAs */}
        <div ref={foregroundRef} className="lg:col-span-5 flex flex-col justify-center will-change-transform">
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="mb-6 text-xs tracking-[0.2em] text-[#D4AF6A]"
          >
            High Jewellery Collection · Autumn 2026
          </motion.p>

          <h1 className="font-display text-[clamp(3.2rem,5.6vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.01em] text-[#FAF7F2] [text-wrap:balance]">
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span key={line} className="block overflow-hidden pb-1">
                {line.split(' ').map((word, wordIdx) => {
                  const globalDelay = 0.18 + lineIdx * 0.12 + wordIdx * 0.08;
                  return (
                    <motion.span
                      key={`${word}-${wordIdx}`}
                      className={`inline-block mr-[0.26em] last:mr-0 ${
                        word === 'Motion' ? 'italic text-[#E8C988]' : ''
                      }`}
                      initial={{ y: '112%', rotate: 2 }}
                      animate={{ y: '0%', rotate: 0 }}
                      transition={{
                        duration: 0.88,
                        ease: [0.16, 1, 0.3, 1],
                        delay: globalDelay,
                      }}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.58 }}
            className="mt-7 max-w-[46ch] text-[15px] leading-[1.68] text-[#C8BFB0]"
          >
            Architectural 18k yellow gold, calibrated diamonds, and Colombian emeralds shaped by hand in Place Vendôme—engineered to move naturally with light and body.
          </motion.p>

          {/* Spring-animated CTA buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              onClick={onExploreCollection}
              initial={{ scale: 0.82, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.72 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-cursor="Explore"
              className="group relative overflow-hidden bg-[#D4AF6A] px-7 py-3.5 text-[13px] font-medium tracking-[0.1em] text-[#0B0A09] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F2]"
            >
              <span className="absolute inset-0 bg-[#FAF7F2] -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
              <span className="relative flex items-center gap-2.5 whitespace-nowrap">
                Explore Collection
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" strokeWidth={1.6} />
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => onOpen360(featured)}
              initial={{ scale: 0.82, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.84 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-cursor="360°"
              className="flex items-center gap-2.5 border border-[#F5F0E6]/28 px-6 py-3.5 text-[13px] tracking-[0.08em] text-[#FAF7F2] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors duration-300 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
            >
              <Compass className="h-4 w-4" strokeWidth={1.5} />
              Inspect in 360°
            </motion.button>
          </div>
        </div>

        {/* Right: Jewellery centerpiece sliding in from right with 3D rotation */}
        <div
          ref={imageWrapRef}
          className="lg:col-span-7 perspective-stage will-change-transform"
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
        >
          <motion.div
            initial={{ x: '26%', opacity: 0, rotateY: -22, rotateX: 8, scale: 0.92 }}
            animate={{ x: '0%', opacity: 1, rotateY: 0, rotateX: 0, scale: 1 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{ rotateX: tiltX, rotateY: tiltY }}
            className="preserve-3d relative group"
          >
            <div className="relative block w-full overflow-hidden bg-[#14110D] shadow-[0_38px_90px_-24px_rgba(0,0,0,0.85)]">
              <button
                type="button"
                onClick={() => onInspectProduct(featured)}
                data-cursor="Zoom In"
                className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {heroLoaded ? (
                    <img
                      src={heroMode === 'model' ? featured.modelImage : featured.image}
                      alt={featured.name}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroLoaded(false)}
                      className={`h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                        heroMode === 'model' ? 'object-top' : 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1C1814] to-[#0B0A09] text-[#D4AF6A]">
                      <span className="font-display text-2xl">{featured.name}</span>
                    </div>
                  )}

                  {/* Dynamic pointer-tracked specular light reflection */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: heroSheenGradient }}
                  />

                  {/* Measured scrim for crisp overlay legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0A09]/88 via-[#0B0A09]/35 to-transparent" />

                  {/* Clean unboxed editorial caption pinned over shadow */}
                  <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 md:p-8">
                    <div>
                      <p className="text-xs tracking-[0.12em] text-[#D4AF6A]">
                        {featured.reference} · {heroMode === 'model' ? 'Worn Portrait' : 'Featured Piece'}
                      </p>
                      <p className="mt-1 font-display text-2xl md:text-3xl text-[#FAF7F2]">
                        {featured.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#C8BFB0]">{featured.caratWeight}</p>
                      <p className="mt-0.5 text-sm font-medium text-[#FAF7F2] tabular-nums">
                        $28,400
                      </p>
                    </div>
                  </div>
                </div>
              </button>

              {/* Quick Studio / Worn Toggle */}
              <div className="absolute right-4 top-4 z-20 flex items-center gap-1 border border-[#F5F0E6]/20 bg-[#0B0A09]/78 backdrop-blur-md p-1">
                <button
                  type="button"
                  onClick={() => setHeroMode('studio')}
                  className={`px-3 py-1 text-[11px] tracking-[0.06em] transition-colors cursor-pointer ${
                    heroMode === 'studio'
                      ? 'bg-[#D4AF6A] text-[#0B0A09] font-medium'
                      : 'text-[#EAE2D3] hover:text-[#D4AF6A]'
                  }`}
                >
                  Macro
                </button>
                <button
                  type="button"
                  onClick={() => setHeroMode('model')}
                  className={`px-3 py-1 text-[11px] tracking-[0.06em] transition-colors cursor-pointer ${
                    heroMode === 'model'
                      ? 'bg-[#D4AF6A] text-[#0B0A09] font-medium'
                      : 'text-[#EAE2D3] hover:text-[#D4AF6A]'
                  }`}
                >
                  On Model
                </button>
              </div>
            </div>

            {/* Subtle depth offset hairline frame behind card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-full w-full border border-[#D4AF6A]/22 hidden sm:block"
              style={{ transform: 'translateZ(-40px)' }}
            />
          </motion.div>
        </div>
      </div>

      {/* Quiet bottom editorial anchor strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95, duration: 0.7 }}
        className="relative z-10 border-t border-[#F5F0E6]/10"
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs text-[#B0A696] md:px-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>18k Recycled Gold</span>
            <span aria-hidden="true">·</span>
            <span>Place Vendôme Atelier</span>
            <span aria-hidden="true">·</span>
            <span>GIA Certified Stones</span>
          </div>
          <button
            type="button"
            onClick={onExploreCollection}
            className="text-[#EAE2D3] hover:text-[#D4AF6A] transition-colors cursor-pointer"
          >
            Scroll to explore
          </button>
        </div>
      </motion.div>
    </section>
  );
}
