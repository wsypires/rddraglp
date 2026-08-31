import { ShieldCheck, RotateCcw, Award, Lock, Headphones } from 'lucide-react';

export function GuaranteeBanner() {
  return (
    <section className="py-20 bg-[#080808] relative border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#121212] border-l-4 border-[#ff0000] border-y border-r border-white/10 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Background Watermark */}
          <div className="absolute top-0 right-0 pointer-events-none opacity-[0.03] select-none">
            <span className="text-[14rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
              SHIELD
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Guarantee Seal Visual */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center space-y-3 border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
              <div className="w-24 h-24 rotate-45 bg-[#ff0000] flex items-center justify-center shadow-xl shadow-red-950">
                <div className="w-20 h-20 bg-black flex flex-col items-center justify-center text-white border border-[#ff0000]/40 -rotate-45">
                  <ShieldCheck className="w-7 h-7 text-[#ff0000]" />
                  <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-gray-300">
                    GARANTIA
                  </span>
                  <span className="text-sm font-black text-white font-['Chakra_Petch']">
                    2 ANOS
                  </span>
                </div>
              </div>

              <div className="space-y-1 pt-2">
                <div className="text-base font-black italic uppercase text-white font-['Chakra_Petch']">
                  Garantia Oficial Redragon Brasil
                </div>
                <div className="text-xs text-gray-400 font-mono">
                  RMA e suporte técnico direto de fábrica
                </div>
              </div>
            </div>

            {/* Risk-Free Trial Copy */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
                <RotateCcw className="w-4 h-4 text-[#ff0000]" />
                <span>Desafio 30 Dias Sem Riscos</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black italic uppercase text-white font-['Chakra_Petch'] leading-tight">
                Teste por 30 dias. Se não for o melhor fone, <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>devolvemos 100%</span>
              </h3>

              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Temos tanta certeza da precisão acústica dos drivers de 53mm e do conforto do gel térmico que oferecemos garantia incondicional de 30 dias. Se você não se apaixonar pela qualidade, estornamos cada centavo sem burocracia.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-gray-300 font-mono">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#ff0000]" />
                  <span>Criptografia 256-bit</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#ff0000]" />
                  <span>100% Original Redragon</span>
                </div>
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-[#ff0000]" />
                  <span>Suporte Gamer VIP</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
