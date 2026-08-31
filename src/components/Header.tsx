import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  onOpenCheckout: () => void;
}

export function Header({ onOpenCheckout }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Visão Geral', href: '#hero' },
    { label: 'Áudio 7.1', href: '#sound-demo' },
    { label: 'Engenharia', href: '#features' },
    { label: 'Especificações', href: '#specs' },
    { label: 'Avaliações', href: '#reviews' },
    { label: 'Kits & FAQ', href: '#faq' },
  ];

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#ff0000]/30 py-3 shadow-2xl shadow-black/80'
          : 'bg-[#0a0a0a]/80 backdrop-blur-sm border-b border-white/10 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo with 45 deg Diamond */}
        <a href="#hero" className="flex items-center gap-3 group cursor-pointer" id="header-logo">
          <div className="w-7 h-7 bg-[#ff0000] rotate-45 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:rotate-90 transition-transform duration-300">
            <span className="-rotate-45 font-black text-black text-xs font-['Chakra_Petch']">R</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-black text-xl sm:text-2xl tracking-widest text-[#ff0000] uppercase font-['Chakra_Petch']">
                REDRAGON
              </span>
              <span className="text-[10px] px-1.5 py-0.2 bg-[#ff0000]/20 text-[#ff0000] font-black border border-[#ff0000]/40 tracking-wider">
                H25 PRO
              </span>
            </div>
          </div>
        </a>

        {/* Desktop Nav with Wide Tracking */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-bold tracking-[0.25em] uppercase text-[#f0f0f0]/70">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#ff0000] transition-colors duration-200 py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#ff0000] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA & Cart Actions */}
        <div className="hidden sm:flex items-center gap-5">
          <div className="text-right hidden xl:block">
            <div className="text-[10px] text-gray-500 line-through uppercase tracking-wider">De R$ 599,90</div>
            <div className="text-sm font-black text-white font-mono leading-tight flex items-center gap-1 justify-end">
              <span className="text-[#ff0000]">R$ 349,90</span>
            </div>
          </div>

          <button
            onClick={onOpenCheckout}
            id="header-buy-button"
            className="flex items-center gap-2 bg-[#ff0000] text-white hover:bg-white hover:text-black font-black uppercase italic tracking-widest px-6 py-2.5 text-xs shadow-lg shadow-red-600/30 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>COMPRAR AGORA</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenCheckout}
            id="mobile-cart-btn"
            className="p-2 bg-[#ff0000] text-white hover:bg-white hover:text-black"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="p-2 text-gray-400 hover:text-[#ff0000] focus:outline-none"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0a] border-b border-[#ff0000]/40 px-4 pt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#f0f0f0]/80 hover:text-[#ff0000] hover:bg-white/5 px-3 py-2 text-xs uppercase font-bold tracking-[0.2em] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <div className="flex justify-between items-center px-1 text-xs">
              <span className="text-gray-400 uppercase tracking-wider">Preço Promocional:</span>
              <span className="font-black text-[#ff0000] font-mono">R$ 349,90 (12x R$ 34,99)</span>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCheckout();
              }}
              className="w-full bg-[#ff0000] text-white hover:bg-white hover:text-black font-black uppercase italic tracking-widest py-3 shadow-md shadow-red-700/40 flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              GARANTIR O MEU AGORA
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
