import { ShieldCheck, Lock, Award } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#ff0000]/30 pt-16 pb-12 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#ff0000] flex items-center justify-center text-white font-extrabold text-base font-['Chakra_Petch']">
                R
              </div>
              <span className="font-black italic text-lg tracking-wider text-white uppercase font-['Chakra_Petch']">
                REDRAGON BRASIL
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed text-xs">
              Equipamentos de alta performance desenvolvidos com engenharia de ponta para gamers, streamers e atletas de eSports.
            </p>
            <div className="text-[11px] text-gray-500 font-mono">
              Redragon H25 Pro • Todos os direitos reservados.
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-black italic text-white text-xs uppercase tracking-widest font-['Chakra_Petch']">
              Navegação Rápida
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li><a href="#hero" className="hover:text-[#ff0000] transition-colors">INÍCIO & OFERTA</a></li>
              <li><a href="#sound-demo" className="hover:text-[#ff0000] transition-colors">TESTE DE ÁUDIO 7.1</a></li>
              <li><a href="#features" className="hover:text-[#ff0000] transition-colors">DRIVERS & ENGENHARIA</a></li>
              <li><a href="#specs" className="hover:text-[#ff0000] transition-colors">FICHA TÉCNICA</a></li>
              <li><a href="#reviews" className="hover:text-[#ff0000] transition-colors">AVALIAÇÕES</a></li>
              <li><a href="#faq" className="hover:text-[#ff0000] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Col 3: Warranty & Support */}
          <div className="space-y-3">
            <h4 className="font-black italic text-white text-xs uppercase tracking-widest font-['Chakra_Petch']">
              Atendimento & Suporte
            </h4>
            <ul className="space-y-2 text-xs font-mono text-gray-400">
              <li>Seg. a Sex. das 09h às 18h</li>
              <li>suporte@redragon.com.br</li>
              <li>WhatsApp: (11) 99999-9999</li>
              <li>Garantia: 24 Meses com RMA ágil</li>
              <li>Troca: 30 dias incondicional</li>
            </ul>
          </div>

          {/* Col 4: Trust Seals & Security */}
          <div className="space-y-3">
            <h4 className="font-black italic text-white text-xs uppercase tracking-widest font-['Chakra_Petch']">
              Segurança & Garantia
            </h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2 text-white bg-black p-2.5 border border-white/10">
                <Lock className="w-4 h-4 text-[#ff0000]" />
                <span>SSL CRIPTOGRAFIA 256-BIT</span>
              </div>
              <div className="flex items-center gap-2 text-white bg-black p-2.5 border border-white/10">
                <Award className="w-4 h-4 text-[#ff0000]" />
                <span>DISTRIBUIDOR OFICIAL</span>
              </div>
              <div className="flex items-center gap-2 text-white bg-black p-2.5 border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#ff0000]" />
                <span>24 MESES DE GARANTIA</span>
              </div>
            </div>
          </div>

        </div>

        {/* Payment Methods Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-mono">
          <div className="flex items-center flex-wrap gap-2 justify-center sm:justify-start">
            <span className="uppercase text-gray-400 font-bold">PAGAMENTO:</span>
            <span className="px-2 py-0.5 bg-black border border-[#ff0000]/40 text-[#ff0000] font-bold">PIX (5% OFF)</span>
            <span className="px-2 py-0.5 bg-black border border-white/10 text-white">VISA</span>
            <span className="px-2 py-0.5 bg-black border border-white/10 text-white">MASTERCARD</span>
            <span className="px-2 py-0.5 bg-black border border-white/10 text-white">ELO</span>
            <span className="px-2 py-0.5 bg-black border border-white/10 text-white">BOLETO</span>
          </div>

          <div className="text-center sm:text-right text-gray-500">
            CNPJ: 00.000.000/0001-00 • Redragon Gaming Gear Brasil
          </div>
        </div>

      </div>
    </footer>
  );
}
