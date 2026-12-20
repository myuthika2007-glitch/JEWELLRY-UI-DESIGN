import { AnimatePresence, motion } from 'framer-motion';
import { TransitionMaskType } from '../data/catalog';

interface PageTransitionProps {
  active: boolean;
  type: TransitionMaskType;
  label: string;
}

export function PageTransition({ active, type, label }: PageTransitionProps) {
  const variants = {
    circular: {
      initial: { clipPath: 'circle(0% at 50% 50%)', opacity: 1 },
      animate: { clipPath: 'circle(140% at 50% 50%)', opacity: 1 },
      exit: { clipPath: 'circle(0% at 50% 50%)', opacity: 1 },
    },
    diagonal: {
      initial: { clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)', opacity: 1 },
      animate: { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', opacity: 1 },
      exit: { clipPath: 'polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)', opacity: 1 },
    },
    horizontal: {
      initial: { clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 },
      animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
      exit: { clipPath: 'inset(0% 0% 0% 100%)', opacity: 1 },
    },
  };

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={type + label}
          initial={variants[type].initial}
          animate={variants[type].animate}
          exit={variants[type].exit}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#14110D] text-[#F5F0E6] overflow-hidden"
        >
          {/* Secondary gold hairline wipe plane */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[#D4AF6A]/25 origin-left"
          />

          <div className="relative overflow-hidden px-4 py-2">
            <motion.p
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-110%', opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.08em] text-[#F5F0E6]"
            >
              {label}
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="mt-2 text-xs tracking-[0.22em] text-[#D4AF6A]"
          >
            Orvéa · Place Vendôme
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
