import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Compass, Sparkles } from 'lucide-react';
import { formatPrice, Product } from '../data/catalog';

interface ProductCard3DProps {
  product: Product;
  index: number;
  revealDirection?: 'diagonal' | 'left' | 'bottom' | 'horizontal';
  tone?: 'dark' | 'light';
  onSelect: (product: Product, originRect?: DOMRect) => void;
  onQuickAdd: (product: Product) => void;
  onOpen360: (product: Product) => void;
  onPopView?: (product: Product) => void;
}

export function ProductCard3D({
  product,
  index,
  tone = 'dark',
  onSelect,
  onQuickAdd,
  onOpen360,
  onPopView,
}: ProductCard3DProps) {
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 260,
    damping: 22,
  });
  const shineX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
  const shineY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);
  const shineGradient = useTransform(
    [shineX, shineY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(247, 229, 185, 0.25) 0%, transparent 60%)`
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isLight = tone === 'light';

  return (
    <motion.article
      initial={{ opacity: 0, y: 32, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 22,
        delay: Math.min((index % 3) * 0.08, 0.24),
      }}
      className="perspective-stage group flex flex-col"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        whileHover={{ y: -10, scale: 1.022 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="preserve-3d flex flex-col h-full relative"
      >
        {/* Subtle gemstone color halo popping behind card on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-65"
          style={{ background: product.accentGlow }}
        />

        {/* Always-visible Image Frame with rounded Place Vendôme top edge */}
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-t-[20px] ${
            isLight ? 'bg-[#E3DACB]' : 'bg-[#171411]'
          } shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)]`}
        >
          <button
            type="button"
            onClick={(e) => onSelect(product, e.currentTarget.getBoundingClientRect())}
            data-cursor="Inspect"
            className="block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
          >
            {!imgError ? (
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#211C17] to-[#0D0B09] text-[#D4AF6A]">
                <span className="font-display text-xl">{product.name}</span>
              </div>
            )}

            {/* Dynamic pointer specular gleam */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: shineGradient }}
            />

            {/* Bottom contrast gradient for quick action bar */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0A09]/88 via-[#0B0A09]/32 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>

          {/* Top-right Pop View trigger */}
          {onPopView && (
            <motion.button
              type="button"
              onClick={() => onPopView(product)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-[#0B0A09]/78 backdrop-blur-md border border-[#D4AF6A]/45 px-3 py-1.5 text-[11px] tracking-[0.06em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Sparkles className="h-3 w-3" strokeWidth={1.7} />
              <span>Pop View</span>
            </motion.button>
          )}

          {/* Hover action row emerging smoothly */}
          <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 translate-y-3 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto">
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="bg-[#FAF7F2] px-3.5 py-2 text-[11px] font-medium tracking-[0.1em] text-[#0B0A09] hover:bg-[#D4AF6A] transition-colors cursor-pointer whitespace-nowrap"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => onOpen360(product)}
              data-cursor="360°"
              className="flex items-center gap-1.5 bg-[#0B0A09]/82 backdrop-blur-sm border border-[#D4AF6A]/45 px-3 py-2 text-[11px] tracking-[0.1em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>360°</span>
            </button>
          </div>
        </div>

        {/* Clean Metadata below image */}
        <div
          className={`flex flex-1 flex-col justify-between pt-5 pb-3 border-b transition-colors duration-300 ${
            isLight
              ? 'border-[#171411]/12 group-hover:border-[#B58C43]/55'
              : 'border-[#F5F0E6]/10 group-hover:border-[#D4AF6A]/50'
          }`}
        >
          <div>
            <div
              className={`flex items-center gap-2 text-[12px] tracking-[0.06em] ${
                isLight ? 'text-[#6A6053]' : 'text-[#A89E8E]'
              }`}
            >
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.edition}</span>
            </div>

            <div className="mt-2 flex items-start justify-between gap-4">
              <button
                type="button"
                onClick={(e) => onSelect(product, e.currentTarget.getBoundingClientRect())}
                className={`text-left font-display text-[25px] leading-[1.14] transition-colors cursor-pointer ${
                  isLight
                    ? 'text-[#171411] hover:text-[#9A742D]'
                    : 'text-[#FAF7F2] hover:text-[#D4AF6A]'
                }`}
              >
                {product.name}
              </button>
              <ArrowUpRight
                className={`mt-1.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                  isLight ? 'text-[#9A742D]' : 'text-[#D4AF6A]'
                }`}
                strokeWidth={1.5}
              />
            </div>

            <p
              className={`mt-2 text-[13px] leading-[1.55] line-clamp-2 ${
                isLight ? 'text-[#5A5146]' : 'text-[#B5AB9B]'
              }`}
            >
              {product.subtitle}
            </p>
          </div>

          <div className="mt-4 flex items-baseline justify-between gap-4 pt-2">
            <span className={`text-[12px] ${isLight ? 'text-[#6A6053]' : 'text-[#A89E8E]'}`}>
              {product.metal}
            </span>
            <span
              className={`text-[15px] font-medium tabular-nums ${
                isLight ? 'text-[#171411]' : 'text-[#FAF7F2]'
              }`}
            >
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
