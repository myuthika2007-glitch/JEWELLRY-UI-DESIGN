import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Compass, Plus } from 'lucide-react';
import { formatPrice, Product } from '../data/catalog';

interface InteractiveAnatomyProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onOpen360: (product: Product) => void;
}

export function InteractiveAnatomy({
  products,
  onSelectProduct,
  onOpen360,
}: InteractiveAnatomyProps) {
  const [selectedIndex, setSelectedIndex] = useState(1); // Aurelia Solitaire default showcases dramatic geometry
  const [activePointId, setActivePointId] = useState<string | null>(null);
  const product = products[selectedIndex];

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 22,
  });
  const floatZ = useSpring(useTransform(py, [-0.5, 0.5], [12, 28]), {
    stiffness: 180,
    damping: 24,
  });

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    px.set(0);
    py.set(0);
  };

  const leftPoints = product.anatomy.filter((p) => p.side === 'left');
  const rightPoints = product.anatomy.filter((p) => p.side === 'right');

  return (
    <section
      id="anatomy"
      className="relative w-full bg-[#0B0A09] text-[#F5F0E6] py-24 md:py-32 border-t border-[#D4AF6A]/15 overflow-hidden"
    >
      {/* Subtle radial spotlight behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(212,175,106,0.12)_0%,transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Heading + Piece Selector */}
        <div className="flex flex-col gap-8">
          <div className="max-w-xl">
            <motion.p
              initial={{ y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.2em] text-[#D4AF6A]"
            >
              Interactive 3D Anatomy
            </motion.p>
            <div className="mt-3 overflow-hidden">
              <motion.h2
                initial={{ y: '108%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.4rem,4.2vw,3.85rem)] font-normal leading-[1.06] text-[#FAF7F2] [text-wrap:balance]"
              >
                Dissecting Precision in 3D
              </motion.h2>
            </div>
          </div>

          {/* Interactive piece switcher */}
          <div className="flex items-center gap-x-6 overflow-x-auto border-b border-[#F5F0E6]/12 pb-2">
            {products.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedIndex(idx);
                    setActivePointId(null);
                  }}
                  className={`relative pb-2 text-[13px] tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'text-[#D4AF6A]' : 'text-[#A89E8E] hover:text-[#FAF7F2]'
                  }`}
                >
                  {item.name.split(' ')[0]}
                  {active && (
                    <motion.span
                      layoutId="anatomyUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-x-0 -bottom-[9px] h-px bg-[#D4AF6A]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Interactive Stage with animated SVG connecting lines */}
        <div
          className="relative mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
        >
          {/* Left Callouts (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-between gap-16">
            <AnimatePresence mode="wait">
              {leftPoints.map((pt, i) => {
                const isActive = activePointId === pt.id;
                return (
                  <motion.button
                    key={`${product.id}-${pt.id}`}
                    type="button"
                    onMouseEnter={() => setActivePointId(pt.id)}
                    onMouseLeave={() => setActivePointId(null)}
                    onFocus={() => setActivePointId(pt.id)}
                    onBlur={() => setActivePointId(null)}
                    initial={{ x: -32, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.15 + i * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group text-right border-b pb-4 transition-colors cursor-pointer ${
                      isActive ? 'border-[#D4AF6A]' : 'border-[#F5F0E6]/12 hover:border-[#D4AF6A]/60'
                    }`}
                  >
                    <p className="text-[11px] tracking-[0.16em] text-[#D4AF6A]">
                      Component 0{i + 1}
                    </p>
                    <p className="mt-1.5 font-display text-[22px] leading-snug text-[#FAF7F2]">
                      {pt.label}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#B5AB9B]">
                      {pt.detail}
                    </p>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Central 3D Pop Stage */}
          <div className="perspective-stage lg:col-span-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.84, rotateY: -18, y: 24 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 16, y: -16 }}
                transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
                style={{ rotateX: rotX, rotateY: rotY }}
                className="preserve-3d relative mx-auto aspect-[4/3] w-full max-w-[660px]"
              >
                <div className="relative h-full w-full overflow-hidden bg-[#161310] shadow-[0_42px_95px_-28px_rgba(0,0,0,0.92)]">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(11,10,9,0.55)_100%)]" />

                  {/* Animated SVG Connecting Leader Lines overlay */}
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {product.anatomy.map((pt, idx) => {
                      const edgeX = pt.side === 'left' ? 0 : 100;
                      const midX =
                        pt.side === 'left'
                          ? Math.max(8, pt.anchorX - 14)
                          : Math.min(92, pt.anchorX + 14);
                      const isActive = activePointId === pt.id;
                      return (
                        <motion.path
                          key={pt.id}
                          d={`M ${pt.anchorX} ${pt.anchorY} L ${midX} ${pt.calloutY} L ${edgeX} ${pt.calloutY}`}
                          fill="none"
                          stroke="#D4AF6A"
                          strokeWidth={isActive ? 0.55 : 0.32}
                          strokeOpacity={isActive ? 1 : 0.62}
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{
                            pathLength: {
                              duration: 0.85,
                              delay: 0.25 + idx * 0.1,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.25, delay: 0.2 + idx * 0.1 },
                          }}
                        />
                      );
                    })}
                  </svg>

                  {/* Interactive precision anchor markers on the jewellery */}
                  {product.anatomy.map((pt, idx) => {
                    const isActive = activePointId === pt.id;
                    return (
                      <motion.button
                        key={pt.id}
                        type="button"
                        aria-label={`Inspect ${pt.label}`}
                        onMouseEnter={() => setActivePointId(pt.id)}
                        onMouseLeave={() => setActivePointId(null)}
                        onClick={() =>
                          setActivePointId((curr) => (curr === pt.id ? null : pt.id))
                        }
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 20,
                          delay: 0.3 + idx * 0.08,
                        }}
                        style={{ left: `${pt.anchorX}%`, top: `${pt.anchorY}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'bg-[#D4AF6A] border-[#FAF7F2] text-[#0B0A09] scale-125'
                            : 'bg-[#0B0A09]/70 border-[#D4AF6A] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09]'
                        }`}
                      >
                        <Plus
                          className={`h-3 w-3 transition-transform duration-300 ${
                            isActive ? 'rotate-45' : ''
                          }`}
                          strokeWidth={1.8}
                        />
                      </motion.button>
                    );
                  })}
                </div>

                {/* Elevated floating metadata plaque responding in Z space */}
                <motion.div
                  style={{ translateZ: floatZ }}
                  className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF6A]/25 pt-4"
                >
                  <div>
                    <p className="font-display text-2xl text-[#FAF7F2]">{product.name}</p>
                    <p className="text-xs text-[#B5AB9B]">
                      {product.caratWeight} · {product.craftHours}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-[#FAF7F2] tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpen360(product)}
                      data-cursor="360°"
                      className="flex items-center gap-1.5 border border-[#D4AF6A]/55 px-4 py-2 text-xs tracking-[0.1em] text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Open 360°</span>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Callouts (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-between gap-16">
            <AnimatePresence mode="wait">
              {rightPoints.map((pt, i) => {
                const isActive = activePointId === pt.id;
                return (
                  <motion.button
                    key={`${product.id}-${pt.id}`}
                    type="button"
                    onMouseEnter={() => setActivePointId(pt.id)}
                    onMouseLeave={() => setActivePointId(null)}
                    onFocus={() => setActivePointId(pt.id)}
                    onBlur={() => setActivePointId(null)}
                    initial={{ x: 32, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 20, opacity: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.18 + i * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group text-left border-b pb-4 transition-colors cursor-pointer ${
                      isActive ? 'border-[#D4AF6A]' : 'border-[#F5F0E6]/12 hover:border-[#D4AF6A]/60'
                    }`}
                  >
                    <p className="text-[11px] tracking-[0.16em] text-[#D4AF6A]">
                      Component 0{leftPoints.length + i + 1}
                    </p>
                    <p className="mt-1.5 font-display text-[22px] leading-snug text-[#FAF7F2]">
                      {pt.label}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#B5AB9B]">
                      {pt.detail}
                    </p>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Mobile / Tablet Component Details */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
            {product.anatomy.map((pt, i) => (
              <div
                key={pt.id}
                className={`border-b pb-4 transition-colors ${
                  activePointId === pt.id ? 'border-[#D4AF6A]' : 'border-[#F5F0E6]/12'
                }`}
              >
                <p className="text-[11px] tracking-[0.16em] text-[#D4AF6A]">
                  Component 0{i + 1}
                </p>
                <p className="mt-1 font-display text-xl text-[#FAF7F2]">{pt.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#B5AB9B]">{pt.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Direct CTA to view full specs */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="border-b border-[#D4AF6A]/60 pb-1 text-xs tracking-[0.16em] text-[#EAE2D3] hover:text-[#D4AF6A] hover:border-[#D4AF6A] transition-colors cursor-pointer"
          >
            Inspect Full Specification & Acquire {product.name}
          </button>
        </div>
      </div>
    </section>
  );
}
