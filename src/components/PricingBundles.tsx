import { useState, type FormEvent } from 'react';
import { Check, Flame, ShieldCheck, Zap, ShoppingBag, Truck, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCT_BUNDLES } from '../data/productData';

interface PricingBundlesProps {
  onOpenCheckout: (variantId?: string, bundleId?: string) => void;
}

export function PricingBundles({ onOpenCheckout }: PricingBundlesProps) {
  const [cepInput, setCepInput] = useState('');
  const [shippingResult, setShippingResult] = useState<{
    calculated: boolean;
    city?: string;
    days?: string;
  } | null>(null);
  const [isCalculatingCep, setIsCalculatingCep] = useState(false);

  const handleCalculateCep = (e: FormEvent) => {
    e.preventDefault();
    if (cepInput.trim().length < 5) return;
    setIsCalculatingCep(true);
    setTimeout(() => {
      setIsCalculatingCep(false);
      setShippingResult({
        calculated: true,
        city: 'Região Identificada',
        days: '2 a 5 dias úteis',
      });
    }, 600);
  };

  return (
    <section id="pricing" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-[#ff0000]/30">
      
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-0 pointer-events-none opacity-[0.03] select-none">
        <span className="text-[18rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
          BUNDLES
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
            <div className="w-2 h-2 bg-[#ff0000] rotate-45" />
            <span>Condição Exclusiva de Lote</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white font-['Chakra_Petch']">
            ESCOLHA SEU <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>ARSENAL</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Aproveite até 47% de desconto com frete grátis e parcelamento em até 12x sem juros.
          </p>
        </div>

        {/* 3 Pricing Bundle Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRODUCT_BUNDLES.map((bundle) => {
            const isPopular = bundle.popular;

            return (
              <div
                key={bundle.id}
                className={`relative flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-[#141414] border-2 border-[#ff0000] shadow-2xl shadow-red-950 lg:-translate-y-3'
                    : 'bg-[#121212] border border-white/10 hover:border-white/30'
                } p-6 sm:p-8`}
              >
                {/* Popular Ribbon */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff0000] text-white text-[11px] font-black px-4 py-1 uppercase tracking-widest shadow-xl flex items-center gap-1.5 font-['Chakra_Petch'] italic">
                    <Sparkles className="w-3.5 h-3.5 fill-white" />
                    <span>MAIS ESCOLHIDO</span>
                  </div>
                )}

                <div className="space-y-6">
                  
                  {/* Header Title & Subtitle */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-mono text-[#ff0000] font-bold tracking-widest uppercase bg-black px-2 py-0.5 border border-[#ff0000]/30 inline-block">
                      {bundle.savings}
                    </span>
                    <h3 className="text-2xl font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                      {bundle.title}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {bundle.subtitle}
                    </p>
                  </div>

                  {/* Price Box */}
                  <div className="p-4 bg-black border border-white/10 space-y-1 font-mono">
                    <div className="text-xs text-gray-500 line-through">
                      De R$ {bundle.originalPrice.toFixed(2).replace('.', ',')}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-gray-400 font-bold">Por</span>
                      <span className="text-3xl sm:text-4xl font-black text-white font-['Chakra_Petch']">
                        R$ {bundle.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                    <div className="text-xs text-[#ff0000] font-sans font-bold">
                      ou {bundle.installments}
                    </div>
                    <div className="text-[11px] text-gray-300 font-sans pt-1">
                      ⚡ <strong>5% OFF no PIX:</strong> R$ {(bundle.price * 0.95).toFixed(2).replace('.', ',')}
                    </div>
                  </div>

                  {/* Included Items Checklist */}
                  <div className="space-y-3">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider font-bold">
                      Itens Inclusos no Kit:
                    </span>
                    <ul className="space-y-2.5">
                      {bundle.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                          <Check className="w-4 h-4 text-[#ff0000] shrink-0 mt-0.5 stroke-[3]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Card CTA Action */}
                <div className="pt-8 mt-6 border-t border-white/10 space-y-3">
                  <button
                    onClick={() => onOpenCheckout(undefined, bundle.id)}
                    id={`buy-bundle-${bundle.id}`}
                    className={`w-full py-4 px-6 font-black uppercase italic tracking-widest text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      isPopular
                        ? 'bg-[#ff0000] hover:bg-white hover:text-black text-white shadow-xl shadow-red-950'
                        : 'bg-black hover:bg-[#ff0000] text-white border border-white/20 hover:border-[#ff0000]'
                    }`}
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>GARANTIR ESTE KIT</span>
                  </button>

                  <div className="flex items-center justify-center gap-3 text-[11px] text-gray-400 font-mono">
                    <span className="flex items-center gap-1 text-[#ff0000] font-bold">
                      <Truck className="w-3.5 h-3.5" /> FRETE GRÁTIS
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-gray-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-white" /> 2 ANOS GARANTIA
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Shipping Simulator Bar */}
        <div className="mt-14 bg-[#121212] border-l-4 border-[#ff0000] border-y border-r border-white/10 p-6 max-w-2xl mx-auto shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left w-full sm:w-auto">
              <div className="w-10 h-10 bg-[#ff0000] flex items-center justify-center text-white shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black italic uppercase text-white font-['Chakra_Petch']">Simulador de Frete Expresso</h4>
                <p className="text-xs text-gray-400 font-mono">Calcule o prazo de entrega para o seu CEP</p>
              </div>
            </div>

            <form onSubmit={handleCalculateCep} className="flex gap-2 w-full sm:w-auto">
              <input
                type="text"
                placeholder="00000-000"
                maxLength={9}
                value={cepInput}
                onChange={(e) => setCepInput(e.target.value)}
                className="bg-black border border-white/20 px-3 py-2 text-xs text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-[#ff0000] w-full sm:w-32"
              />
              <button
                type="submit"
                id="calc-cep-btn"
                disabled={isCalculatingCep}
                className="bg-[#ff0000] hover:bg-white hover:text-black text-white font-black uppercase italic tracking-wider px-4 py-2 text-xs transition-colors shrink-0 cursor-pointer disabled:opacity-50"
              >
                {isCalculatingCep ? 'CALCULANDO...' : 'CONSULTAR'}
              </button>
            </form>
          </div>

          {shippingResult && (
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white font-mono">
              <span className="flex items-center gap-1.5 text-gray-300">
                <MapPin className="w-4 h-4 text-[#ff0000]" />
                Prazo estimado para o seu endereço: <strong className="text-white">{shippingResult.days}</strong>
              </span>
              <span className="font-black text-[#ff0000] bg-black px-2 py-0.5 border border-[#ff0000]/40">
                FRETE GRÁTIS (R$ 0,00)
              </span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
