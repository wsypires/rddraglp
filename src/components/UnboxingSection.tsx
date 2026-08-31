import { Package, Gift } from 'lucide-react';
import { PRODUCT_IMAGES } from '../data/productData';

export function UnboxingSection() {
  const boxItems = [
    {
      title: '1x Headset Gamer Redragon H25 Pro',
      desc: 'Com arco em alumínio aeroespacial e drivers neodímio 53mm.',
      tag: 'Principal',
    },
    {
      title: '1x Microfone Destacável ClearVoice™ IA',
      desc: 'Haste flexível com filtro de ruídos e indicador LED.',
      tag: 'Incluso',
    },
    {
      title: '1x Placa de Som USB DSP 7.1 Virtual',
      desc: 'Processador digital 24-bit com botões de volume e EQ.',
      tag: 'Incluso',
    },
    {
      title: '1x Cabo P3 (3.5mm) Banhado a Ouro (1.8m)',
      desc: 'Revestimento trançado reforçado contra dobras e nós.',
      tag: 'Incluso',
    },
    {
      title: '1x Adaptador Splitter Y (P3 para 2x P2)',
      desc: 'Compatibilidade com gabinetes de PC com entradas separadas.',
      tag: 'Incluso',
    },
    {
      title: '1x Bag Protetora de Veludo Redragon',
      desc: 'Estojo macio para transportar em viagens e campeonatos.',
      tag: 'Bônus VIP',
    },
    {
      title: '1x Pack de Adesivos Holográficos + Manual',
      desc: 'Certificado de garantia oficial nacional de 2 anos.',
      tag: 'Bônus VIP',
    },
  ];

  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-white/10">
      {/* Watermark */}
      <div className="absolute top-1/2 left-0 pointer-events-none opacity-[0.03] select-none">
        <span className="text-[18rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
          UNBOX
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with setup lifestyle */}
          <div className="lg:col-span-5 relative">
            <div className="relative border-l-4 border-[#ff0000] border-y border-r border-white/15 bg-black shadow-2xl overflow-hidden">
              <img
                src={PRODUCT_IMAGES.lifestyle}
                alt="Setup gamer com Redragon H25 Pro"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6">
                <div className="flex items-center gap-2 text-[#ff0000] font-mono text-xs font-bold uppercase mb-1">
                  <Gift className="w-4 h-4 text-[#ff0000]" />
                  <span>Unboxing Completo</span>
                </div>
                <div className="text-lg font-black italic uppercase text-white font-['Chakra_Petch']">
                  Pronto para a batalha assim que abrir a caixa.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Items List */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
                <div className="w-2 h-2 bg-[#ff0000] rotate-45" />
                <span>Conteúdo do Pacote</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black italic uppercase tracking-tighter text-white font-['Chakra_Petch']">
                O QUE VEM NA <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>CAIXA</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Nenhum acessório vendido separadamente. O Redragon H25 Pro vem acompanhado de todos os cabos, placa DSP e estojo exclusivo.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              {boxItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start sm:items-center justify-between p-3.5 bg-[#121212] border-l-2 border-[#ff0000] border-y border-r border-white/10 hover:border-white/30 transition-all gap-4 shadow-md"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <div className="w-7 h-7 bg-[#ff0000] text-white flex items-center justify-center shrink-0 text-xs font-bold font-mono">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 text-[10px] px-2.5 py-1 font-mono font-bold uppercase tracking-wider ${
                      item.tag === 'Bônus VIP'
                        ? 'bg-[#ff0000] text-white'
                        : 'bg-black text-gray-300 border border-white/20'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
