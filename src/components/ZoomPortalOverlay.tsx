import { AnimatePresence, motion } from 'framer-motion';
import { Product } from '../data/catalog';

export interface ZoomPortalState {
  product: Product | null;
  originRect?: DOMRect | null;
  imageSrc?: string;
}

interface ZoomPortalOverlayProps {
  portal: ZoomPortalState;
}

export function ZoomPortalOverlay({ portal }: ZoomPortalOverlayProps) {
  const { product, originRect, imageSrc } = portal;

  const initialBox = originRect
    ? {
        left: originRect.left,
        top: originRect.top,
        width: originRect.width,
        height: originRect.height,
        borderRadius: '20px',
      }
    : {
        left: typeof window !== 'undefined' ? window.innerWidth * 0.25 : 200,
        top: typeof window !== 'undefined' ? window.innerHeight * 0.25 : 150,
        width: typeof window !== 'undefined' ? window.innerWidth * 0.5 : 400,
        height: typeof window !== 'undefined' ? window.innerHeight * 0.5 : 300,
        borderRadius: '32px',
      };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key={`portal-${product.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[115] overflow-hidden bg-[#0B0A09]/92"
        >
          {/* Expanding gemstone aperture aura */}
          <motion.div
            initial={{ scale: 0.35, opacity: 0.8 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: product.accentGlow }}
          />

          {/* Zooming image morphing straight from clicked rectangle to full screen */}
          <motion.div
            initial={{
              left: initialBox.left,
              top: initialBox.top,
              width: initialBox.width,
              height: initialBox.height,
              borderRadius: initialBox.borderRadius,
              scale: 1,
            }}
            animate={{
              left: 0,
              top: 0,
              width: '100vw',
              height: '100vh',
              borderRadius: '0px',
              scale: 1.06,
            }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            className="fixed overflow-hidden shadow-2xl"
          >
            <img
              src={imageSrc || product.modelImage}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/80 via-[#0B0A09]/25 to-[#0B0A09]/40" />
          </motion.div>

          {/* Expanding golden lens reticle ring */}
          <motion.div
            initial={{ scale: 0.25, opacity: 0.9 }}
            animate={{ scale: 1.65, opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF6A]"
          />

          {/* Center editorial reveal */}
          <div className="fixed inset-0 flex flex-col items-center justify-center text-center px-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.38 }}
              className="text-xs tracking-[0.26em] text-[#D4AF6A]"
            >
              {product.reference} · {product.category}
            </motion.p>
            <div className="mt-2 overflow-hidden">
              <motion.p
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ delay: 0.18, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-6xl text-[#FAF7F2]"
              >
                {product.name}
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
