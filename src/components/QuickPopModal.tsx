import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Compass, Maximize2, X } from 'lucide-react';
import { formatPrice, Product } from '../data/catalog';

interface QuickPopModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onExpandFull: (product: Product) => void;
  onOpen360: (product: Product) => void;
}

export function QuickPopModal({
  product,
  onClose,
  onAddToBag,
  onExpandFull,
  onOpen360,
}: QuickPopModalProps) {
  const [size, setSize] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0]);
      setAdded(false);
    }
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
    onAddToBag(product, size || product.sizes[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick pop-up view for ${product.name}`}
          className="fixed inset-0 z-[88] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Blurred dark backdrop with gemstone radial burst */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080706]/82 backdrop-blur-md"
          />

          {/* Pop-out golden pulse rings firing once on open */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.3, opacity: 0.85 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none fixed h-[360px] w-[360px] rounded-full border border-[#D4AF6A]"
          />

          {/* Elastic Spring Pop-Up Card */}
          <motion.div
            initial={{ scale: 0.45, rotate: -6, y: 60, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, y: 0, opacity: 1 }}
            exit={{ scale: 0.6, rotate: 5, y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 21, mass: 0.85 }}
            className="relative z-10 w-full max-w-[760px] rounded-t-[48px] bg-[#14110E] border border-[#D4AF6A]/40 shadow-[0_48px_120px_rgba(0,0,0,0.92)] overflow-hidden"
          >
            {/* Dynamic gemstone color glow top edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-56 blur-3xl opacity-55"
              style={{ background: product.accentGlow }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0A09]/75 border border-[#D4AF6A]/45 text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <div className="relative grid grid-cols-1 md:grid-cols-12">
              {/* Popping Jewellery Image */}
              <div className="md:col-span-6 relative p-5 pb-0 md:pb-5 flex items-center">
                <motion.div
                  initial={{ scale: 0.82, rotateY: -18 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.08 }}
                  className="relative w-full aspect-[4/3] overflow-hidden rounded-t-[36px] bg-[#0B0A09] shadow-2xl"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>

              {/* Details & Pop Actions */}
              <div className="md:col-span-6 flex flex-col justify-between p-6 md:p-7 md:pl-2">
                <div>
                  <motion.p
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.14, duration: 0.45 }}
                    className="text-[11px] tracking-[0.18em] text-[#D4AF6A]"
                  >
                    {product.category} · {product.reference}
                  </motion.p>
                  <motion.h3
                    initial={{ x: 24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.18, duration: 0.5 }}
                    className="mt-1.5 font-display text-3xl leading-[1.1] text-[#FAF7F2]"
                  >
                    {product.name}
                  </motion.h3>
                  <motion.p
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.22, duration: 0.45 }}
                    className="mt-2 text-lg font-medium text-[#E8C988] tabular-nums"
                  >
                    {formatPrice(product.price)}
                  </motion.p>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[#C8BFB0]">
                    {product.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-[#A89E8E]">
                    {product.gemstone} · {product.caratWeight}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`border px-3 py-1.5 text-[11px] transition-colors cursor-pointer ${
                          size === s
                            ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0B0A09] font-medium'
                            : 'border-[#F5F0E6]/18 text-[#EAE2D3] hover:border-[#D4AF6A]/60'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleAdd}
                    className="flex w-full items-center justify-center gap-2 bg-[#D4AF6A] py-3 text-xs font-medium tracking-[0.12em] text-[#0B0A09] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    {added ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <span>Add to Bag · {formatPrice(product.price)}</span>
                    )}
                  </motion.button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onExpandFull(product);
                      }}
                      className="flex items-center justify-center gap-1.5 border border-[#F5F0E6]/20 py-2.5 text-[11px] tracking-[0.08em] text-[#FAF7F2] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Full Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpen360(product);
                      }}
                      className="flex items-center justify-center gap-1.5 border border-[#F5F0E6]/20 py-2.5 text-[11px] tracking-[0.08em] text-[#FAF7F2] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>360° Orbit</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
