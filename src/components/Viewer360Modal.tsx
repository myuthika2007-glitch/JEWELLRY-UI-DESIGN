import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Pause, Play, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Product } from '../data/catalog';

interface Viewer360ModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
}

const PRESET_ANGLES: Array<0 | 90 | 180 | 270> = [0, 90, 180, 270];

export function Viewer360Modal({ product, onClose, onAddToBag }: Viewer360ModalProps) {
  const [angle, setAngle] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [showCallouts, setShowCallouts] = useState(true);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; startAngle: number; startPitch: number }>({
    active: false,
    startX: 0,
    startY: 0,
    startAngle: 0,
    startPitch: 0,
  });

  useEffect(() => {
    if (!product) return;
    setAngle(0);
    setPitch(0);
    setZoom(1);
    setAutoOrbit(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  // Gentle auto-orbit loop when active
  useEffect(() => {
    if (!product || !autoOrbit) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!dragRef.current.active) {
        setAngle((prev) => (prev + dt * 16) % 360);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [product, autoOrbit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startAngle: angle,
      startPitch: pitch,
    };
    setAutoOrbit(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const nextAngle = ((dragRef.current.startAngle + dx * 0.65) % 360 + 360) % 360;
    const nextPitch = Math.max(-14, Math.min(14, dragRef.current.startPitch - dy * 0.1));
    setAngle(nextAngle);
    setPitch(nextPitch);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  // Convert 0–360 continuous orbit into realistic bounded 3D tilt, pan, and specular lighting
  const rad = (angle * Math.PI) / 180;
  const visualRotateY = Math.sin(rad) * 20;
  const visualRotateX = pitch + Math.cos(rad) * 4;
  const sheenPercent = ((angle % 360) / 360) * 140 - 20;
  const brightness = 0.96 + Math.abs(Math.sin(rad)) * 0.1;
  const depthScale = zoom * (1 + Math.cos(rad) * 0.045);

  const normalizedBucket: 0 | 90 | 180 | 270 =
    angle < 45 || angle >= 315
      ? 0
      : angle < 135
        ? 90
        : angle < 225
          ? 180
          : 270;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`360-degree viewer for ${product.name}`}
          initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.9 }}
          animate={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
          exit={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.8 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#090807] text-[#F5F0E6] overflow-hidden"
        >
          {/* Ambient radial halo shifting slightly with rotation */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${50 + Math.sin(rad) * 18}% ${46 + Math.cos(rad) * 8}%, rgba(212, 175, 106, 0.15) 0%, rgba(12, 10, 8, 0.95) 58%)`,
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#F5F0E6]/10 px-6 py-4 md:px-10">
            <div>
              <p className="text-[11px] tracking-[0.2em] text-[#D4AF6A]">
                360° Studio Orbit · {product.reference}
              </p>
              <h2 className="font-display text-2xl text-[#FAF7F2]">{product.name}</h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-xs tabular-nums text-[#C8BFB0]">
                {Math.round(angle)}°
              </span>
              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-2 border border-[#D4AF6A]/45 px-4 py-2 text-xs tracking-[0.12em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Center Interactive Drag Stage */}
          <div
            data-cursor="Drag 360°"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="perspective-stage relative flex flex-1 items-center justify-center px-6 select-none cursor-grab active:cursor-grabbing"
          >
            {/* Subtle orbital compass ring behind product */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 320"
              className="pointer-events-none absolute w-[min(92vw,920px)] opacity-35"
            >
              <ellipse
                cx="400"
                cy="160"
                rx="370"
                ry="118"
                fill="none"
                stroke="#D4AF6A"
                strokeWidth="0.9"
                strokeDasharray="4 8"
              />
            </svg>

            <motion.div
              style={{
                rotateY: visualRotateY,
                rotateX: visualRotateX,
                scale: depthScale,
              }}
              className="preserve-3d relative w-full max-w-[700px] aspect-[4/3] will-change-transform"
            >
              <div className="relative h-full w-full overflow-hidden bg-[#15120F] shadow-[0_50px_110px_-20px_rgba(0,0,0,0.92)]">
                <img
                  src={product.image}
                  alt={`${product.name} interactive 360 view`}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  style={{
                    filter: `brightness(${brightness}) contrast(1.06)`,
                    transform: `translateX(${-Math.sin(rad) * 18}px) scale(1.08)`,
                  }}
                  className="h-full w-full object-cover transition-[filter] duration-150"
                />

                {/* Rotating studio specular reflection beam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(112deg, transparent ${sheenPercent - 18}%, rgba(252, 238, 200, 0.22) ${sheenPercent}%, transparent ${sheenPercent + 18}%)`,
                  }}
                />

                {/* Optional anatomy lines inside 360 viewer */}
                {showCallouts && (
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {product.anatomy.map((pt, idx) => (
                      <g key={pt.id}>
                        <motion.circle
                          cx={pt.anchorX}
                          cy={pt.anchorY}
                          r={1.1}
                          fill="#D4AF6A"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.25 + idx * 0.08 }}
                        />
                        <motion.circle
                          cx={pt.anchorX}
                          cy={pt.anchorY}
                          r={2.5}
                          fill="none"
                          stroke="#D4AF6A"
                          strokeWidth="0.35"
                          strokeOpacity="0.8"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.25 + idx * 0.08 }}
                        />
                      </g>
                    ))}
                  </svg>
                )}
              </div>

              {/* Dynamic angle caption below frame */}
              <div className="mt-5 flex flex-col items-center text-center">
                <p className="text-xs tracking-[0.12em] text-[#D4AF6A] tabular-nums">
                  {normalizedBucket}° View
                </p>
                <p className="mt-1 max-w-md text-[13px] text-[#C8BFB0]">
                  {product.angleNotes[normalizedBucket]}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="relative z-10 border-t border-[#F5F0E6]/10 bg-[#0B0A09]/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-10">
              {/* Preset Angle Buttons */}
              <div className="flex items-center gap-1.5">
                {PRESET_ANGLES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAutoOrbit(false);
                      setAngle(preset);
                      setPitch(0);
                    }}
                    className={`border px-3 py-1.5 text-xs tabular-nums transition-colors cursor-pointer ${
                      normalizedBucket === preset
                        ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0B0A09] font-medium'
                        : 'border-[#F5F0E6]/16 text-[#EAE2D3] hover:border-[#D4AF6A]/60'
                    }`}
                  >
                    {preset}°
                  </button>
                ))}
              </div>

              {/* Orbit, Zoom & Markers */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAutoOrbit((v) => !v)}
                  className="flex items-center gap-1.5 border border-[#F5F0E6]/18 px-3 py-1.5 text-xs text-[#EAE2D3] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                >
                  {autoOrbit ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{autoOrbit ? 'Pause' : 'Orbit'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowCallouts((v) => !v)}
                  className="flex items-center gap-1.5 border border-[#F5F0E6]/18 px-3 py-1.5 text-xs text-[#EAE2D3] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                >
                  {showCallouts ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  <span>Points</span>
                </button>

                <div className="flex items-center gap-1.5 border border-[#F5F0E6]/18 px-2 py-1">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                    className="p-1 text-[#EAE2D3] hover:text-[#D4AF6A] cursor-pointer"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs tabular-nums text-[#FAF7F2]">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                    className="p-1 text-[#EAE2D3] hover:text-[#D4AF6A] cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  aria-label="Reset view"
                  onClick={() => {
                    setAngle(0);
                    setPitch(0);
                    setZoom(1);
                  }}
                  className="p-2 border border-[#F5F0E6]/18 text-[#EAE2D3] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(product, product.sizes[0]);
                    onClose();
                  }}
                  className="bg-[#D4AF6A] px-5 py-2 text-xs font-medium tracking-[0.1em] text-[#0B0A09] hover:bg-[#FAF7F2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
