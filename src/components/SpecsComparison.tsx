import { useState } from 'react';
import { Check, Sliders, Award } from 'lucide-react';
import { COMPARISON_DATA, TECHNICAL_SPECS } from '../data/productData';

export function SpecsComparison() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todas as Especificações' },
    { id: 'Drivers de Áudio', label: 'Áudio & Drivers' },
    { id: 'Microfone', label: 'Microfone' },
    { id: 'Estrutura & Conforto', label: 'Estrutura & Peso' },
    { id: 'Conectividade', label: 'Conectividade' },
  ];

  const filteredSpecs = selectedCategory === 'all'
    ? TECHNICAL_SPECS
    : TECHNICAL_SPECS.filter(s => s.category === selectedCategory);

  return (
    <section id="specs" className="py-24 bg-[#080808] relative border-t border-white/10 overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-1/2 right-0 pointer-events-none opacity-[0.03] select-none">
        <span className="text-[18rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
          SPECS
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
            <div className="w-2 h-2 bg-[#ff0000] rotate-45" />
            <span>Comparativo Técnico & Benchmark</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white font-['Chakra_Petch']">
            BENCHMARK <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>SUPERIOR</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Compare frente a frente as especificações do Redragon H25 Pro com headsets convencionais do mercado na mesma faixa de preço.
          </p>
        </div>

        {/* Side by side comparison table */}
        <div className="mb-16 overflow-x-auto">
          <div className="min-w-[650px] bg-[#121212] border-l-4 border-[#ff0000] border-y border-r border-white/10 p-1 shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-black/60">
                  <th className="p-4 sm:p-5 text-xs font-black uppercase tracking-wider text-gray-400 w-2/5 font-mono">
                    Recurso / Diferencial
                  </th>
                  <th className="p-4 sm:p-5 text-sm font-black text-white bg-[#ff0000]/20 border-x border-[#ff0000]/40 text-center w-1/3">
                    <div className="text-[#ff0000] text-[11px] font-mono font-bold uppercase tracking-widest">Nosso Equipamento</div>
                    <div className="text-base sm:text-xl font-['Chakra_Petch'] font-black uppercase italic text-white tracking-wider">Redragon H25 Pro</div>
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-gray-400 text-center w-1/4 font-mono">
                    Concorrentes Médios (R$ 500+)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                {COMPARISON_DATA.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-gray-300 font-['Chakra_Petch'] text-sm tracking-wide">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 bg-[#ff0000]/10 border-x border-[#ff0000]/30 text-center font-bold text-white">
                      <div className="flex items-center justify-center gap-2">
                        <Check className="w-4 h-4 text-[#ff0000] shrink-0 stroke-[3]" />
                        <span className="text-white font-mono">{row.redragon}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-center text-gray-400 font-mono">
                      <span>{row.competitorA}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Spec Sheet */}
        <div className="bg-[#121212] border border-white/10 p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <h3 className="text-xl sm:text-2xl font-black italic uppercase text-white font-['Chakra_Petch'] flex items-center gap-2">
                <Sliders className="w-5 h-5 text-[#ff0000]" />
                Ficha Técnica Detalhada
              </h3>
              <p className="text-xs text-gray-400 mt-1 font-mono">Todas as especificações eletroacústicas de fábrica</p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  id={`spec-filter-${cat.id}`}
                  className={`px-3.5 py-2 text-xs font-black uppercase italic tracking-wider transition-all cursor-pointer font-['Chakra_Petch'] ${
                    selectedCategory === cat.id
                      ? 'bg-[#ff0000] text-white shadow-md shadow-red-950'
                      : 'bg-black text-gray-400 border border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            {filteredSpecs.map((spec, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-black border border-white/10 gap-1 sm:gap-4 hover:border-[#ff0000]/40 transition-colors"
              >
                <span className="text-xs font-mono uppercase tracking-wider text-gray-400">{spec.label}</span>
                <span className="text-xs sm:text-sm font-bold text-white sm:text-right font-mono text-[#ff0000]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
