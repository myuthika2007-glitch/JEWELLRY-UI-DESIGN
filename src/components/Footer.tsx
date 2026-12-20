import { motion } from 'framer-motion';
import { PageRoute } from '../data/catalog';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative bg-[#0B0A09] text-[#F5F0E6] border-t border-[#D4AF6A]/18">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <motion.button
              type="button"
              onClick={() => onNavigate('home')}
              whileHover={{ x: 4 }}
              className="font-display text-4xl tracking-[0.16em] text-[#FAF7F2] hover:text-[#D4AF6A] transition-colors cursor-pointer"
            >
              Orvéa
            </motion.button>
            <p className="mt-4 max-w-sm text-sm leading-[1.7] text-[#A89E8E]">
              Sculptural haute joaillerie forged in recycled 18k gold and single-origin stones at 14 Place Vendôme, Paris.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3 text-sm">
            <p className="mb-1 text-xs tracking-[0.16em] text-[#D4AF6A]">Maison</p>
            {(
              [
                ['Campaign', 'home'],
                ['Collections', 'collections'],
                ['Atelier', 'atelier'],
                ['Private Salons', 'maison'],
              ] as Array<[string, PageRoute]>
            ).map(([label, route]) => (
              <button
                key={route}
                type="button"
                onClick={() => onNavigate(route)}
                className="w-fit text-left text-[#C8BFB0] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="md:col-span-4 flex flex-col gap-3 text-sm text-[#A89E8E]">
            <p className="mb-1 text-xs tracking-[0.16em] text-[#D4AF6A]">Paris Flagship</p>
            <p className="text-[#EAE2D3]">14 Place Vendôme, 75001 Paris</p>
            <p>Tuesday – Saturday · 10:00 – 19:00</p>
            <p className="pt-2 text-xs">concierge@orvea-maison.com</p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F0E6]/10 pt-6 text-xs text-[#877E71]">
          <span>© 2026 Orvéa Haute Joaillerie</span>
          <span>Paris · Geneva · Kyoto</span>
        </div>
      </div>
    </footer>
  );
}
