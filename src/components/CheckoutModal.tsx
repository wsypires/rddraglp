import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2, ShieldCheck, Lock, Zap, ArrowRight, QrCode, CreditCard, FileText, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRODUCT_VARIANTS, PRODUCT_BUNDLES } from '../data/productData';
import { ProductVariant, ProductBundle } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialVariantId?: string;
  initialBundleId?: string;
}

export function CheckoutModal({
  isOpen,
  onClose,
  initialVariantId,
  initialBundleId,
}: CheckoutModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    PRODUCT_VARIANTS.find((v) => v.id === initialVariantId) || PRODUCT_VARIANTS[0]
  );
  const [selectedBundle, setSelectedBundle] = useState<ProductBundle>(
    PRODUCT_BUNDLES.find((b) => b.id === initialBundleId) || PRODUCT_BUNDLES[0]
  );

  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit' | 'boleto'>('pix');
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percent
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [copiedPix, setCopiedPix] = useState(false);

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCep, setCustomerCep] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [installments, setInstallments] = useState('1');
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    if (initialVariantId) {
      const v = PRODUCT_VARIANTS.find((x) => x.id === initialVariantId);
      if (v) setSelectedVariant(v);
    }
    if (initialBundleId) {
      const b = PRODUCT_BUNDLES.find((x) => x.id === initialBundleId);
      if (b) setSelectedBundle(b);
    }
  }, [initialVariantId, initialBundleId]);

  if (!isOpen) return null;

  // Calculation
  const basePrice = selectedBundle.price;
  const couponMultiplier = 1 - appliedDiscount / 100;
  const priceAfterCoupon = basePrice * couponMultiplier;
  const pixDiscountMultiplier = paymentMethod === 'pix' ? 0.95 : 1;
  const finalPrice = priceAfterCoupon * pixDiscountMultiplier;

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    const clean = couponCode.trim().toUpperCase();
    if (clean === 'GAMER10' || clean === 'REDRAGON10') {
      setAppliedDiscount(10);
      setCouponSuccess('Cupom GAMER10 aplicado! 10% de desconto extra.');
    } else if (clean === 'PRIMEIRRACOMPRA' || clean === 'VIP5') {
      setAppliedDiscount(5);
      setCouponSuccess('Cupom aplicado! 5% de desconto extra.');
    } else {
      setCouponError('Cupom inválido ou expirado. Tente o código GAMER10');
    }
  };

  const handleProceedToPayment = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerPhone) {
      alert('Por favor, preencha os dados de contato para entrega.');
      return;
    }
    setStep('payment');
  };

  const handleCompleteOrder = () => {
    const generatedOrder = `RD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedOrder);
    setStep('success');

    // Trigger confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#dc2626', '#ef4444', '#f59e0b', '#10b981'],
      });
    } catch {
      // ignore
    }
  };

  const simulatedPixCode = `00020126580014br.gov.bcb.pix0136redragon-brasil-h25pro-checkout520400005303986540${finalPrice.toFixed(2)}5802BR5925REDRAGON BRASIL OFICIAL6009SAO PAULO62070503***6304E8A2`;

  const handleCopyPix = () => {
    navigator.clipboard?.writeText(simulatedPixCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl bg-[#0e0e0e] border-l-4 border-[#ff0000] border-y border-r border-white/15 shadow-2xl overflow-hidden my-8">
        
        {/* Modal Top Bar */}
        <div className="bg-black px-6 py-4 flex items-center justify-between border-b border-[#ff0000]/40">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-[#ff0000] rotate-45 animate-pulse" />
            <span className="text-sm sm:text-base font-black italic text-white font-['Chakra_Petch'] uppercase tracking-wider">
              {step === 'success' ? 'PEDIDO CONFIRMADO COM SUCESSO' : 'CHECKOUT SEGURO • REDRAGON H25 PRO'}
            </span>
          </div>
          <button
            onClick={onClose}
            id="close-checkout-modal"
            className="text-gray-400 hover:text-white p-1 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Indicators (if not success) */}
        {step !== 'success' && (
          <div className="bg-black px-6 py-3 border-b border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
            <div className={`flex items-center gap-2 ${step === 'details' ? 'text-[#ff0000] font-black' : 'text-white'}`}>
              <span className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold ${step === 'details' ? 'bg-[#ff0000] text-white' : 'bg-white/10 text-white'}`}>1</span>
              <span className="uppercase tracking-wider">Dados & Pacote</span>
            </div>
            <div className="w-8 sm:w-16 h-[1px] bg-white/15" />
            <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#ff0000] font-black' : ''}`}>
              <span className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold ${step === 'payment' ? 'bg-[#ff0000] text-white' : 'bg-white/10 text-gray-400'}`}>2</span>
              <span className="uppercase tracking-wider">Pagamento Seguro</span>
            </div>
            <div className="w-8 sm:w-16 h-[1px] bg-white/15" />
            <div className="flex items-center gap-2 text-gray-600">
              <span className="w-5 h-5 bg-white/5 flex items-center justify-center text-[10px]">3</span>
              <span className="uppercase tracking-wider">Confirmação</span>
            </div>
          </div>
        )}

        {/* Step 1: Customer Details & Configuration */}
        {step === 'details' && (
          <form onSubmit={handleProceedToPayment} className="p-6 sm:p-8 space-y-6">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Variant & Bundle Selector */}
              <div className="lg:col-span-6 space-y-5">
                
                {/* Variant Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-[#ff0000] font-bold block tracking-wider">
                    1. Escolha a Edição do Headset:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PRODUCT_VARIANTS.map((v) => (
                      <button
                        type="button"
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={`p-2.5 border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                          selectedVariant.id === v.id
                            ? 'border-[#ff0000] bg-black text-white shadow-md'
                            : 'border-white/10 bg-black/40 text-gray-400 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="w-3.5 h-3.5 border border-white/30"
                            style={{ backgroundColor: v.accentHex }}
                          />
                          <span className="text-[10px] text-[#ff0000] font-mono font-bold">
                            {v.stockCount} un.
                          </span>
                        </div>
                        <span className="text-xs font-black italic uppercase font-['Chakra_Petch'] leading-tight mt-1 text-white">
                          {v.name.replace('Redragon H25 Pro - ', '')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bundle Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-[#ff0000] font-bold block tracking-wider">
                    2. Escolha o Pacote / Oferta:
                  </label>
                  <div className="space-y-2">
                    {PRODUCT_BUNDLES.map((bundle) => (
                      <div
                        key={bundle.id}
                        onClick={() => setSelectedBundle(bundle)}
                        className={`p-3 border cursor-pointer flex items-center justify-between transition-all ${
                          selectedBundle.id === bundle.id
                            ? 'border-[#ff0000] bg-black'
                            : 'border-white/10 bg-black/40 hover:border-white/30'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black italic uppercase text-white font-['Chakra_Petch']">
                              {bundle.title}
                            </span>
                            {bundle.popular && (
                              <span className="text-[9px] px-1.5 py-0.5 bg-[#ff0000] text-white font-mono font-bold uppercase tracking-wider">
                                RECOMENDADO
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-gray-400">{bundle.subtitle}</p>
                        </div>
                        <div className="text-right font-mono shrink-0">
                          <span className="text-xs text-gray-500 line-through block text-[10px]">
                            R$ {bundle.originalPrice.toFixed(2)}
                          </span>
                          <span className="text-sm font-black text-white font-['Chakra_Petch']">
                            R$ {bundle.price.toFixed(2).replace('.', ',')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Summary Box with image */}
                <div className="p-3.5 bg-black border border-white/10 flex items-center gap-3.5">
                  <img
                    src={selectedVariant.image}
                    alt={selectedVariant.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-contain bg-[#191c28] p-1 shrink-0 border border-white/10"
                  />
                  <div className="text-xs space-y-0.5">
                    <div className="font-black italic uppercase text-white font-['Chakra_Petch']">{selectedVariant.name}</div>
                    <div className="text-gray-400 font-mono">Kit: {selectedBundle.title}</div>
                    <div className="text-[#ff0000] font-mono text-[11px] font-bold">
                      ✓ Frete Grátis Expresso + 2 Anos Garantia Inclusa
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Customer Shipping & Coupon Form */}
              <div className="lg:col-span-6 space-y-4">
                
                <div className="space-y-3">
                  <label className="text-xs font-mono uppercase text-[#ff0000] font-bold block tracking-wider">
                    3. Dados para Envio & Nota Fiscal:
                  </label>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Nome Completo do Destinatário *"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      placeholder="Seu Melhor E-mail *"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="WhatsApp / Celular *"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="CEP (00000-000)"
                      value={customerCep}
                      onChange={(e) => setCustomerCep(e.target.value)}
                      className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000]"
                    />
                    <input
                      type="text"
                      placeholder="Endereço e Número"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="sm:col-span-2 w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000]"
                    />
                  </div>
                </div>

                {/* Coupon applicator */}
                <div className="p-3 bg-black border border-white/10 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Cupom (ex: GAMER10)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-black border border-white/20 px-3 py-1.5 text-xs text-white uppercase placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000] font-mono"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="bg-black hover:bg-[#ff0000] border border-white/20 hover:border-[#ff0000] text-white text-xs font-black uppercase italic px-4 py-1.5 transition-colors cursor-pointer font-['Chakra_Petch']"
                    >
                      Aplicar
                    </button>
                  </div>
                  {couponError && <p className="text-[11px] text-[#ff0000] font-mono">{couponError}</p>}
                  {couponSuccess && <p className="text-[11px] text-white font-mono font-bold bg-[#ff0000] px-2 py-0.5">{couponSuccess}</p>}
                </div>

                {/* Order Summary Pricing */}
                <div className="p-4 bg-black border-l-2 border-[#ff0000] border-y border-r border-white/10 space-y-2 font-mono text-xs">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal:</span>
                    <span>R$ {basePrice.toFixed(2).replace('.', ',')}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-[#ff0000]">
                      <span>Desconto Cupom ({appliedDiscount}%):</span>
                      <span>- R$ {(basePrice * (appliedDiscount / 100)).toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white font-bold">
                    <span>Frete Expresso Brasil:</span>
                    <span className="text-[#ff0000]">GRÁTIS (R$ 0,00)</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between items-baseline text-sm">
                    <span className="font-black italic uppercase text-white font-['Chakra_Petch']">Total a Pagar:</span>
                    <span className="text-xl font-black text-white font-['Chakra_Petch']">
                      R$ {priceAfterCoupon.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                {/* Proceed Button */}
                <button
                  type="submit"
                  id="proceed-payment-step-btn"
                  className="w-full bg-[#ff0000] hover:bg-white hover:text-black text-white font-black italic uppercase tracking-widest py-4 px-6 shadow-xl shadow-red-950 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer font-['Chakra_Petch']"
                >
                  <span>IR PARA FORMA DE PAGAMENTO</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>

            </div>

          </form>
        )}

        {/* Step 2: Payment Simulator */}
        {step === 'payment' && (
          <div className="p-6 sm:p-8 space-y-6">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Payment Methods Selection */}
              <div className="lg:col-span-7 space-y-4">
                <label className="text-xs font-mono uppercase text-[#ff0000] font-bold block tracking-wider">
                  Escolha como deseja pagar:
                </label>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`p-3 border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'pix'
                        ? 'border-[#ff0000] bg-black text-white shadow-md'
                        : 'border-white/10 bg-black/40 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-[#ff0000]" />
                    <span className="text-xs font-black uppercase italic font-['Chakra_Petch']">PIX (5% OFF)</span>
                    <span className="text-[10px] text-gray-400 font-mono">Imediato</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('credit')}
                    className={`p-3 border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'credit'
                        ? 'border-[#ff0000] bg-black text-white shadow-md'
                        : 'border-white/10 bg-black/40 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#ff0000]" />
                    <span className="text-xs font-black uppercase italic font-['Chakra_Petch']">Cartão</span>
                    <span className="text-[10px] text-gray-400 font-mono">Até 12x</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('boleto')}
                    className={`p-3 border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'boleto'
                        ? 'border-[#ff0000] bg-black text-white shadow-md'
                        : 'border-white/10 bg-black/40 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <FileText className="w-5 h-5 text-[#ff0000]" />
                    <span className="text-xs font-black uppercase italic font-['Chakra_Petch']">Boleto</span>
                    <span className="text-[10px] text-gray-400 font-mono">1-2 dias</span>
                  </button>
                </div>

                {/* PIX Payment Box */}
                {paymentMethod === 'pix' && (
                  <div className="p-5 bg-black border-l-4 border-[#ff0000] border-y border-r border-white/10 space-y-4 text-center sm:text-left">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white font-black italic uppercase text-sm font-['Chakra_Petch']">
                        <Zap className="w-4 h-4 text-[#ff0000]" />
                        <span>Desconto Extra de 5% Aplicado!</span>
                      </div>
                      <span className="text-xs font-mono text-white font-bold bg-[#ff0000] px-2 py-0.5">
                        Economia: R$ {(basePrice - finalPrice).toFixed(2).replace('.', ',')}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#141414] p-4 border border-white/10">
                      {/* Simulated QR Code */}
                      <div className="w-32 h-32 bg-white p-2 flex items-center justify-center shrink-0 shadow-md">
                        <QrCode className="w-28 h-28 text-black" />
                      </div>

                      <div className="space-y-2 text-left w-full">
                        <p className="text-xs text-gray-300 leading-relaxed">
                          1. Abra o app do seu banco no celular.<br />
                          2. Escolha a opção <strong>Pagar via PIX com QR Code ou Copia e Cola</strong>.<br />
                          3. O envio do seu Redragon H25 Pro será iniciado imediatamente após a confirmação.
                        </p>

                        <button
                          type="button"
                          onClick={handleCopyPix}
                          id="copy-pix-code-btn"
                          className="w-full sm:w-auto bg-[#ff0000] hover:bg-white hover:text-black text-white text-xs font-black uppercase italic px-4 py-2 flex items-center justify-center gap-1.5 transition-all cursor-pointer font-['Chakra_Petch']"
                        >
                          {copiedPix ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          <span>{copiedPix ? 'CÓDIGO PIX COPIADO!' : 'COPIAR CHAVE PIX COPIA E COLA'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Credit Card Form */}
                {paymentMethod === 'credit' && (
                  <div className="p-5 bg-black border border-white/10 space-y-3">
                    <input
                      type="text"
                      placeholder="Número do Cartão (0000 0000 0000 0000)"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#121212] border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000] font-mono"
                    />

                    <input
                      type="text"
                      placeholder="Nome Impresso no Cartão"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-[#121212] border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000] uppercase"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Validade (MM/AA)"
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        className="w-full bg-[#121212] border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000] font-mono"
                      />
                      <input
                        type="text"
                        placeholder="CVV (3 dígitos)"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-[#121212] border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#ff0000] font-mono"
                      />
                    </div>

                    <div>
                      <select
                        value={installments}
                        onChange={(e) => setInstallments(e.target.value)}
                        className="w-full bg-[#121212] border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#ff0000] font-mono"
                      >
                        <option value="1">1x de R$ {priceAfterCoupon.toFixed(2).replace('.', ',')} (à vista)</option>
                        <option value="2">2x de R$ {(priceAfterCoupon / 2).toFixed(2).replace('.', ',')} sem juros</option>
                        <option value="3">3x de R$ {(priceAfterCoupon / 3).toFixed(2).replace('.', ',')} sem juros</option>
                        <option value="6">6x de R$ {(priceAfterCoupon / 6).toFixed(2).replace('.', ',')} sem juros</option>
                        <option value="12">12x de R$ {(priceAfterCoupon * 1.05 / 12).toFixed(2).replace('.', ',')}</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Boleto Notice */}
                {paymentMethod === 'boleto' && (
                  <div className="p-5 bg-black border border-white/10 text-xs text-gray-300 space-y-2 font-mono">
                    <p>O boleto bancário será emitido com vencimento em 3 dias úteis para pagamento em qualquer lotérica ou internet banking.</p>
                    <p className="text-[#ff0000] font-bold">Compensação bancária automática em até 24 horas.</p>
                  </div>
                )}

              </div>

              {/* Order Final Summary */}
              <div className="lg:col-span-5 space-y-4">
                
                <div className="p-5 bg-black border-l-2 border-[#ff0000] border-y border-r border-white/10 space-y-3">
                  <h4 className="text-xs font-mono uppercase text-[#ff0000] font-bold pb-2 border-b border-white/10 tracking-wider">
                    Resumo da Compra:
                  </h4>

                  <div className="space-y-1 text-xs">
                    <div className="font-black italic uppercase text-white font-['Chakra_Petch']">{selectedVariant.name}</div>
                    <div className="text-gray-400 font-mono">{selectedBundle.title}</div>
                    <div className="text-gray-400 font-mono">Destinatário: <strong className="text-white">{customerName}</strong></div>
                  </div>

                  <div className="pt-3 border-t border-white/10 space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between text-gray-400">
                      <span>Valor de Tabela:</span>
                      <span className="line-through">R$ {selectedBundle.originalPrice.toFixed(2).replace('.', ',')}</span>
                    </div>
                    {paymentMethod === 'pix' && (
                      <div className="flex justify-between text-[#ff0000]">
                        <span>Desconto PIX (5%):</span>
                        <span>- R$ {(priceAfterCoupon * 0.05).toFixed(2).replace('.', ',')}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white font-bold">
                      <span>Frete Expresso:</span>
                      <span className="text-[#ff0000]">GRÁTIS</span>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex justify-between items-baseline text-sm">
                      <span className="font-black italic uppercase text-white font-['Chakra_Petch']">Total Final:</span>
                      <span className="text-2xl font-black text-white font-['Chakra_Petch']">
                        R$ {finalPrice.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="bg-black hover:bg-white/10 text-gray-300 font-black uppercase italic py-3.5 px-4 text-xs transition-colors cursor-pointer border border-white/20 font-['Chakra_Petch']"
                  >
                    Voltar
                  </button>

                  <button
                    type="button"
                    onClick={handleCompleteOrder}
                    id="confirm-checkout-final-btn"
                    className="flex-1 bg-[#ff0000] hover:bg-white hover:text-black text-white font-black italic uppercase tracking-widest py-3.5 px-6 shadow-xl shadow-red-950 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer font-['Chakra_Petch']"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>CONFIRMAR E PAGAR</span>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400 font-mono">
                  <Lock className="w-3.5 h-3.5 text-[#ff0000]" />
                  <span>Ambiente 100% Criptografado & Seguro</span>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* Step 3: Success Screen */}
        {step === 'success' && (
          <div className="p-8 sm:p-12 text-center space-y-6">
            
            <div className="w-20 h-20 bg-[#ff0000] text-white flex items-center justify-center mx-auto shadow-2xl shadow-red-950">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <h3 className="text-3xl sm:text-4xl font-black italic uppercase text-white font-['Chakra_Petch'] tracking-wide">
                PEDIDO CONFIRMADO COM SUCESSO!
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Parabéns pelo upgrade! Seu <strong className="text-white">{selectedVariant.name}</strong> já está em processo de empacotamento e despacho prioritário.
              </p>
            </div>

            <div className="max-w-md mx-auto bg-black p-5 border-l-4 border-[#ff0000] border-y border-r border-white/15 text-left font-mono text-xs space-y-2 shadow-xl">
              <div className="flex justify-between">
                <span className="text-gray-400">Código do Pedido:</span>
                <span className="font-bold text-[#ff0000]">{orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Previsão de Envio:</span>
                <span className="font-bold text-white">Em até 24 Horas Úteis</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rastreamento:</span>
                <span className="text-white">Enviado para seu e-mail/WhatsApp</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-white/10">
                <span className="text-gray-400">Garantia Nacional:</span>
                <span className="text-white font-bold">24 Meses Cobertura Total</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bg-[#ff0000] hover:bg-white hover:text-black text-white font-black italic uppercase tracking-wider py-4 px-10 text-sm transition-all cursor-pointer shadow-xl shadow-red-950 font-['Chakra_Petch']"
            >
              VOLTAR PARA A PÁGINA PRINCIPAL
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
