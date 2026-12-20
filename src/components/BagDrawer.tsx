import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { formatPrice, Product } from '../data/catalog';

export interface BagItem {
  product: Product;
  size: string;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onClearBag,
}: BagDrawerProps) {
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    const num = 1042 + Math.floor(Math.random() * 400);
    setOrderRef(`ORV-${num}`);
    onClearBag();
  };

  const handleClose = () => {
    setOrderRef(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Shopping bag" className="fixed inset-0 z-[92] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#080706]/78 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col bg-[#12100E] text-[#F5F0E6] border-l border-[#D4AF6A]/22 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F5F0E6]/10 px-6 py-5">
              <div>
                <h2 className="font-display text-2xl text-[#FAF7F2]">Your Selection</h2>
                <p className="text-xs text-[#A89E8E] tabular-nums">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} pieces reserved
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center border border-[#F5F0E6]/16 text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col items-center justify-center text-center py-12"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF6A] text-[#D4AF6A]">
                    <Check className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <p className="mt-6 text-xs tracking-[0.18em] text-[#D4AF6A]">
                    Reservation Confirmed
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-[#FAF7F2]">
                    Order #{orderRef}
                  </h3>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#B5AB9B]">
                    Our Place Vendôme concierge is preparing your GIA dossier and insured presentation box for dispatch.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-8 border border-[#D4AF6A]/55 px-6 py-2.5 text-xs tracking-[0.12em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
                  >
                    Return to Maison
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-16">
                  <p className="font-display text-2xl text-[#EAE2D3]">Your bag is empty</p>
                  <p className="mt-2 text-xs text-[#9E9484]">
                    Explore our numbered creations to begin your selection.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#F5F0E6]/10">
                  {items.map((item) => (
                    <motion.li
                      layout
                      key={`${item.product.id}-${item.size}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-4 py-5 first:pt-0"
                    >
                      <div className="h-20 w-24 shrink-0 overflow-hidden bg-[#1B1713]">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="font-display text-lg leading-snug text-[#FAF7F2]">
                            {item.product.name}
                          </p>
                          <p className="text-[11px] text-[#A89E8E]">
                            {item.size} · {item.product.reference}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-[#F5F0E6]/16">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                              className="p-1.5 text-[#EAE2D3] hover:text-[#D4AF6A] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                              className="p-1.5 text-[#EAE2D3] hover:text-[#D4AF6A] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-medium text-[#FAF7F2] tabular-nums">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && !orderRef && (
              <div className="border-t border-[#F5F0E6]/10 px-6 py-6 bg-[#0E0C0A]">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-[#B5AB9B]">Subtotal</span>
                  <span className="text-lg font-medium text-[#FAF7F2] tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[#9E9484]">
                  <span>Insured Armoured Courier</span>
                  <span className="text-[#D4AF6A]">Complimentary</span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-5 w-full bg-[#D4AF6A] py-3.5 text-[13px] font-medium tracking-[0.12em] text-[#0B0A09] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Reserve Selection
                </button>

                <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-[#9E9484]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" strokeWidth={1.5} />
                  <span>Full lifetime atelier care & resizing included</span>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
