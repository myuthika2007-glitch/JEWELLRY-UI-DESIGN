import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function LuxuryCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || '');
      } else {
        const interactive = target?.closest('a, button, [role="button"]');
        setLabel(interactive ? '·' : '');
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const hasTextLabel = label.length > 1;
  const isHoverDot = label === '·';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden -translate-x-1/2 -translate-y-1/2 lg:flex items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          width: hasTextLabel ? 84 : isHoverDot ? 36 : 18,
          height: hasTextLabel ? 84 : isHoverDot ? 36 : 18,
          scale: pressed ? 0.88 : 1,
          backgroundColor: hasTextLabel
            ? 'rgba(212, 175, 106, 0.94)'
            : isHoverDot
              ? 'rgba(212, 175, 106, 0.14)'
              : 'rgba(245, 240, 230, 0)',
          borderColor: hasTextLabel
            ? 'rgba(212, 175, 106, 1)'
            : 'rgba(212, 175, 106, 0.65)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {hasTextLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#0B0A09] whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
