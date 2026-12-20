import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice, LOOKBOOK_HIGHLIGHTS, Product } from '../data/catalog';

interface EditorialLookbookProps {
  products: Product[];
  onZoomToProduct: (product: Product, originRect?: DOMRect, imageSrc?: string) => void;
}

export function EditorialLookbook({ products, onZoomToProduct }: EditorialLookbookProps) {
  return (
    <section
      id="lookbook"
      className="relative w-full bg-[#090807] text-[#F5F0E6] py-24 md:py-32 border-t border-[#D4AF6A]/18 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Heading */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ x: -24, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65 }}
              className="text-xs tracking-[0.22em] text-[#D4AF6A]"
            >
              Autumn Campaign · Worn Portraits
            </motion.p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,4.6vw,4.35rem)] font-normal leading-[1.03] text-[#FAF7F2] [text-wrap:balance]">
              Silhouettes <span className="italic text-[#E8C988]">In Living Light</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.68] text-[#B5AB9B]">
            Click any portrait to zoom directly into the piece’s dedicated page with an optical loupe, studio switch, and 360° orbit.
          </p>
        </div>

        {/* Staggered Portrait Editorial Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {LOOKBOOK_HIGHLIGHTS.map((card, idx) => {
            const product = products.find((p) => p.id === card.productId);
            if (!product) return null;

            return (
              <motion.article
                key={card.productId}
                initial={{ opacity: 0, y: 38, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 22,
                  delay: Math.min((idx % 3) * 0.1, 0.25),
                }}
                className={`group relative flex flex-col ${idx % 3 === 1 ? 'lg:mt-12' : ''}`}
              >
                <button
                  type="button"
                  onClick={(e) =>
                    onZoomToProduct(
                      product,
                      e.currentTarget.getBoundingClientRect(),
                      card.portrait
                    )
                  }
                  data-cursor="Zoom In"
                  className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[160px] bg-[#161310] border border-[#F5F0E6]/12 transition-all duration-500 group-hover:border-[#D4AF6A]/65 group-hover:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.9)] cursor-pointer text-left"
                >
                  <img
                    src={card.portrait}
                    alt={`${card.title} worn in ${card.mood}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                  />

                  {/* Subtle gemstone glow veil */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-25"
                    style={{ background: product.accentGlow }}
                  />

                  {/* Bottom measured scrim */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B0A09]/92 via-[#0B0A09]/45 to-transparent" />

                  {/* Floating 3D Studio Macro inset popping out on hover! */}
                  <div className="pointer-events-none absolute right-4 bottom-24 w-[40%] max-w-[160px] aspect-[4/3] overflow-hidden border border-[#D4AF6A]/75 bg-[#0B0A09] shadow-[0_24px_50px_rgba(0,0,0,0.85)] translate-y-6 scale-75 rotate-6 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:-rotate-2 group-hover:opacity-100">
                    <img
                      src={product.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Caption */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                    <div>
                      <p className="text-[11px] tracking-[0.16em] text-[#D4AF6A]">
                        {card.mood} · {product.category}
                      </p>
                      <h3 className="mt-1 font-display text-2xl sm:text-[27px] leading-tight text-[#FAF7F2]">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#D6CEC0] tabular-nums">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/55 bg-[#0B0A09]/70 text-[#D4AF6A] transition-all duration-300 group-hover:bg-[#D4AF6A] group-hover:text-[#0B0A09] group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
