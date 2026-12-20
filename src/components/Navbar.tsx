import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { ATELIER_IMAGE, PageRoute, PRODUCTS } from '../data/catalog';

interface NavbarProps {
  currentRoute: PageRoute;
  bagCount: number;
  bagPopKey: number;
  onNavigate: (route: PageRoute) => void;
  onOpenBag: () => void;
  onSelectProduct: (id: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; preview: string; note: string }[] = [
  {
    label: 'Campaign',
    route: 'home',
    preview: PRODUCTS[0].image,
    note: 'Soleil Rivière & seasonal highlights',
  },
  {
    label: 'Collections',
    route: 'collections',
    preview: PRODUCTS[2].image,
    note: 'Five numbered high-jewellery creations',
  },
  {
    label: 'Atelier',
    route: 'atelier',
    preview: ATELIER_IMAGE,
    note: 'Hand-carved wax, setting & heritage',
  },
  {
    label: 'Maison',
    route: 'maison',
    preview: PRODUCTS[4].image,
    note: 'Place Vendôme salon & private appointments',
  },
];

export function Navbar({
  currentRoute,
  bagCount,
  bagPopKey,
  onNavigate,
  onOpenBag,
  onSelectProduct,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState<string>(NAV_ITEMS[0].preview);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <motion.header
        initial={{ y: -88, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#0B0A09]/88 backdrop-blur-md border-b border-[#D4AF6A]/18'
            : 'bg-gradient-to-b from-[#0B0A09]/85 via-[#0B0A09]/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="font-display text-2xl md:text-[28px] font-medium tracking-[0.14em] text-[#FAF7F2] hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
          >
            Orvéa
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className="group relative py-1.5 text-[13px] tracking-[0.1em] text-[#EAE2D3] hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px bg-[#D4AF6A] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action zone (Bag + Full-Screen Menu) */}
          <div className="flex items-center gap-5 shrink-0">
            <motion.button
              key={bagPopKey}
              type="button"
              onClick={onOpenBag}
              initial={bagPopKey > 0 ? { scale: 1.24 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 16 }}
              data-cursor="Bag"
              className="relative flex items-center gap-2 text-[13px] tracking-[0.08em] text-[#FAF7F2] hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 px-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
              aria-label={`Open shopping bag with ${bagCount} items`}
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.5} />
              <span className="tabular-nums font-medium">{bagCount}</span>
              {bagPopKey > 0 && (
                <motion.span
                  key={`ring-${bagPopKey}`}
                  initial={{ scale: 0.8, opacity: 0.9 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-[#D4AF6A]"
                />
              )}
            </motion.button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              data-cursor="Menu"
              className="flex items-center gap-2 border border-[#D4AF6A]/40 px-3.5 py-2 text-[12px] tracking-[0.14em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] hover:border-[#D4AF6A] transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
              aria-label="Open full-screen menu"
            >
              <Menu className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Sliding Navigation Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0E0C0A] text-[#F5F0E6] overflow-y-auto"
          >
            {/* Top Menu Bar */}
            <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-6 md:px-10 border-b border-[#D4AF6A]/18">
              <span className="font-display text-2xl tracking-[0.14em] text-[#D4AF6A]">Orvéa</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 border border-[#D4AF6A]/40 px-4 py-2 text-xs tracking-[0.14em] text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
                <span>Close</span>
              </button>
            </div>

            {/* Menu Content */}
            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-12 items-center gap-12 px-6 py-12 md:px-10">
              <nav className="lg:col-span-7 flex flex-col divide-y divide-[#F5F0E6]/10">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.route}
                    type="button"
                    onMouseEnter={() => setHoveredPreview(item.preview)}
                    onFocus={() => setHoveredPreview(item.preview)}
                    onClick={() => handleLinkClick(item.route)}
                    initial={{ x: -48, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -24, opacity: 0 }}
                    transition={{
                      delay: 0.16 + idx * 0.08,
                      duration: 0.65,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-baseline justify-between gap-6 py-6 text-left cursor-pointer focus-visible:outline-none"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="text-xs tracking-[0.2em] text-[#D4AF6A]/80 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-[#F5F0E6] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:text-[#D4AF6A]">
                        {item.label}
                      </span>
                    </div>
                    <span className="hidden sm:inline text-xs tracking-[0.06em] text-[#B8AFA0] transition-opacity duration-300 group-hover:text-[#F5F0E6]">
                      {item.note}
                    </span>
                  </motion.button>
                ))}
              </nav>

              {/* Right Preview Window */}
              <div className="hidden lg:flex lg:col-span-5 flex-col gap-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181512]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={hoveredPreview}
                      src={hoveredPreview}
                      alt="Selected chapter preview"
                      referrerPolicy="no-referrer"
                      initial={{ scale: 1.12, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                      animate={{ scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                      exit={{ scale: 1.04, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F0E6]/10 pt-5">
                  <div className="text-xs text-[#B8AFA0]">
                    <span>Direct Piece Index</span>
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {PRODUCTS.slice(0, 3).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onSelectProduct(p.id);
                        }}
                        className="text-xs text-[#EAE2D3] hover:text-[#D4AF6A] transition-colors cursor-pointer"
                      >
                        {p.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Bottom Bar */}
            <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#F5F0E6]/10 px-6 py-5 text-xs text-[#A89E8E] md:px-10">
              <span>14 Place Vendôme, Paris · By Private Appointment</span>
              <span>Tuesday – Saturday · 10:00 – 19:00</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
