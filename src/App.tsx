/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { Category, PageRoute, Product, PRODUCTS, TransitionMaskType } from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryGallery } from './components/CategoryGallery';
import { EditorialLookbook } from './components/EditorialLookbook';
import { PopDeckShowcase } from './components/PopDeckShowcase';
import { HorizontalCollection } from './components/HorizontalCollection';
import { InteractiveAnatomy } from './components/InteractiveAnatomy';
import { AtelierStory } from './components/AtelierStory';
import { JewelDetailPage } from './components/JewelDetailPage';
import { ZoomPortalOverlay, ZoomPortalState } from './components/ZoomPortalOverlay';
import { QuickPopModal } from './components/QuickPopModal';
import { Viewer360Modal } from './components/Viewer360Modal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { PageTransition } from './components/PageTransition';
import { LuxuryCursor } from './components/LuxuryCursor';
import { AtelierPage, CollectionsPage, MaisonPage } from './components/SubPages';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const ROUTE_META: Record<PageRoute, { label: string; mask: TransitionMaskType }> = {
  home: { label: 'Campaign', mask: 'circular' },
  collections: { label: 'Collections', mask: 'diagonal' },
  atelier: { label: 'Atelier', mask: 'horizontal' },
  maison: { label: 'Maison', mask: 'circular' },
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [transition, setTransition] = useState<{
    active: boolean;
    type: TransitionMaskType;
    label: string;
  }>({ active: false, type: 'diagonal', label: '' });

  // Dedicated full-page Jewel View + cinematic zoom portal state
  const [activeJewel, setActiveJewel] = useState<Product | null>(null);
  const [zoomPortal, setZoomPortal] = useState<ZoomPortalState>({ product: null });

  const [popProduct, setPopProduct] = useState<Product | null>(null);
  const [viewer360Product, setViewer360Product] = useState<Product | null>(null);

  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagPopKey, setBagPopKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigate = useCallback(
    (target: PageRoute) => {
      if (activeJewel) {
        const meta = ROUTE_META[target];
        setTransition({ active: true, type: meta.mask, label: meta.label });
        window.setTimeout(() => {
          setActiveJewel(null);
          setRoute(target);
          window.scrollTo({ top: 0, behavior: 'auto' });
          window.setTimeout(() => ScrollTrigger.refresh(), 140);
        }, 420);
        window.setTimeout(() => {
          setTransition((prev) => ({ ...prev, active: false }));
        }, 900);
        return;
      }

      if (target === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const meta = ROUTE_META[target];
      setTransition({ active: true, type: meta.mask, label: meta.label });

      window.setTimeout(() => {
        setRoute(target);
        window.scrollTo({ top: 0, behavior: 'auto' });
        window.setTimeout(() => ScrollTrigger.refresh(), 140);
      }, 420);

      window.setTimeout(() => {
        setTransition((prev) => ({ ...prev, active: false }));
      }, 920);
    },
    [route, activeJewel]
  );

  // Cinematic zoom-portal transition straight into each jewel's dedicated page!
  const handleZoomToProduct = useCallback(
    (product: Product, originRect?: DOMRect | null, imageSrc?: string) => {
      setPopProduct(null);
      setZoomPortal({
        product,
        originRect: originRect || null,
        imageSrc: imageSrc || product.modelImage,
      });

      window.setTimeout(() => {
        setActiveJewel(product);
        window.scrollTo({ top: 0, behavior: 'auto' });
        window.setTimeout(() => ScrollTrigger.refresh(), 180);
      }, 430);

      window.setTimeout(() => {
        setZoomPortal({ product: null });
      }, 860);
    },
    []
  );

  const handleBackFromJewel = useCallback(() => {
    setTransition({ active: true, type: 'horizontal', label: 'Gallery' });
    window.setTimeout(() => {
      setActiveJewel(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.setTimeout(() => ScrollTrigger.refresh(), 140);
    }, 360);
    window.setTimeout(() => {
      setTransition((prev) => ({ ...prev, active: false }));
    }, 780);
  }, []);

  const handleSelectProductById = useCallback(
    (id: string) => {
      const found = PRODUCTS.find((p) => p.id === id);
      if (found) {
        handleZoomToProduct(found, null, found.modelImage);
      }
    },
    [handleZoomToProduct]
  );

  const handleCategoryPick = useCallback((cat: Exclude<Category, 'All'>) => {
    setActiveCategory(cat);
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddToBag = useCallback((product: Product, size?: string) => {
    const chosenSize = size || product.sizes[0];
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.id === product.id && i.size === chosenSize
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, size: chosenSize, quantity: 1 }];
    });

    setBagPopKey((k) => k + 1);
    setToast(`${product.name} added to bag`);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleUpdateQuantity = useCallback(
    (productId: string, size: string, delta: number) => {
      setBagItems((prev) =>
        prev
          .map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const scrollToCollection = useCallback(() => {
    const el = document.getElementById('lookbook');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      handleNavigate('collections');
    }
  }, [handleNavigate]);

  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0A09] text-[#F5F0E6]">
        <LuxuryCursor />

        <Navbar
          currentRoute={route}
          bagCount={totalBagCount}
          bagPopKey={bagPopKey}
          onNavigate={handleNavigate}
          onOpenBag={() => setBagOpen(true)}
          onSelectProduct={handleSelectProductById}
        />

        <PageTransition
          active={transition.active}
          type={transition.type}
          label={transition.label}
        />

        {/* Cinematic image zoom portal firing on jewel navigation */}
        <ZoomPortalOverlay portal={zoomPortal} />

        {activeJewel ? (
          <JewelDetailPage
            product={activeJewel}
            allProducts={PRODUCTS}
            onBack={handleBackFromJewel}
            onAddToBag={handleAddToBag}
            onOpen360={(p) => setViewer360Product(p)}
            onNavigateProduct={handleZoomToProduct}
          />
        ) : (
          <>
            {route === 'home' && (
              <main>
                <HeroSection
                  featured={PRODUCTS[0]}
                  onExploreCollection={scrollToCollection}
                  onInspectProduct={(p) => handleZoomToProduct(p, null, p.modelImage)}
                  onOpen360={(p) => setViewer360Product(p)}
                />

                <EditorialLookbook
                  products={PRODUCTS}
                  onZoomToProduct={handleZoomToProduct}
                />

                <CategoryGallery
                  activeCategory={activeCategory}
                  onSelectCategory={handleCategoryPick}
                />

                <PopDeckShowcase
                  products={PRODUCTS}
                  onPopView={(p) => setPopProduct(p)}
                  onOpen360={(p) => setViewer360Product(p)}
                  onAddToBag={(p) => handleAddToBag(p)}
                />

                <HorizontalCollection
                  products={PRODUCTS}
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory}
                  onSelectProduct={(p, rect) => handleZoomToProduct(p, rect, p.image)}
                  onQuickAdd={(p) => handleAddToBag(p)}
                  onOpen360={(p) => setViewer360Product(p)}
                  onPopView={(p) => setPopProduct(p)}
                  onViewAllCollections={() => handleNavigate('collections')}
                />

                <InteractiveAnatomy
                  products={PRODUCTS}
                  onSelectProduct={(p) => handleZoomToProduct(p, null, p.image)}
                  onOpen360={(p) => setViewer360Product(p)}
                />

                <AtelierStory onOpenAtelierPage={() => handleNavigate('atelier')} />
              </main>
            )}

            {route === 'collections' && (
              <CollectionsPage
                products={PRODUCTS}
                onSelectProduct={(p, rect) => handleZoomToProduct(p, rect, p.image)}
                onQuickAdd={(p) => handleAddToBag(p)}
                onOpen360={(p) => setViewer360Product(p)}
                onPopView={(p) => setPopProduct(p)}
              />
            )}

            {route === 'atelier' && (
              <AtelierPage onOpenCollections={() => handleNavigate('collections')} />
            )}

            {route === 'maison' && <MaisonPage />}
          </>
        )}

        <Footer onNavigate={handleNavigate} />

        {/* Elastic Spring Pop-Up Quick View */}
        <QuickPopModal
          product={popProduct}
          onClose={() => setPopProduct(null)}
          onAddToBag={handleAddToBag}
          onExpandFull={(p) => handleZoomToProduct(p, null, p.modelImage)}
          onOpen360={(p) => setViewer360Product(p)}
        />

        {/* 360-Degree Cinematic Viewer */}
        <Viewer360Modal
          product={viewer360Product}
          onClose={() => setViewer360Product(null)}
          onAddToBag={handleAddToBag}
        />

        {/* Shopping Bag Drawer */}
        <BagDrawer
          open={bagOpen}
          items={bagItems}
          onClose={() => setBagOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onClearBag={() => setBagItems([])}
        />

        {/* Subtle Bag Confirmation Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 flex items-center gap-2.5 bg-[#171411] border border-[#D4AF6A]/45 px-5 py-3 text-xs tracking-[0.06em] text-[#FAF7F2] shadow-2xl whitespace-nowrap"
            >
              <Check className="h-3.5 w-3.5 text-[#D4AF6A]" strokeWidth={2} />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
