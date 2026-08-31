export interface ProductVariant {
  id: string;
  name: string;
  colorName: string;
  hex: string;
  accentHex: string;
  image: string;
  badge?: string;
  stockCount: number;
}

export interface ProductBundle {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  installments: string;
  popular?: boolean;
  savings: string;
  items: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  gamePlayed: string;
  likes: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'compatibilidade' | 'audio' | 'garantia' | 'entrega';
}

export interface SoundDemoTrack {
  id: string;
  title: string;
  scenario: string;
  description: string;
  icon: string;
}
