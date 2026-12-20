import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { ALL_CATEGORIES, Category, Product } from '../data/catalog';
import { ProductCard3D } from './ProductCard3D';

interface HorizontalCollectionProps {
  products: Product[];
  activeCategory: Category;
  onCategoryChange: (cat: Category) => void;
  onSelectProduct: (product: Product, originRect?: DOMRect) => void;
  onQuickAdd: (product: Product) => void;
  onOpen360: (product: Product) => void;
  onPopView: (product: Product) => void;
  onViewAllCollections: () => void;
}

export function HorizontalCollection({
  products,
  activeCategory,
  onCategoryChange,
  onSelectProduct,
  onQuickAdd,
  onOpen360,
  onPopView,
  onViewAllCollections,
}: HorizontalCollectionProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'rail'>('grid');
  const railRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory, products]
  );

  const scrollRail = (dir: 1 | -1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 440, behavior: 'smooth' });
  };

  return (
    <section
      id="collections"
      className="relative w-full bg-[#12100E] text-[#F5F0E6] border-t border-[#F5F0E6]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 lg:py-24">
        {/* Header Row */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <motion.p
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.2em] text-[#D4AF6A]"
            >
              Signature Collection · {products.length} Creations
            </motion.p>
            <h2 className="mt-2 font-display text-[clamp(2.4rem,4vw,3.75rem)] font-normal leading-[1.06] text-[#FAF7F2] [text-wrap:balance]">
              Objects Shaped for Light
            </h2>
          </div>

          {/* Layout Style Switcher */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 border border-[#F5F0E6]/14 bg-[#0B0A09]/70 p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'grid'
                    ? 'bg-[#D4AF6A] text-[#0B0A09] font-medium'
                    : 'text-[#C2B9A8] hover:text-[#FAF7F2]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Pop Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('rail')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'rail'
                    ? 'bg-[#D4AF6A] text-[#0B0A09] font-medium'
                    : 'text-[#C2B9A8] hover:text-[#FAF7F2]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Slide Rail</span>
              </button>
            </div>

            {viewMode === 'rail' && (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail(-1)}
                  aria-label="Scroll left"
                  className="flex h-9 w-9 items-center justify-center border border-[#D4AF6A]/40 text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(1)}
                  aria-label="Scroll right"
                  className="flex h-9 w-9 items-center justify-center border border-[#D4AF6A]/40 text-[#FAF7F2] hover:bg-[#D4AF6A] hover:text-[#0B0A09] transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs across all 8 disciplines */}
        <div
          className="mb-12 flex flex-wrap items-center gap-1.5 border-b border-[#F5F0E6]/10 pb-5"
          role="tablist"
          aria-label="Filter collection by category"
        >
          {ALL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={`relative px-4 py-2 text-[12px] tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'border-[#D4AF6A] text-[#0B0A09] font-medium'
                    : 'border-[#F5F0E6]/12 text-[#C2B9A8] hover:text-[#FAF7F2] hover:border-[#D4AF6A]/45'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="collectionFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-[#D4AF6A]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Products Display: Pop Grid OR Smooth Slide Rail */}
        {viewMode === 'rail' ? (
          <div
            ref={railRef}
            className="flex gap-7 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
          >
            {filtered.map((product, idx) => (
              <div key={product.id} className="w-[85vw] sm:w-[360px] lg:w-[400px] shrink-0 snap-start">
                <ProductCard3D
                  product={product}
                  index={idx}
                  onSelect={onSelectProduct}
                  onQuickAdd={onQuickAdd}
                  onOpen360={onOpen360}
                  onPopView={onPopView}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product, idx) => (
              <ProductCard3D
                key={product.id}
                product={product}
                index={idx}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
                onOpen360={onOpen360}
                onPopView={onPopView}
              />
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F0E6]/10 pt-6 text-xs text-[#A89E8E]">
          <span>
            Showing <span className="tabular-nums text-[#FAF7F2]">{filtered.length}</span> of{' '}
            <span className="tabular-nums text-[#FAF7F2]">{products.length}</span> pieces
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </span>
          <button
            type="button"
            onClick={onViewAllCollections}
            className="group flex items-center gap-2 text-[#EAE2D3] hover:text-[#D4AF6A] transition-colors cursor-pointer"
          >
            <span>Open Full Catalogue Page</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
