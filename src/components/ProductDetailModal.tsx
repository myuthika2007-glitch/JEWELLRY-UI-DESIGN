import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Compass, ShieldCheck, X } from 'lucide-react';
import { formatPrice, Product } from '../data/catalog';

interface ProductDetailModalProps {
  product: Product | null;
  originRect?: DOMRect | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onOpen360: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  originRect,
  onClose,
  onAddToBag,
  onOpen360,
}: ProductDetailModalProps) {
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveViewIdx(0);
      setSelectedSize(product.sizes[0]);
      setJustAdded(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  const handleAdd = () => {
    if (!product) return;
    onAddToBag(product, selectedSize || product.sizes[0]);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  // Compute subtle origin translation so the product expands from its clicked position
  const originOffset = (() => {
    if (!originRect || typeof window === 'undefined') {
      return { x: 0, y: 36, scale: 0.88 };
    }
    const targetCx = window.innerWidth * 0.34;
    const targetCy = window.innerHeight * 0.5;
    const dx = originRect.left + originRect.width / 2 - targetCx;
    const dy = originRect.top + originRect.height / 2 - targetCy;
    return {
      x: Math.max(-240, Math.min(240, dx * 0.48)),
      y: Math.max(-180, Math.min(180, dy * 0.48)),
      scale: 0.72,
    };
  })();

  return (
    <AnimatePresence>
      {product && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto"
        >
          {/* Smoothly transitioning obsidian backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080706]/92 backdrop-blur-md"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(6% 4% 6% 4%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(6% 4% 6% 4%)' }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 m-4 my-auto w-full max-w-[1260px] bg-[#12100E] border border-[#D4AF6A]/20 text-[#F5F0E6] shadow-[0_50px_120px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#F5F0E6]/10 px-6 py-4 md:px-8">
              <div className="flex items-center gap-3 text-xs text-[#B5AB9B]">
                <span className="text-[#D4AF6A] tracking-[0.14em]">{product.reference}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.edition}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center border border-[#F5F0E6]/18 text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] hover:border-[#D4AF6A] transition-colors cursor-pointer"
                aria-label="Close product details"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Expanding Gallery + Animated Thumbnails */}
              <div className="lg:col-span-7 flex flex-col gap-5 p-6 md:p-8 lg:border-r border-[#F5F0E6]/10">
                <motion.div
                  initial={{ x: originOffset.x, y: originOffset.y, scale: originOffset.scale, opacity: 0.6 }}
                  animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  className="perspective-stage relative aspect-[4/3] w-full overflow-hidden bg-[#0B0A09]"
                >
                  <AnimatePresence mode="wait">
                    {(() => {
                      const view = product.galleryViews[activeViewIdx] || product.galleryViews[0];
                      return (
                        <motion.img
                          key={view.id}
                          src={product.image}
                          alt={`${product.name} — ${view.label}`}
                          referrerPolicy="no-referrer"
                          initial={{ scale: view.scale * 0.94, opacity: 0.35, rotateY: view.rotateY }}
                          animate={{ scale: view.scale, opacity: 1, rotateY: 0 }}
                          exit={{ opacity: 0.2, scale: view.scale * 1.04 }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            objectPosition: view.objectPosition,
                            filter: view.filter,
                          }}
                          className="h-full w-full object-cover"
                        />
                      );
                    })()}
                  </AnimatePresence>

                  {/* Launch 360° Viewer button */}
                  <button
                    type="button"
                    onClick={() => onOpen360(product)}
                    data-cursor="360°"
                    className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#0B0A09]/85 backdrop-blur-md border border-[#D4AF6A]/55 px-4 py-2.5 text-xs tracking-[0.1em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
                  >
                    <Compass className="h-4 w-4" strokeWidth={1.5} />
                    <span>Launch 360° Viewer</span>
                  </button>
                </motion.div>

                {/* Animated Gallery Thumbnails */}
                <div className="grid grid-cols-4 gap-3">
                  {product.galleryViews.map((view, idx) => {
                    const active = idx === activeViewIdx;
                    return (
                      <motion.button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveViewIdx(idx)}
                        initial={{ y: 24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          delay: 0.22 + idx * 0.07,
                          duration: 0.5,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`group flex flex-col gap-1.5 text-left cursor-pointer focus-visible:outline-none`}
                      >
                        <div
                          className={`relative aspect-[4/3] w-full overflow-hidden border transition-colors ${
                            active ? 'border-[#D4AF6A]' : 'border-[#F5F0E6]/12 group-hover:border-[#D4AF6A]/50'
                          }`}
                        >
                          <img
                            src={product.image}
                            alt={view.label}
                            referrerPolicy="no-referrer"
                            style={{
                              objectPosition: view.objectPosition,
                              transform: `scale(${Math.min(1.5, view.scale)})`,
                            }}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-125"
                          />
                        </div>
                        <span
                          className={`text-[11px] truncate ${
                            active ? 'text-[#D4AF6A]' : 'text-[#A89E8E]'
                          }`}
                        >
                          {view.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Contiguous Purchase Module sliding from side */}
              <motion.div
                initial={{ x: 48, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8"
              >
                <div>
                  <h2 className="font-display text-3xl md:text-4xl font-normal leading-[1.1] text-[#FAF7F2]">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-lg font-medium text-[#D4AF6A] tabular-nums">
                    {formatPrice(product.price)}
                  </p>

                  <p className="mt-5 text-[14px] leading-[1.7] text-[#C8BFB0]">
                    {product.description}
                  </p>
                  <p className="mt-3 text-[13px] leading-[1.68] text-[#9E9484]">
                    {product.story}
                  </p>

                  {/* Specifications Table */}
                  <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#F5F0E6]/10 py-5 text-xs">
                    <div>
                      <dt className="text-[#9E9484]">Metal</dt>
                      <dd className="mt-1 text-[#FAF7F2]">{product.metal}</dd>
                    </div>
                    <div>
                      <dt className="text-[#9E9484]">Gemstone</dt>
                      <dd className="mt-1 text-[#FAF7F2]">{product.gemstone}</dd>
                    </div>
                    <div>
                      <dt className="text-[#9E9484]">Specification</dt>
                      <dd className="mt-1 text-[#FAF7F2] tabular-nums">{product.caratWeight}</dd>
                    </div>
                    <div>
                      <dt className="text-[#9E9484]">Atelier Time</dt>
                      <dd className="mt-1 text-[#FAF7F2] tabular-nums">{product.craftHours}</dd>
                    </div>
                  </dl>

                  {/* Size Selector */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#B5AB9B]">Select Size / Length</span>
                      <span className="text-[#D4AF6A]">Complimentary resizing</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {product.sizes.map((size) => {
                        const active = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`border px-4 py-2 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0B0A09] font-medium'
                                : 'border-[#F5F0E6]/18 text-[#EAE2D3] hover:border-[#D4AF6A]/60'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="mt-8 flex flex-col gap-3">
                  <motion.button
                    type="button"
                    onClick={handleAdd}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full items-center justify-center gap-2 bg-[#D4AF6A] py-3.5 text-[13px] font-medium tracking-[0.12em] text-[#0B0A09] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={2} />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <span>Add to Bag · {formatPrice(product.price)}</span>
                    )}
                  </motion.button>

                  <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-[#A89E8E]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" strokeWidth={1.5} />
                    <span>Insured armoured courier · GIA dossier included</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
