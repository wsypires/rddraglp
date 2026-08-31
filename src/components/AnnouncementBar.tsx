import { useState, useEffect } from 'react';
import { Flame, Clock, Truck, ShieldCheck } from 'lucide-react';

interface AnnouncementBarProps {
  onOpenCheckout: () => void;
}

export function AnnouncementBar({ onOpenCheckout }: AnnouncementBarProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 37, seconds: 48 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNum = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="bg-[#050505] text-white text-xs sm:text-sm py-2.5 px-4 border-b border-[#ff0000]/30 relative z-40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 font-medium mx-auto lg:mx-0">
          <div className="w-2 h-2 bg-[#ff0000] rotate-45 animate-pulse" />
          <span className="font-bold text-[#ff0000] tracking-[0.2em] uppercase font-['Chakra_Petch'] text-xs">OFERTA LIMITADA</span>
          <span className="text-gray-300">| 42% OFF + Frete Expresso Grátis para todo o Brasil</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="hidden sm:flex items-center gap-1.5 text-gray-300">
            <ShieldCheck className="w-3.5 h-3.5 text-[#ff0000]" /> 2 Anos de Garantia Oficial
          </span>
        </div>

        <div className="flex items-center gap-4 mx-auto lg:mx-0">
          <div className="flex items-center gap-2 font-mono text-xs bg-black px-3 py-1 border border-[#ff0000]/40">
            <Clock className="w-3.5 h-3.5 text-[#ff0000]" />
            <span className="text-gray-400 uppercase text-[10px] tracking-wider">EXPIRA EM:</span>
            <span className="font-bold text-white tracking-widest">
              {formatNum(timeLeft.hours)}:{formatNum(timeLeft.minutes)}:{formatNum(timeLeft.seconds)}
            </span>
          </div>

          <button
            onClick={onOpenCheckout}
            id="announcement-cta-btn"
            className="hidden md:inline-flex items-center gap-1 bg-[#ff0000] hover:bg-white hover:text-black text-white font-black uppercase italic tracking-widest px-4 py-1.5 text-xs transition-all duration-200 cursor-pointer"
          >
            Garantir Desconto
          </button>
        </div>
      </div>
    </div>
  );
}
