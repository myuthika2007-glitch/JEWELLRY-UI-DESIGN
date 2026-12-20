import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, Sparkles } from 'lucide-react';
import { formatPrice, Product } from '../data/catalog';

interface PopDeckShowcaseProps {
  products: Product[];
  onPopView: (product: Product) => void;
  onOpen360: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export function PopDeckShowcase({
  products,
  onPopView,
  onOpen360,
  onAddToBag,
}: PopDeckShowcaseProps) {
  const [index, setIndex] = useState(4); // Default on the breathtaking Ciel Sapphire Brooch!
  const [direction, setDirection] = useState<1 | -1>(1);

  const count = products.length;
  const active = products[index];
  const prevItem = products[(index - 1 + count) % count];
  const nextItem = products[(index + 1) % count];

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((curr) => (curr + dir + count) % count);
  };

  return (
    <section
      id="pop-showcase"
      className="relative w-full bg-[#13110F] text-[#F5F0E6] py-24 md:py-32 border-t border-[#F5F0E6]/10 overflow-hidden"
    >
      {/* Dynamic ambient gemstone color aura morphing behind deck */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.75, scale: 1 }}
          exit={{ opacity: 0, scale: 1.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[560px] w-[760px] rounded-full blur-[120px]"
          style={{ background: active.accentGlow }}
        />
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left: Pop-Up Lookbook Copy & Controls */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-xs tracking-[0.2em] text-[#D4AF6A]">
              Interactive Pop-Up Deck
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4.2vw,3.85rem)] font-normal leading-[1.05] text-[#FAF7F2]">
              Flip Through the <span className="italic text-[#E8C988]">Vault</span>
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="mt-8 border-t border-[#D4AF6A]/25 pt-7"
              >
                <p className="text-xs tracking-[0.14em] text-[#D4AF6A]">
                  {active.category} · {active.reference} · {active.edition}
                </p>
                <h3 className="mt-2 font-display text-3xl md:text-4xl text-[#FAF7F2]">
                  {active.name}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#C8BFB0] max-w-[46ch]">
                  {active.description}
                </p>
                <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <span className="text-2xl font-medium text-[#FAF7F2] tabular-nums">
                    {formatPrice(active.price)}
                  </span>
                  <span className="text-xs text-[#B5AB9B]">
                    {active.caratWeight} · {active.metal}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onPopView(active)}
                    className="flex items-center gap-2 bg-[#D4AF6A] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#0B0A09] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span>Pop-Up View</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOpen360(active)}
                    className="flex items-center gap-2 border border-[#F5F0E6]/26 px-5 py-3 text-xs tracking-[0.1em] text-[#FAF7F2] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                  >
                    <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>360° Orbit</span>
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => onAddToBag(active)}
                    className="border-b border-[#D4AF6A]/60 px-1 py-1 text-xs tracking-[0.08em] text-[#EAE2D3] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                  >
                    + Add to Bag
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Deck Stepper Arrows */}
            <div className="mt-10 flex items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => go(-1)}
                aria-label="Previous jewellery piece"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/45 text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => go(1)}
                aria-label="Next jewellery piece"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/45 text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </motion.button>
              <span className="ml-2 text-xs tabular-nums text-[#B5AB9B]">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right: 3D Stacked Pop-Up Deck */}
          <div className="lg:col-span-7 perspective-stage relative flex items-center justify-center min-h-[360px] sm:min-h-[460px]">
            {/* Left stacked card behind */}
            <motion.button
              type="button"
              onClick={() => go(-1)}
              aria-label={`View previous: ${prevItem.name}`}
              animate={{ x: -78, y: 24, rotate: -9, scale: 0.82, opacity: 0.55 }}
              whileHover={{ scale: 0.86, opacity: 0.82, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              className="hidden sm:block absolute w-[74%] max-w-[490px] aspect-[4/3] overflow-hidden border border-[#F5F0E6]/15 bg-[#1B1713] shadow-2xl cursor-pointer"
            >
              <img
                src={prevItem.image}
                alt={prevItem.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </motion.button>

            {/* Right stacked card behind */}
            <motion.button
              type="button"
              onClick={() => go(1)}
              aria-label={`View next: ${nextItem.name}`}
              animate={{ x: 78, y: 24, rotate: 9, scale: 0.82, opacity: 0.55 }}
              whileHover={{ scale: 0.86, opacity: 0.82, rotate: 6 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              className="hidden sm:block absolute w-[74%] max-w-[490px] aspect-[4/3] overflow-hidden border border-[#F5F0E6]/15 bg-[#1B1713] shadow-2xl cursor-pointer"
            >
              <img
                src={nextItem.image}
                alt={nextItem.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </motion.button>

            {/* Active center popping card */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.button
                key={active.id}
                type="button"
                onClick={() => onPopView(active)}
                data-cursor="Pop View"
                initial={{
                  scale: 0.72,
                  x: direction * 110,
                  y: 40,
                  rotate: direction * 12,
                  rotateY: direction * 22,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  x: 0,
                  y: 0,
                  rotate: 0,
                  rotateY: 0,
                  opacity: 1,
                }}
                exit={{
                  scale: 0.78,
                  x: direction * -120,
                  y: -25,
                  rotate: direction * -10,
                  opacity: 0,
                }}
                whileHover={{ scale: 1.04, y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative z-10 w-full max-w-[540px] aspect-[4/3] overflow-hidden border border-[#D4AF6A]/45 bg-[#14110D] shadow-[0_40px_90px_-18px_rgba(0,0,0,0.9)] cursor-pointer text-left"
              >
                <img
                  src={active.image}
                  alt={active.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0A09]/88 via-[#0B0A09]/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] text-[#D4AF6A]">
                      {active.category}
                    </p>
                    <p className="font-display text-2xl text-[#FAF7F2]">{active.name}</p>
                  </div>
                  <span className="text-sm font-medium text-[#FAF7F2] tabular-nums">
                    {formatPrice(active.price)}
                  </span>
                </div>
              </motion.button>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
