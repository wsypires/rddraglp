import { useState } from 'react';
import { ShieldCheck, Truck, RotateCcw, Zap, Volume2, Star, ChevronRight, Check } from 'lucide-react';
import { PRODUCT_VARIANTS } from '../data/productData';
import { ProductVariant } from '../types';

interface HeroProps {
  onOpenCheckout: (variantId?: string) => void;
  onScrollToSoundDemo: () => void;
}

export function Hero({ onOpenCheckout, onScrollToSoundDemo }: HeroProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(PRODUCT_VARIANTS[0]);

  return (
    <section id="hero" className="relative pt-8 pb-20 md:pt-14 md:pb-28 overflow-hidden">
      {/* Background Watermark & Artistic Halo */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none opacity-[0.04] select-none">
        <span className="text-[18rem] md:text-[24rem] font-black italic uppercase tracking-tighter text-white leading-none font-['Chakra_Petch']">
          H25PRO
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy, Value Proposition, Pricing, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Launch Badge */}
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-[#ff0000] rotate-45 animate-pulse" />
              <span className="text-[#ff0000] font-bold tracking-[0.4em] text-xs sm:text-sm uppercase font-['Chakra_Petch']">
                Legendary Sound • Áudio 7.1 Virtual
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black italic uppercase leading-[0.88] tracking-tighter text-white font-['Chakra_Petch']">
                H25 PRO <br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #f0f0f0' }}>
                  SURROUND
                </span>
              </h1>
              <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed pt-1">
                Domine o campo de batalha com som surround 7.1 virtual de precisão cirúrgica. 
                Projetado com <strong className="text-white">drivers de neodímio de 53mm</strong>, microfone inteligente com cancelamento de ruído e conforto extremo para maratonas competitivas.
              </p>
            </div>

            {/* Quick Feature Checklist with sharp borders */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-300 bg-white/[0.02] p-2.5 border-l-2 border-[#ff0000] border-y border-r border-white/5">
                <Check className="w-3.5 h-3.5 text-[#ff0000] shrink-0" />
                <span>Drivers 53mm</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-300 bg-white/[0.02] p-2.5 border-l-2 border-[#ff0000] border-y border-r border-white/5">
                <Check className="w-3.5 h-3.5 text-[#ff0000] shrink-0" />
                <span>Som 7.1 DSP</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-300 bg-white/[0.02] p-2.5 border-l-2 border-[#ff0000] border-y border-r border-white/5">
                <Check className="w-3.5 h-3.5 text-[#ff0000] shrink-0" />
                <span>Microfone ENC</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-300 bg-white/[0.02] p-2.5 border-l-2 border-[#ff0000] border-y border-r border-white/5">
                <Check className="w-3.5 h-3.5 text-[#ff0000] shrink-0" />
                <span>Alumínio Puro</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-300 bg-white/[0.02] p-2.5 border-l-2 border-[#ff0000] border-y border-r border-white/5">
                <Check className="w-3.5 h-3.5 text-[#ff0000] shrink-0" />
                <span>Multiplataforma</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-300 bg-white/[0.02] p-2.5 border-l-2 border-[#ff0000] border-y border-r border-white/5">
                <Check className="w-3.5 h-3.5 text-[#ff0000] shrink-0" />
                <span>2 Anos Garantia</span>
              </div>
            </div>

            {/* Color Variant Selector */}
            <div className="bg-[#121212] p-4 border-l-4 border-[#ff0000] border-y border-r border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-gray-400 uppercase tracking-widest font-mono text-xs">
                  Edição Selecionada: <strong className="text-white uppercase font-bold">{selectedVariant.colorName}</strong>
                </span>
                <span className="text-[#ff0000] font-mono font-bold flex items-center gap-1 text-xs uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5 fill-[#ff0000] text-[#ff0000]" />
                  Apenas {selectedVariant.stockCount} un. em estoque
                </span>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {PRODUCT_VARIANTS.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    id={`variant-btn-${v.id}`}
                    className={`flex items-center gap-2.5 px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      selectedVariant.id === v.id
                        ? 'bg-[#ff0000] text-white shadow-lg shadow-red-950'
                        : 'border border-white/15 bg-black/50 text-gray-400 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rotate-45 border border-white/40"
                      style={{ backgroundColor: v.accentHex }}
                    />
                    <span>{v.name.replace('Redragon H25 Pro - ', '')}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Section & Purchase CTA */}
            <div className="pt-2 space-y-5">
              <div className="flex flex-wrap items-end gap-4">
                <div className="flex flex-col">
                  <span className="text-xs uppercase opacity-50 font-bold tracking-widest font-mono">A partir de</span>
                  <div className="text-4xl sm:text-5xl font-black italic tracking-tighter text-white font-mono flex items-center gap-3">
                    <span className="text-[#ff0000]">R$ 349,90</span>
                    <span className="text-xs not-italic px-2 py-0.5 bg-[#ff0000]/20 text-[#ff0000] font-mono font-bold border border-[#ff0000]/40">
                      -42% OFF
                    </span>
                  </div>
                </div>
                <div className="text-xs sm:text-sm text-gray-400 pb-1">
                  <span className="line-through text-gray-600 block text-xs">De R$ 599,90</span>
                  ou em até <strong className="text-white">12x de R$ 34,99</strong> sem juros
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() => onOpenCheckout(selectedVariant.id)}
                  id="hero-buy-now-btn"
                  className="bg-[#ff0000] text-white px-8 py-5 font-black uppercase italic tracking-widest text-sm sm:text-base hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 shadow-xl shadow-red-600/30 cursor-pointer"
                >
                  <span>COMPRAR AGORA</span>
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={onScrollToSoundDemo}
                  id="hero-sound-demo-btn"
                  className="bg-black/60 hover:bg-white/10 text-gray-200 hover:text-white font-bold uppercase tracking-widest text-xs sm:text-sm py-5 px-6 border border-white/20 hover:border-[#ff0000] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[#ff0000]" />
                  <span>Testar Áudio 7.1</span>
                </button>
              </div>

              {/* Social Proof Star rating snippet */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 pt-1">
                <div className="flex text-[#ff0000]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#ff0000]" />
                  ))}
                </div>
                <span className="font-bold text-white font-mono">4.9/5</span>
                <span>• Mais de <strong className="text-white">1.480+ unidades entregues</strong> no Brasil</span>
              </div>
            </div>

            {/* Trust and Guarantee Micro-Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#ff0000] shrink-0" />
                <span>Frete Expresso</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#ff0000] shrink-0" />
                <span>2 Anos Garantia</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#ff0000] shrink-0" />
                <span>30 Dias Teste</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#ff0000] shrink-0" />
                <span>Envio em 24h</span>
              </div>
            </div>

          </div>

          {/* Right Column: Artistic Product Stage with Pulse Halo and Watermark */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Geometric Glowing Pulse Rings */}
            <div className="absolute w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] border border-[#ff0000]/20 rounded-full animate-pulse pointer-events-none" />
            <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] border border-white/5 rounded-full pointer-events-none" />

            {/* Product Stage Container */}
            <div className="relative z-10 w-full max-w-[420px] bg-gradient-to-br from-[#181818] to-[#0a0a0a] border-l-4 border-[#ff0000] border-y border-r border-white/10 p-6 shadow-2xl overflow-hidden group">
              
              {/* Product Badge */}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3 py-1 bg-[#ff0000] text-white text-[11px] font-black uppercase italic tracking-widest">
                  {selectedVariant.badge || 'PRO GAMING'}
                </span>
              </div>

              {/* Discount Ribbon */}
              <div className="absolute top-4 right-4 z-20">
                <span className="px-2.5 py-1 bg-black text-white text-[11px] font-mono font-black border border-[#ff0000]/50">
                  -42% OFF
                </span>
              </div>

              {/* Product Image Display */}
              <div className="relative aspect-square overflow-hidden bg-black/40 flex items-center justify-center p-4 mt-6">
                <img
                  src={selectedVariant.image}
                  alt={selectedVariant.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-500"
                />

                {/* Hotspot Floating Annotations */}
                <div className="absolute bottom-3 left-3 bg-black/90 border border-[#ff0000]/60 px-3 py-1 text-[10px] text-white font-mono uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                  <div className="w-1.5 h-1.5 bg-[#ff0000] rotate-45" />
                  <span>Neodímio 53mm</span>
                </div>

                <div className="absolute top-12 right-2 bg-black/90 border border-white/20 px-3 py-1 text-[10px] text-gray-200 font-mono uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                  <span>🎙️ ENC Mic</span>
                </div>
              </div>

              {/* Variant quick selection pills under image */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10 text-xs text-gray-400">
                <span className="uppercase tracking-widest text-[10px] font-mono">Variações:</span>
                <div className="flex gap-2">
                  {PRODUCT_VARIANTS.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      aria-label={v.colorName}
                      className={`w-6 h-6 rotate-45 border transition-transform ${
                        selectedVariant.id === v.id ? 'scale-125 border-[#ff0000]' : 'border-gray-600 opacity-50 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: v.accentHex }}
                    />
                  ))}
                </div>
              </div>

              {/* Quick Spec Ribbon */}
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px] bg-black/60 p-2.5 border border-white/10 font-mono uppercase tracking-wider">
                <div>
                  <div className="text-gray-500">Impedância</div>
                  <div className="font-bold text-white">64Ω ± 15%</div>
                </div>
                <div className="border-x border-white/10">
                  <div className="text-gray-500">Resposta</div>
                  <div className="font-bold text-white">20Hz-20kHz</div>
                </div>
                <div>
                  <div className="text-gray-500">Peso</div>
                  <div className="font-bold text-[#ff0000]">285g Pro</div>
                </div>
              </div>

            </div>

            {/* Background Side Vertical Watermark */}
            <div className="absolute -right-6 bottom-4 flex flex-col gap-2 text-right opacity-20 pointer-events-none select-none hidden xl:flex">
              <span className="text-6xl font-black uppercase italic leading-none font-['Chakra_Petch']">7.1</span>
              <span className="text-6xl font-black uppercase italic leading-none font-['Chakra_Petch']">USB</span>
              <span className="text-6xl font-black uppercase italic leading-none font-['Chakra_Petch']">ENC</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
