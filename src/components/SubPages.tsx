import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ALL_CATEGORIES, ATELIER_CHAPTERS, ATELIER_IMAGE, Category, Product } from '../data/catalog';
import { ProductCard3D } from './ProductCard3D';

interface CollectionsPageProps {
  products: Product[];
  onSelectProduct: (product: Product, originRect?: DOMRect) => void;
  onQuickAdd: (product: Product) => void;
  onOpen360: (product: Product) => void;
  onPopView?: (product: Product) => void;
}

export function CollectionsPage({
  products,
  onSelectProduct,
  onQuickAdd,
  onOpen360,
  onPopView,
}: CollectionsPageProps) {
  const [filter, setFilter] = useState<Category>('All');
  const shown = filter === 'All' ? products : products.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-[#0B0A09] pt-[120px] pb-28 text-[#F5F0E6]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col gap-8 border-b border-[#F5F0E6]/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#D4AF6A]">Maison Catalogue</p>
            <h1 className="mt-3 font-display text-[clamp(2.8rem,5vw,4.8rem)] font-normal leading-[1.02] text-[#FAF7F2]">
              All Creations
            </h1>
          </div>

          <div className="flex flex-wrap gap-1 border border-[#F5F0E6]/14 bg-[#141210] p-1">
            {ALL_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 py-2 text-xs tracking-[0.08em] cursor-pointer whitespace-nowrap ${
                    active ? 'text-[#0B0A09] font-medium' : 'text-[#C2B9A8] hover:text-[#FAF7F2]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pageFilterPill"
                      className="absolute inset-0 bg-[#D4AF6A]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((product, idx) => (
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
      </div>
    </main>
  );
}

export function AtelierPage({ onOpenCollections }: { onOpenCollections: () => void }) {
  return (
    <main className="min-h-screen bg-[#F4EFE6] pt-[120px] pb-28 text-[#171411]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <p className="text-xs tracking-[0.2em] text-[#8E6A28]">14 Place Vendôme · Paris</p>
        <h1 className="mt-3 font-display text-[clamp(2.8rem,5.2vw,4.9rem)] font-normal leading-[1.02] text-[#171411] max-w-4xl">
          The Quiet Discipline of <span className="italic text-[#8E6A28]">High Goldsmithing</span>
        </h1>

        <motion.div
          initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="mt-12 aspect-[16/9] w-full overflow-hidden bg-[#171411]"
        >
          <img
            src={ATELIER_IMAGE}
            alt="Orvéa Parisian atelier workbench"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          {ATELIER_CHAPTERS.map((chapter, idx) => (
            <motion.div
              key={chapter.index}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.12, duration: 0.7 }}
              className="border-t border-[#171411]/16 pt-6"
            >
              <span className="text-xs tracking-[0.2em] text-[#8E6A28] tabular-nums">
                {chapter.index}
              </span>
              <h2 className="mt-3 font-display text-[28px] leading-tight text-[#171411]">
                {chapter.title}
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-[#554C41]">{chapter.body}</p>
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenCollections}
          className="group mt-16 inline-flex items-center gap-3 bg-[#171411] px-7 py-3.5 text-xs tracking-[0.14em] text-[#FAF7F2] hover:bg-[#8E6A28] transition-colors cursor-pointer"
        >
          <span>Explore Completed Pieces</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </main>
  );
}

export function MaisonPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Paris — Place Vendôme');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#0B0A09] pt-[120px] pb-28 text-[#F5F0E6]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.2em] text-[#D4AF6A]">Private Salons</p>
            <h1 className="mt-3 font-display text-[clamp(2.8rem,5vw,4.6rem)] font-normal leading-[1.04] text-[#FAF7F2]">
              Arrange a Private Viewing
            </h1>
            <p className="mt-6 max-w-[50ch] text-[15px] leading-[1.72] text-[#C8BFB0]">
              Experience our numbered collection in natural north daylight alongside our head gemologist. Bespoke commissions and resizing consultations are offered exclusively by appointment.
            </p>

            <div className="mt-12 divide-y divide-[#F5F0E6]/10 border-y border-[#F5F0E6]/10 text-sm">
              {[
                { city: 'Paris', addr: '14 Place Vendôme, 75001 Paris', hours: 'Tue–Sat · 10:00 – 19:00' },
                { city: 'Geneva', addr: 'Rue du Rhône 42, 1204 Genève', hours: 'Mon–Fri · 10:00 – 18:30' },
                { city: 'Kyoto', addr: 'Shinmonzen-dori, Higashiyama-ku', hours: 'Wed–Sun · 11:00 – 19:00' },
              ].map((s) => (
                <div key={s.city} className="flex flex-wrap items-baseline justify-between gap-3 py-5">
                  <div>
                    <p className="font-display text-2xl text-[#FAF7F2]">{s.city}</p>
                    <p className="text-xs text-[#A89E8E]">{s.addr}</p>
                  </div>
                  <span className="text-xs text-[#D4AF6A]">{s.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-12">
            <div className="border border-[#D4AF6A]/22 bg-[#141210] p-8 md:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A] text-[#D4AF6A]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-display text-3xl text-[#FAF7F2]">
                    Appointment Requested
                  </h2>
                  <p className="mt-3 text-sm text-[#B5AB9B]">
                    Thank you, {name}. Our salon director for {city} will respond to {email} within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <h2 className="font-display text-3xl text-[#FAF7F2]">Private Consultation</h2>
                  <div>
                    <label htmlFor="visitor-name" className="block text-xs text-[#A89E8E] mb-2">
                      Full Name
                    </label>
                    <input
                      id="visitor-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Claire Beaumont"
                      className="w-full border-b border-[#F5F0E6]/22 bg-transparent py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#6E665B] focus:border-[#D4AF6A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="visitor-email" className="block text-xs text-[#A89E8E] mb-2">
                      Email Address
                    </label>
                    <input
                      id="visitor-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@example.com"
                      className="w-full border-b border-[#F5F0E6]/22 bg-transparent py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#6E665B] focus:border-[#D4AF6A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="salon-select" className="block text-xs text-[#A89E8E] mb-2">
                      Preferred Salon
                    </label>
                    <select
                      id="salon-select"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full border-b border-[#F5F0E6]/22 bg-[#141210] py-2.5 text-sm text-[#FAF7F2] focus:border-[#D4AF6A] focus:outline-none"
                    >
                      <option>Paris — Place Vendôme</option>
                      <option>Geneva — Rue du Rhône</option>
                      <option>Kyoto — Shinmonzen-dori</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="mt-2 bg-[#D4AF6A] py-3.5 text-xs font-medium tracking-[0.14em] text-[#0B0A09] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    Request Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
