import { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';
import { FAQS } from '../data/productData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#0a0a0a] relative border-t border-white/10 overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute top-1/2 right-0 pointer-events-none opacity-[0.03] select-none">
        <span className="text-[18rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
          FAQ
        </span>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
            <div className="w-2 h-2 bg-[#ff0000] rotate-45" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white font-['Chakra_Petch']">
            PERGUNTAS <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>FREQUENTES</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Tudo o que você precisa saber antes de equipar o seu Redragon H25 Pro.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`bg-[#121212] border-l-4 transition-all shadow-xl ${
                  isOpen
                    ? 'border-[#ff0000] border-y border-r border-[#ff0000]/30'
                    : 'border-white/20 border-y border-r border-white/10 hover:border-white/40'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  id={`faq-toggle-${faq.id}`}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-black italic uppercase text-sm sm:text-base text-white font-['Chakra_Petch'] tracking-wide">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 bg-black border border-white/15 flex items-center justify-center text-gray-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#ff0000] text-white border-[#ff0000]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/10 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-14 p-6 bg-[#121212] border-l-4 border-[#ff0000] border-y border-r border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
          <div className="text-left space-y-1">
            <h4 className="text-base font-black italic uppercase text-white font-['Chakra_Petch']">Ainda tem dúvidas técnicas?</h4>
            <p className="text-xs text-gray-400 font-mono">Nossa equipe de especialistas gamers está online agora no WhatsApp.</p>
          </div>
          <a
            href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20tirar%20uma%20dúvida%20sobre%20o%20Redragon%20H25%20Pro"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#ff0000] hover:bg-white hover:text-black text-white font-black uppercase italic tracking-wider px-6 py-3 text-xs sm:text-sm flex items-center gap-2 transition-all shrink-0 font-['Chakra_Petch']"
          >
            <MessageCircle className="w-4 h-4" />
            <span>FALAR NO WHATSAPP</span>
          </a>
        </div>

      </div>
    </section>
  );
}
