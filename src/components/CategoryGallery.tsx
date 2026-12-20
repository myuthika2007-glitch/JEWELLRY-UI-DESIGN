import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Category, CATEGORY_SHOWCASE } from '../data/catalog';

interface CategoryGalleryProps {
  activeCategory: Category;
  onSelectCategory: (cat: Exclude<Category, 'All'>) => void;
}

export function CategoryGallery({ activeCategory, onSelectCategory }: CategoryGalleryProps) {
  return (
    <section
      id="categories"
      className="relative w-full bg-[#0E0C0A] py-20 md:py-24 border-t border-[#D4AF6A]/14 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#D4AF6A]">Curated Worlds</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,3.8vw,3.4rem)] font-normal leading-[1.08] text-[#FAF7F2]">
              Explore by Category
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#B5AB9B]">
            Eight distinct disciplines—from bridal diadems and Swiss timepieces to sculptural sapphire brooches.
          </p>
        </div>

        {/* Arched Gallery Cards with spring pop-up hover */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 lg:gap-7">
          {CATEGORY_SHOWCASE.map((cat, idx) => {
            const isSelected = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                initial={{ opacity: 0, y: 28, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 22,
                  delay: Math.min(idx * 0.05, 0.3),
                }}
                whileHover={{ y: -10, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                data-cursor="Explore"
                className="group relative flex flex-col items-center text-center cursor-pointer focus-visible:outline-none"
              >
                {/* Ambient gemstone color pop glow behind arch on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-t-[130px] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-75"
                  style={{ background: cat.glow }}
                />

                {/* Place Vendôme Arch Frame */}
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-t-[90px] sm:rounded-t-[110px] border transition-colors duration-400 bg-[#171411] ${
                    isSelected
                      ? 'border-[#D4AF6A] shadow-[0_22px_50px_-16px_rgba(212,175,106,0.45)]'
                      : 'border-[#F5F0E6]/12 group-hover:border-[#D4AF6A]/75'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={`${cat.label} collection`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-112"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/70 via-transparent to-transparent" />
                  <span className="absolute right-3.5 bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#0B0A09]/70 text-[#D4AF6A] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </span>
                </div>

                {/* Unboxed Label */}
                <div className="relative mt-4">
                  <h3 className="font-display text-2xl text-[#FAF7F2] transition-colors group-hover:text-[#D4AF6A]">
                    {cat.label}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#A89E8E]">
                    {cat.subtitle} · <span className="tabular-nums">{cat.count}</span>
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
