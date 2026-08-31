/**
 * Redragon H25 Pro Gaming Headset - Landing Page
 */

import { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AudioDemo } from './components/AudioDemo';
import { FeatureGrid } from './components/FeatureGrid';
import { SpecsComparison } from './components/SpecsComparison';
import { UnboxingSection } from './components/UnboxingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { PricingBundles } from './components/PricingBundles';
import { GuaranteeBanner } from './components/GuaranteeBanner';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CheckoutModal } from './components/CheckoutModal';
import { ShoppingBag, ChevronUp } from 'lucide-react';

export default function App() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>();
  const [selectedBundleId, setSelectedBundleId] = useState<string | undefined>();
  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating CTA when scrolled past the hero section
      setShowStickyCta(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenCheckout = (variantId?: string, bundleId?: string) => {
    setSelectedVariantId(variantId);
    setSelectedBundleId(bundleId);
    setCheckoutOpen(true);
  };

  const handleScrollToSoundDemo = () => {
    const el = document.getElementById('sound-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f0f0f0] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#ff0000] selection:text-white relative overflow-x-hidden">
      
      {/* Background Artistic Watermark Layers */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.03] select-none">
        <span className="absolute -left-20 top-1/4 -translate-y-1/2 rotate-90 text-[22rem] font-black tracking-tighter text-white leading-none font-['Chakra_Petch']">
          H25PRO
        </span>
        <span className="absolute -right-20 top-3/4 -translate-y-1/2 -rotate-90 text-[22rem] font-black tracking-tighter text-[#ff0000] leading-none font-['Chakra_Petch']">
          REDRAGON
        </span>
      </div>

      {/* Top Urgent Countdown Bar */}
      <AnnouncementBar onOpenCheckout={() => handleOpenCheckout()} />

      {/* Main Navigation Header */}
      <Header onOpenCheckout={() => handleOpenCheckout()} />

      {/* Hero Showcase */}
      <Hero
        onOpenCheckout={(variantId) => handleOpenCheckout(variantId)}
        onScrollToSoundDemo={handleScrollToSoundDemo}
      />

      {/* Sound Laboratory (7.1 Surround Simulator) */}
      <AudioDemo onOpenCheckout={() => handleOpenCheckout()} />

      {/* Feature Highlights Bento Grid */}
      <FeatureGrid />

      {/* Unboxing Experience */}
      <UnboxingSection />

      {/* Specs & Comparative Analysis */}
      <SpecsComparison />

      {/* Pricing & Special Bundles */}
      <PricingBundles onOpenCheckout={(variantId, bundleId) => handleOpenCheckout(variantId, bundleId)} />

      {/* Verified Reviews & Social Proof */}
      <ReviewsSection />

      {/* 30-Day Guarantee & 2-Year Warranty */}
      <GuaranteeBanner />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Interactive Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        initialVariantId={selectedVariantId}
        initialBundleId={selectedBundleId}
      />

      {/* Floating Bottom Sticky Bar on Scroll */}
      {showStickyCta && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-[#ff0000]/40 p-3 shadow-2xl animate-in slide-in-from-bottom duration-300">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-[#ff0000] rotate-45 animate-pulse hidden sm:block" />
              <div>
                <div className="text-xs font-black text-white uppercase italic tracking-widest font-['Chakra_Petch'] flex items-center gap-2">
                  <span>REDRAGON H25 PRO</span>
                  <span className="text-[#ff0000] bg-[#ff0000]/10 px-1.5 py-0.5 text-[10px] border border-[#ff0000]/30 not-italic">42% OFF</span>
                </div>
                <div className="text-xs text-white font-mono flex items-center gap-2">
                  <span className="text-[#ff0000] font-black text-sm">R$ 349,90</span>
                  <span className="text-[10px] text-gray-400 font-sans">(12x R$ 34,99 sem juros)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleOpenCheckout()}
                id="floating-buy-now-btn"
                className="bg-[#ff0000] text-white hover:bg-white hover:text-black font-black uppercase italic tracking-widest px-6 py-2.5 text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>COMPRAR AGORA</span>
              </button>

              <button
                onClick={scrollToTop}
                aria-label="Voltar ao topo"
                className="p-2.5 bg-white/5 hover:bg-[#ff0000] hover:text-white text-gray-400 transition-colors cursor-pointer border border-white/10"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
