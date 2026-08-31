import heroImg from '../assets/images/redragon_hero_1788133022659.jpg';
import lifestyleImg from '../assets/images/redragon_lifestyle_1788133034929.jpg';
import detailImg from '../assets/images/redragon_detail_1788133044682.jpg';
import { ProductVariant, ProductBundle, ReviewItem, FaqItem, SoundDemoTrack } from '../types';

export const PRODUCT_IMAGES = {
  hero: heroImg,
  lifestyle: lifestyleImg,
  detail: detailImg,
};

export const PRODUCT_VARIANTS: ProductVariant[] = [
  {
    id: 'black-crimson',
    name: 'Redragon H25 Pro - Midnight Crimson',
    colorName: 'Preto Fosco com Vermelho Carmim',
    hex: '#121212',
    accentHex: '#dc2626',
    image: heroImg,
    badge: 'Mais Vendido 🔥',
    stockCount: 14,
  },
  {
    id: 'stealth-black',
    name: 'Redragon H25 Pro - Stealth Edition',
    colorName: 'Preto Total Fosco (All Black)',
    hex: '#1c1917',
    accentHex: '#78716c',
    image: detailImg,
    badge: 'Edição Especial',
    stockCount: 8,
  },
  {
    id: 'pro-white',
    name: 'Redragon H25 Pro - Lunar White & Red',
    colorName: 'Branco Ártico com Acentos Vermelhos',
    hex: '#f8fafc',
    accentHex: '#ef4444',
    image: lifestyleImg,
    badge: 'Estoque Limitado',
    stockCount: 5,
  },
];

export const PRODUCT_BUNDLES: ProductBundle[] = [
  {
    id: 'solo',
    title: 'Redragon H25 Pro Solo',
    subtitle: 'Headset Gamer 7.1 + Cabos + Bag de Veludo',
    price: 349.90,
    originalPrice: 599.90,
    installments: '12x de R$ 34,99 sem juros',
    savings: 'Economize R$ 250,00 (42% OFF)',
    items: [
      '1x Headset Gamer Redragon H25 Pro',
      '1x Microfone Destacável com Cancelamento IA',
      '1x Placa de Som USB 7.1 Virtual Surround',
      '1x Cabo P3 (3.5mm) banhado a ouro (1.8m)',
      '1x Adaptador Y Splitter P3 para 2x P2',
      '1x Bag Protetora aveludada Redragon',
      'Garantia Oficial Redragon de 2 Anos',
    ],
  },
  {
    id: 'combo-pro',
    title: 'Combo Pro Gamer',
    subtitle: 'H25 Pro + Suporte Headset RGB + Mousepad Speed XL',
    price: 439.90,
    originalPrice: 799.90,
    installments: '12x de R$ 43,99 sem juros',
    popular: true,
    savings: 'Economize R$ 360,00 (45% OFF)',
    items: [
      '1x Headset Gamer Redragon H25 Pro Completo',
      '1x Suporte de Headset Redragon RGB com Hub USB',
      '1x Mousepad Gamer Speed XL (900x400mm) Costurado',
      '1x Cabo P3 Extra reforçado paracord (2m)',
      '1x Bag Protetora aveludada Redragon',
      'Pack de Adesivos Holográficos Exclusivos',
      'Garantia Estendida VIP Redragon de 2 Anos',
      'Frete Expresso Prioritário Grátis',
    ],
  },
  {
    id: 'duo-squad',
    title: 'Duo Squad Pack',
    subtitle: '2x Headsets Redragon H25 Pro para você e seu Duo',
    price: 629.90,
    originalPrice: 1199.90,
    installments: '12x de R$ 62,99 sem juros',
    savings: 'Economize R$ 570,00 (47% OFF)',
    items: [
      '2x Headsets Gamer Redragon H25 Pro Completos',
      '2x Microfones Destacáveis ClearVoice IA',
      '2x Placas de Som USB 7.1 Surround',
      '2x Bags Protetoras aveludadas Redragon',
      'Acessórios e adaptadores duplos inclusos',
      'Garantia Oficial Redragon de 2 Anos para ambos',
      'Frete Expresso Prioritário Grátis para todo o Brasil',
    ],
  },
];

export const TECHNICAL_SPECS = [
  { category: 'Drivers de Áudio', label: 'Diâmetro do Driver', value: '53mm Neodímio Dinâmico de Alta Resolução' },
  { category: 'Drivers de Áudio', label: 'Resposta de Frequência', value: '20Hz – 20.000Hz' },
  { category: 'Drivers de Áudio', label: 'Impedância', value: '64Ω ± 15%' },
  { category: 'Drivers de Áudio', label: 'Sensibilidade (SPL)', value: '110dB ± 3dB' },
  { category: 'Drivers de Áudio', label: 'Distorção Harmônica (THD)', value: '< 0.5% a 1kHz' },
  { category: 'Microfone', label: 'Tipo de Microfone', value: 'Condensador Bidirecional Destacável' },
  { category: 'Microfone', label: 'Cancelamento de Ruído', value: 'ClearVoice™ IA com filtro acústico passivo' },
  { category: 'Microfone', label: 'Sensibilidade do Mic', value: '-42dB ± 3dB' },
  { category: 'Estrutura & Conforto', label: 'Arco de Cabeça', value: 'Liga de Alumínio Aeroespacial Escovado' },
  { category: 'Estrutura & Conforto', label: 'Almofadas Auriculares', value: 'Memory Foam com Refrigeração em Gel & Couro Sintético Macio' },
  { category: 'Estrutura & Conforto', label: 'Peso', value: 'Apenas 285g (Ultraleve para maratonas)' },
  { category: 'Conectividade', label: 'Conexões Inclusas', value: 'USB 7.1 com DSP Integrado + P3 3.5mm + Splitter 2x P2' },
  { category: 'Conectividade', label: 'Compatibilidade', value: 'PC, Mac, PS5, PS4, Xbox Series X/S, Xbox One, Nintendo Switch, Mobile' },
  { category: 'Iluminação', label: 'RGB', value: 'Redragon Chroma com 5 Modos Dinâmicos e controle no cabo' },
];

export const COMPARISON_DATA = [
  {
    feature: 'Drivers de Neodímio',
    redragon: '53mm de Alta Fidelidade',
    competitorA: '40mm Padrão',
    generic: '30mm / 40mm Genérico',
  },
  {
    feature: 'Áudio Espacial 7.1 Virtual',
    redragon: 'Placa DSP Dedicada 24-bit',
    competitorA: 'Software básico 16-bit',
    generic: 'Apenas Stereo 2.0',
  },
  {
    feature: 'Cancelamento de Ruído Mic',
    redragon: 'ClearVoice™ IA Inteligente',
    competitorA: 'Filtro de espuma comum',
    generic: 'Sem cancelamento',
  },
  {
    feature: 'Estrutura do Arco',
    redragon: 'Alumínio Aeroespacial Escovado',
    competitorA: 'Plástico reforçado',
    generic: 'Plástico fino frágil',
  },
  {
    feature: 'Almofadas Auriculares',
    redragon: 'Memory Foam + Gel Térmico',
    competitorA: 'Espuma simples',
    generic: 'Espuma sintética quente',
  },
  {
    feature: 'Cabo e Conexões',
    redragon: 'Destacável P3 + USB 7.1 + Splitter',
    competitorA: 'Cabo fixo 3.5mm',
    generic: 'Cabo fixo emborrachado',
  },
  {
    feature: 'Garantia Oficial Brasil',
    redragon: '2 Anos com Suporte Nacional',
    competitorA: '1 Ano',
    generic: '3 Meses / Sem suporte',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: '1',
    author: 'Gabriel "ColdShot" Silveira',
    role: 'Jogador Competitivo de CS2 & Valorant',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: 'Há 3 dias',
    title: 'Precisão absurda nos passos dos inimigos!',
    comment: 'O palco sonoro do Redragon H25 Pro é surreal. No CS2 consigo saber exatamente se o adversário está no bomb A ou B só pelo eco das passadas. O microfone não pega nenhum clique do meu teclado mecânico blue. Valeu cada centavo!',
    verified: true,
    gamePlayed: 'Counter-Strike 2 & Valorant',
    likes: 42,
  },
  {
    id: '2',
    author: 'Mariana Costa',
    role: 'Streamer & Criadora de Conteúdo',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: 'Há 1 semana',
    title: 'Conforto surreal para lives de 8 horas!',
    comment: 'Eu tinha muita dor de cabeça com outros headsets pesados. O H25 Pro com a almofada em gel térmico é incrivelmente macio e não esquenta. O áudio do microfone na live ficou super limpo, meus viewers elogiaram na hora!',
    verified: true,
    gamePlayed: 'Apex Legends & Warzone',
    likes: 38,
  },
  {
    id: '3',
    author: 'Lucas Medeiros',
    role: 'Gamer Casual & PS5 Player',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: 'Há 2 semanas',
    title: 'Qualidade de construção de fones de R$ 1.000+',
    comment: 'A carcaça de metal escovado é linda e super resistente. Testei no PS5 via controle e no PC via USB 7.1 e a diferença de imersão no God of War e no Cyberpunk é cinematográfica. Graves muito encorpados sem distorcer.',
    verified: true,
    gamePlayed: 'PS5 & PC Gaming',
    likes: 29,
  },
  {
    id: '4',
    author: 'Felipe Santana',
    role: 'Produtor Musical & Gamer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: 'Há 2 semanas',
    title: 'Drivers de 53mm fazem TODA a diferença',
    comment: 'Como trabalho com áudio, sou muito exigente com curva de resposta. O H25 Pro entrega médios nítidos para vozes no Discord e agudos bem definidos sem estridência. O cabo destacável é um diferencial enorme de durabilidade.',
    verified: true,
    gamePlayed: 'Rainbow Six Siege & Discord',
    likes: 21,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'compatibilidade',
    question: 'O Redragon H25 Pro funciona em quais consoles e plataformas?',
    answer: 'Ele é 100% multiplataforma! Acompanha conector P3 de 3.5mm para uso nativo no PS5, PS4, Xbox Series X/S, Xbox One, Nintendo Switch, smartphones e tablets. Para PC e Mac, inclui tanto o adaptador duplo P2 quanto a placa de som USB com surround 7.1 virtual.',
  },
  {
    id: 'faq-2',
    category: 'audio',
    question: 'Como funciona o som Surround 7.1 Virtual?',
    answer: 'O H25 Pro conta com um processador DSP de áudio digital integrado na conexão USB. Ele mapeia o áudio posicional do jogo em 8 canais tridimensionais, permitindo você identificar a direção exata de passos, recargas de armas, disparos e veículos com precisão de 360 graus.',
  },
  {
    id: 'faq-3',
    category: 'audio',
    question: 'O microfone é removível e possui cancelamento de ruído?',
    answer: 'Sim! O microfone de haste flexível é totalmente destacável. Ele conta com tecnologia ClearVoice™ que capta a voz humana com alta fidelidade enquanto rejeita ruídos ambientes de fundo, como cliques de teclas mecânicas, ventiladores ou barulhos da casa.',
  },
  {
    id: 'faq-4',
    category: 'garantia',
    question: 'Como funciona a garantia e o suporte técnico no Brasil?',
    answer: 'O produto possui 2 anos de garantia oficial total (24 meses) com suporte e RMA direto no Brasil através da assistência autorizada Redragon. Além disso, oferecemos 30 dias de teste incondicional: se não gostar, devolvemos 100% do seu dinheiro.',
  },
  {
    id: 'faq-5',
    category: 'entrega',
    question: 'Qual é o prazo de entrega e o valor do frete?',
    answer: 'O frete é GRÁTIS para todo o território brasileiro nesta oferta de lançamento! Todos os pedidos são postados em até 24 horas úteis com código de rastreamento enviado por e-mail e WhatsApp. O prazo médio varia de 2 a 7 dias úteis dependendo da sua região.',
  },
  {
    id: 'faq-6',
    category: 'garantia',
    question: 'Quais são as formas de pagamento disponíveis?',
    answer: 'Você pode pagar via PIX (com 5% de desconto adicional instantâneo e aprovação imediata), Cartão de Crédito em até 12x (sendo até 6x sem juros), ou Boleto Bancário. Todas as transações são 100% criptografadas e seguras.',
  },
];

export const SOUND_DEMO_TRACKS: SoundDemoTrack[] = [
  {
    id: 'footsteps',
    title: 'Passos Táticos & Posicionamento 360°',
    scenario: 'FPS Tático (CS2 / Valorant / R6)',
    description: 'Ouça a trajetória do adversário se aproximando pela esquerda, contornando pelas suas costas e recarregando o pente à sua direita.',
    icon: 'Footprints',
  },
  {
    id: 'gunfire',
    title: 'Combate Intenso & Impacto de Graves',
    scenario: 'Battle Royale (Warzone / Apex Legends)',
    description: 'Sinta o impacto profundo dos graves de explosões distantes e a precisão do calibre de disparos sem abafar a comunicação do seu esquadrão.',
    icon: 'Crosshair',
  },
  {
    id: 'ambient',
    title: 'Imersão Espacial & Ecos Ambientes',
    scenario: 'Mundo Aberto & RPG (Cyberpunk / GTA / Elden Ring)',
    description: 'Experimente a acústica envolvente da chuva, ventania e passos em ambientes fechados com o palco sonoro expandido dos drivers de 53mm.',
    icon: 'Sparkles',
  },
];
