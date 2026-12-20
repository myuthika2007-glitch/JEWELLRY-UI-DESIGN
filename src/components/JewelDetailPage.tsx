import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { formatPrice, Product } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface JewelDetailPageProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onOpen360: (product: Product) => void;
  onNavigateProduct: (product: Product, originRect?: DOMRect | null, imageSrc?: string) => void;
}

export function JewelDetailPage({
  product,
  allProducts,
  onBack,
  onAddToBag,
  onOpen360,
  onNavigateProduct,
}: JewelDetailPageProps) {
  const [stageMode, setStageMode] = useState<'model' | 'studio'>('model');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);
  const [loupeActive, setLoupeActive] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50, px: 0, py: 0 });
  const [activeAnatomy, setActiveAnatomy] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const scrollPortraitRef = useRef<HTMLDivElement>(null);
  const scrollImgRef = useRef<HTMLImageElement>(null);

  const currentIdx = allProducts.findIndex((p) => p.id === product.id);
  const nextProduct = allProducts[(currentIdx + 1) % allProducts.length];
  const prevProduct = allProducts[(currentIdx - 1 + allProducts.length) % allProducts.length];
  const related = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  useEffect(() => {
    setSelectedSize(product.sizes[0]);
    setStageMode('model');
    setActiveAnatomy(null);
    setJustAdded(false);
    setLoupeActive(false);
  }, [product.id, product.sizes]);

  // GSAP scroll-zooming portrait storytelling lower on the page
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (scrollImgRef.current && scrollPortraitRef.current) {
          gsap.fromTo(
            scrollImgRef.current,
            { scale: 1.0, yPercent: -4 },
            {
              scale: 1.18,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: scrollPortraitRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }
      }, scrollPortraitRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [product.id]);

  const activeImage = stageMode === 'model' ? product.modelImage : product.image;

  const handleLoupeMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const x = Math.max(0, Math.min(100, (px / rect.width) * 100));
    const y = Math.max(0, Math.min(100, (py / rect.height) * 100));
    setLoupePos({ x, y, px, py });
  };

  const handleAdd = () => {
    onAddToBag(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <motion.main
      key={product.id}
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#0B0A09] pt-[72px] text-[#F5F0E6] overflow-hidden"
    >
      {/* Ambient Gemstone Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/4 top-1/4 h-[520px] w-[520px] rounded-full blur-[140px] opacity-40"
        style={{ background: product.accentGlow }}
      />

      {/* Sub-navigation bar */}
      <div className="relative z-20 border-b border-[#F5F0E6]/10 bg-[#0B0A09]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-4 md:px-10">
          <button
            type="button"
            onClick={onBack}
            className="group flex items-center gap-2 text-xs tracking-[0.12em] text-[#EAE2D3] hover:text-[#D4AF6A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
            <span>Back to Gallery</span>
          </button>

          <span className="hidden sm:inline text-xs tabular-nums text-[#A89E8E]">
            {String(currentIdx + 1).padStart(2, '0')} / {String(allProducts.length).padStart(2, '0')} · {product.reference}
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateProduct(prevProduct, null, prevProduct.modelImage)}
              aria-label={`Previous: ${prevProduct.name}`}
              className="flex h-8 w-8 items-center justify-center border border-[#F5F0E6]/18 text-[#EAE2D3] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateProduct(nextProduct, null, nextProduct.modelImage)}
              className="flex items-center gap-1.5 border border-[#D4AF6A]/45 px-3 py-1.5 text-xs tracking-[0.08em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Next Piece</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Split Stage with Optical 2.5x Loupe Zoom & Studio/Model Morph */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-10 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Optical Zoom Stage */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Switch between Model Portrait & Studio Macro */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1 border border-[#F5F0E6]/16 bg-[#141210] p-1">
                <button
                  type="button"
                  onClick={() => setStageMode('model')}
                  className={`relative px-4 py-2 text-xs tracking-[0.08em] cursor-pointer whitespace-nowrap ${
                    stageMode === 'model' ? 'text-[#0B0A09] font-medium' : 'text-[#C2B9A8] hover:text-[#FAF7F2]'
                  }`}
                >
                  {stageMode === 'model' && (
                    <motion.span
                      layoutId="stageModePill"
                      className="absolute inset-0 bg-[#D4AF6A]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">Worn Portrait</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageMode('studio')}
                  className={`relative px-4 py-2 text-xs tracking-[0.08em] cursor-pointer whitespace-nowrap ${
                    stageMode === 'studio' ? 'text-[#0B0A09] font-medium' : 'text-[#C2B9A8] hover:text-[#FAF7F2]'
                  }`}
                >
                  {stageMode === 'studio' && (
                    <motion.span
                      layoutId="stageModePill"
                      className="absolute inset-0 bg-[#D4AF6A]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">Studio Macro</span>
                </button>
              </div>

              <span className="hidden sm:flex items-center gap-1.5 text-xs text-[#A89E8E]">
                <Search className="h-3.5 w-3.5 text-[#D4AF6A]" strokeWidth={1.5} />
                Hover image for 2.5× optical loupe zoom
              </span>
            </div>

            {/* Interactive Loupe Frame */}
            <div
              ref={stageRef}
              onMouseEnter={() => setLoupeActive(true)}
              onMouseLeave={() => setLoupeActive(false)}
              onMouseMove={handleLoupeMove}
              className={`relative w-full overflow-hidden rounded-t-[40px] border border-[#D4AF6A]/28 bg-[#15120F] shadow-[0_40px_90px_-24px_rgba(0,0,0,0.88)] cursor-zoom-in ${
                stageMode === 'model' ? 'aspect-[3/4] max-h-[760px]' : 'aspect-[4/3]'
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt={stageMode === 'model' ? `${product.name} worn portrait` : product.name}
                  referrerPolicy="no-referrer"
                  initial={{ scale: 1.18, opacity: 0.25, clipPath: 'circle(15% at 50% 50%)' }}
                  animate={{ scale: 1, opacity: 1, clipPath: 'circle(140% at 50% 50%)' }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                  className={`h-full w-full object-cover ${stageMode === 'model' ? 'object-top' : 'object-center'}`}
                />
              </AnimatePresence>

              {/* Circular 2.5x Optical Loupe Lens */}
              {loupeActive && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#D4AF6A] shadow-[0_18px_45px_rgba(0,0,0,0.85)] ring-4 ring-[#0B0A09]/40"
                  style={{
                    left: loupePos.px,
                    top: loupePos.py,
                    backgroundImage: `url("${activeImage}")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '250%',
                    backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
                  }}
                />
              )}

              {/* Studio anatomy dots when in macro mode */}
              {stageMode === 'studio' &&
                product.anatomy.map((pt, idx) => (
                  <button
                    key={pt.id}
                    type="button"
                    aria-label={pt.label}
                    onMouseEnter={() => setActiveAnatomy(pt.id)}
                    onMouseLeave={() => setActiveAnatomy(null)}
                    style={{ left: `${pt.anchorX}%`, top: `${pt.anchorY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-medium transition-transform cursor-pointer ${
                      activeAnatomy === pt.id
                        ? 'scale-125 bg-[#D4AF6A] border-[#FAF7F2] text-[#0B0A09]'
                        : 'bg-[#0B0A09]/75 border-[#D4AF6A] text-[#FAF7F2]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
            </div>

            {/* Dual Preview Thumbnails */}
            <div className="grid grid-cols-2 gap-4 sm:max-w-md">
              <button
                type="button"
                onClick={() => setStageMode('model')}
                className={`group flex items-center gap-3 border p-2 text-left transition-colors cursor-pointer ${
                  stageMode === 'model' ? 'border-[#D4AF6A] bg-[#181512]' : 'border-[#F5F0E6]/12 hover:border-[#D4AF6A]/45'
                }`}
              >
                <img
                  src={product.modelImage}
                  alt="Worn view"
                  referrerPolicy="no-referrer"
                  className="h-14 w-12 object-cover object-top"
                />
                <span className="text-xs text-[#EAE2D3]">On Model</span>
              </button>

              <button
                type="button"
                onClick={() => setStageMode('studio')}
                className={`group flex items-center gap-3 border p-2 text-left transition-colors cursor-pointer ${
                  stageMode === 'studio' ? 'border-[#D4AF6A] bg-[#181512]' : 'border-[#F5F0E6]/12 hover:border-[#D4AF6A]/45'
                }`}
              >
                <img
                  src={product.image}
                  alt="Studio view"
                  referrerPolicy="no-referrer"
                  className="h-14 w-16 object-cover"
                />
                <span className="text-xs text-[#EAE2D3]">Macro Studio</span>
              </button>
            </div>
          </div>

          {/* Right: Sticky Contiguous Purchase & Specification Module */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-[104px] flex flex-col"
          >
            <p className="text-xs tracking-[0.2em] text-[#D4AF6A]">
              {product.category} · {product.edition}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,4vw,3.9rem)] font-normal leading-[1.06] text-[#FAF7F2]">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-medium text-[#E8C988] tabular-nums">
              {formatPrice(product.price)}
            </p>

            <p className="mt-6 text-[15px] leading-[1.72] text-[#C8BFB0]">
              {product.description}
            </p>
            <p className="mt-3 text-[13px] leading-[1.68] text-[#9E9484]">
              {product.modelCaption}
            </p>

            {/* Specifications */}
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#F5F0E6]/12 py-6 text-xs">
              <div>
                <dt className="text-[#9E9484]">Metal</dt>
                <dd className="mt-1 text-[#FAF7F2]">{product.metal}</dd>
              </div>
              <div>
                <dt className="text-[#9E9484]">Gemstone</dt>
                <dd className="mt-1 text-[#FAF7F2]">{product.gemstone}</dd>
              </div>
              <div>
                <dt className="text-[#9E9484]">Weight</dt>
                <dd className="mt-1 text-[#FAF7F2] tabular-nums">{product.caratWeight}</dd>
              </div>
              <div>
                <dt className="text-[#9E9484]">Atelier Time</dt>
                <dd className="mt-1 text-[#FAF7F2] tabular-nums">{product.craftHours}</dd>
              </div>
            </dl>

            {/* Size Selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#B5AB9B]">Size / Fitting</span>
                <span className="text-[#D4AF6A]">Complimentary resizing</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`border px-4 py-2 text-xs transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0B0A09] font-medium'
                        : 'border-[#F5F0E6]/18 text-[#EAE2D3] hover:border-[#D4AF6A]/60'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleAdd}
                className="flex w-full items-center justify-center gap-2 bg-[#D4AF6A] py-4 text-[13px] font-medium tracking-[0.12em] text-[#0B0A09] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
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

              <button
                type="button"
                onClick={() => onOpen360(product)}
                className="flex w-full items-center justify-center gap-2 border border-[#D4AF6A]/45 py-3.5 text-xs tracking-[0.12em] text-[#FAF7F2] hover:bg-[#D4AF6A]/14 transition-colors cursor-pointer"
              >
                <Compass className="h-4 w-4 text-[#D4AF6A]" strokeWidth={1.5} />
                <span>Launch 360° Interactive Orbit</span>
              </button>

              <div className="mt-2 flex items-center justify-center gap-2 text-[11px] text-[#9E9484]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" strokeWidth={1.5} />
                <span>Insured armoured courier · {product.origin}</span>
              </div>
            </div>

            {/* Highlighted Anatomy Notes */}
            <div className="mt-9 border-t border-[#F5F0E6]/10 pt-6">
              <p className="mb-3 flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#D4AF6A]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                Component Details
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.anatomy.map((pt, i) => (
                  <div
                    key={pt.id}
                    onMouseEnter={() => {
                      setStageMode('studio');
                      setActiveAnatomy(pt.id);
                    }}
                    onMouseLeave={() => setActiveAnatomy(null)}
                    className={`border-b pb-2.5 transition-colors cursor-pointer ${
                      activeAnatomy === pt.id ? 'border-[#D4AF6A]' : 'border-[#F5F0E6]/10'
                    }`}
                  >
                    <p className="text-xs font-medium text-[#FAF7F2]">
                      0{i + 1}. {pt.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#A89E8E]">{pt.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scroll-Zooming Editorial Worn Storytelling Band */}
      <section
        ref={scrollPortraitRef}
        className="relative w-full bg-[#F4EFE6] text-[#171411] py-24 md:py-32 mt-12 overflow-hidden"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 relative aspect-[4/5] max-h-[680px] overflow-hidden bg-[#171411] rounded-t-[140px]">
            <img
              ref={scrollImgRef}
              src={product.modelImage}
              alt={`${product.name} editorial campaign`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top will-change-transform"
            />
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-xs tracking-[0.2em] text-[#8E6A28]">The Story Behind the Piece</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4vw,3.8rem)] font-normal leading-[1.08] text-[#171411]">
              Crafted to Catch Every Movement
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#4C443A] max-w-[52ch]">
              {product.story}
            </p>
            <p className="mt-4 text-[14px] leading-[1.72] text-[#6A6053] max-w-[52ch]">
              {product.modelCaption}
            </p>

            {/* Macro studio contrast frame */}
            <div className="mt-10 aspect-[16/10] w-full max-w-[460px] overflow-hidden bg-[#171411] shadow-2xl">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-108"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Creations — click to zoom-portal directly to the next jewel page */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#D4AF6A]">Continue Exploring</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#FAF7F2]">
              Pairings from the Vault
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateProduct(nextProduct, null, nextProduct.modelImage)}
            className="text-xs tracking-[0.12em] text-[#D4AF6A] hover:text-[#FAF7F2] transition-colors cursor-pointer"
          >
            Zoom into Next →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) =>
                onNavigateProduct(item, e.currentTarget.getBoundingClientRect(), item.image)
              }
              data-cursor="Zoom In"
              className="group text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[20px] bg-[#161310]">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <p className="mt-4 text-xs text-[#D4AF6A]">{item.category}</p>
              <p className="mt-1 font-display text-2xl text-[#FAF7F2] group-hover:text-[#D4AF6A] transition-colors">
                {item.name}
              </p>
              <p className="mt-0.5 text-sm text-[#B5AB9B] tabular-nums">{formatPrice(item.price)}</p>
            </button>
          ))}
        </div>
      </section>
    </motion.main>
  );
}
