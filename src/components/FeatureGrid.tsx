import { Volume2, Mic, Shield, Cpu, Gamepad2, Feather, Check } from 'lucide-react';
import { PRODUCT_IMAGES } from '../data/productData';

export function FeatureGrid() {
  return (
    <section id="features" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute top-1/3 left-0 pointer-events-none opacity-[0.03] select-none">
        <span className="text-[18rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
          TECH
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
            <div className="w-2 h-2 bg-[#ff0000] rotate-45" />
            <span>Engenharia & Performance E-Sports</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white font-['Chakra_Petch']">
            FEITO PARA A <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>VITÓRIA</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Esqueça fones frágeis com som abafado. O Redragon H25 Pro combina componentes de nível audiófilo com a robustez e ergonomia que o cenário competitivo exige.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: 53mm Drivers (Large Column) */}
          <div className="lg:col-span-2 bg-[#121212] p-6 sm:p-10 border-l-4 border-[#ff0000] border-y border-r border-white/10 hover:border-white/30 transition-all group flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#ff0000]/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-5">
              <div className="w-12 h-12 rotate-45 bg-[#ff0000] flex items-center justify-center text-white shadow-lg shadow-red-950 group-hover:rotate-0 transition-transform">
                <Volume2 className="w-6 h-6 -rotate-45 group-hover:rotate-0 transition-transform text-black" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                Drivers de Neodímio 53mm de Alta Definição
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                Enquanto headsets comuns usam drivers pequenos de 40mm, o H25 Pro conta com diafragmas maciços de 53mm calibrados acusticamente. Graves viscerais de 20Hz e agudos cristalinos sem qualquer distorção harmônica (THD &lt; 0.5%).
              </p>

              <div className="grid grid-cols-3 gap-4 pt-3">
                <div className="bg-black p-3.5 border border-white/10">
                  <div className="text-[11px] text-gray-500 font-mono uppercase tracking-wider">Tamanho</div>
                  <div className="text-lg font-black text-white font-['Chakra_Petch']">53mm</div>
                </div>
                <div className="bg-black p-3.5 border border-white/10">
                  <div className="text-[11px] text-gray-500 font-mono uppercase tracking-wider">Resposta</div>
                  <div className="text-lg font-black text-[#ff0000] font-['Chakra_Petch']">20Hz - 20kHz</div>
                </div>
                <div className="bg-black p-3.5 border border-white/10">
                  <div className="text-[11px] text-gray-500 font-mono uppercase tracking-wider">Impedância</div>
                  <div className="text-lg font-black text-white font-['Chakra_Petch']">64Ω ± 15%</div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-[#ff0000] font-mono font-bold tracking-wider uppercase">
              <Check className="w-4 h-4" />
              <span>Maior palco acústico para localização precisa de passos a longa distância</span>
            </div>
          </div>

          {/* Card 2: ClearVoice AI Noise Cancelling Mic */}
          <div className="bg-[#121212] p-6 sm:p-8 border border-white/10 hover:border-[#ff0000]/50 transition-all group flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-[#ff0000] group-hover:bg-[#ff0000] group-hover:text-black transition-all">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                Microfone ClearVoice™ IA Destacável
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Filtro acústico inteligente que elimina barulhos de cliques de teclado mecânico, ventiladores e ruídos de fundo. Sua voz chega limpa e potente para o squad no Discord.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs text-gray-400 font-mono">
              <div className="flex items-center gap-2 text-white">
                <div className="w-1.5 h-1.5 bg-[#ff0000] rotate-45" />
                <span>Haste 100% flexível e removível</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-1.5 h-1.5 bg-[#ff0000] rotate-45" />
                <span>Botão de Mute físico instantâneo</span>
              </div>
            </div>
          </div>

          {/* Card 3: Memory Foam Cooling Gel (Image highlight) */}
          <div className="bg-[#121212] p-6 sm:p-8 border border-white/10 hover:border-[#ff0000]/50 transition-all group flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-[#ff0000] group-hover:bg-[#ff0000] group-hover:text-black transition-all">
                <Feather className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                Almofadas com Gel Térmico & Memory Foam
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Revestimento híbrido de tecido respirável nas laterais e couro sintético ultra-suave. A camada de gel dissipa o calor acumulado mesmo em maratonas de mais de 10 horas seguidas.
              </p>
            </div>

            <div className="mt-4 overflow-hidden border border-white/15 aspect-video bg-black">
              <img
                src={PRODUCT_IMAGES.detail}
                alt="Detalhe almofadas Redragon H25 Pro"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Card 4: Aircraft Aluminum Frame */}
          <div className="bg-[#121212] p-6 sm:p-8 border border-white/10 hover:border-[#ff0000]/50 transition-all group flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-[#ff0000] group-hover:bg-[#ff0000] group-hover:text-black transition-all">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                Arco em Alumínio Aeroespacial Escovado
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Adeus aos arcos de plástico que quebram com facilidade. Estrutura reforçada em liga de alumínio que suporta torções extremas e uso diário pesado, pesando apenas 285 gramas.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#ff0000] font-mono font-bold uppercase tracking-wider">
              ✓ Testado contra 50.000 flexões de arco
            </div>
          </div>

          {/* Card 5: Universal Multiplatform Connectivity */}
          <div className="bg-[#121212] p-6 sm:p-8 border border-white/10 hover:border-[#ff0000]/50 transition-all group flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-[#ff0000] group-hover:bg-[#ff0000] group-hover:text-black transition-all">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                Conectividade Total Multiplataforma
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Compatibilidade plug-and-play imediata. Use no PC Gamer via placa USB 7.1 ou conecte diretamente no controle do PS5, Xbox Series X/S, Nintendo Switch e Celulares via cabo P3 banhado a ouro.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2 text-[11px] font-mono text-gray-300">
              <span className="px-2.5 py-1 bg-black border border-white/15">PC / Mac</span>
              <span className="px-2.5 py-1 bg-black border border-white/15">PS5 / PS4</span>
              <span className="px-2.5 py-1 bg-black border border-white/15">Xbox Series</span>
              <span className="px-2.5 py-1 bg-black border border-white/15">Switch</span>
              <span className="px-2.5 py-1 bg-black border border-white/15">Mobile</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
