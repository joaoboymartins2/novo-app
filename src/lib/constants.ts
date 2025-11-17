// Constantes do app Mamãe Tranquila

import { GuideArticle, EmergencyTip, KirvanoCheckout } from './types';

export const APP_NAME = 'Mamãe Tranquila';
export const APP_TAGLINE = 'Guia Inteligente para Mães de Primeira Viagem';

// Cores do tema
export const THEME_COLORS = {
  primary: '#B794F6', // lilás
  secondary: '#F3E8FF', // lilás claro
  accent: '#E9D5CA', // bege
  background: '#FFFFFF',
  text: '#4A5568',
};

// Planos Kirvano
export const KIRVANO_PLANS: Record<'free' | 'premium', KirvanoCheckout> = {
  free: {
    planType: 'free',
    price: 0,
    features: [
      'Acesso básico às dicas',
      'Chat simples com IA',
      'Guia de cuidados básico',
      'Registro de rotina limitado',
    ],
  },
  premium: {
    planType: 'premium',
    price: 29.90,
    features: [
      'Identificador de choro com IA',
      'Chat inteligente ilimitado',
      'Vídeos exclusivos',
      'Relatórios personalizados',
      'Acesso total ao guia',
      'Comunidade exclusiva',
      'Suporte prioritário',
    ],
  },
};

// Tipos de choro e suas características
export const CRY_TYPES = {
  fome: {
    name: 'Fome',
    icon: '🍼',
    description: 'O bebê está com fome',
    tips: [
      'Ofereça o peito ou mamadeira',
      'Observe os sinais de pega correta',
      'Bebês recém-nascidos mamam a cada 2-3 horas',
    ],
  },
  sono: {
    name: 'Sono',
    icon: '😴',
    description: 'O bebê está com sono',
    tips: [
      'Crie um ambiente calmo e escuro',
      'Embale suavemente',
      'Mantenha uma rotina de sono',
    ],
  },
  desconforto: {
    name: 'Desconforto',
    icon: '😣',
    description: 'O bebê está desconfortável',
    tips: [
      'Verifique a temperatura do ambiente',
      'Confira se a roupa está apertada',
      'Mude a posição do bebê',
    ],
  },
  colica: {
    name: 'Cólica',
    icon: '😢',
    description: 'O bebê pode estar com cólica',
    tips: [
      'Massageie a barriguinha em movimentos circulares',
      'Coloque o bebê de bruços no seu braço',
      'Faça compressas mornas na barriga',
      'Consulte o pediatra se persistir',
    ],
  },
  fralda: {
    name: 'Fralda Suja',
    icon: '👶',
    description: 'A fralda precisa ser trocada',
    tips: [
      'Troque a fralda imediatamente',
      'Limpe bem a área',
      'Use creme preventivo de assaduras',
    ],
  },
  aconchego: {
    name: 'Aconchego',
    icon: '🤗',
    description: 'O bebê precisa de carinho',
    tips: [
      'Pegue o bebê no colo',
      'Fale com voz suave',
      'Faça contato pele a pele',
      'Cante uma canção de ninar',
    ],
  },
};

// Artigos do guia (exemplos)
export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: '1',
    title: 'Primeiros Passos da Amamentação',
    category: 'amamentacao',
    ageRange: '0-3meses',
    content: 'A amamentação é um momento especial entre mãe e bebê. Nos primeiros dias, é normal sentir desconforto, mas com a pega correta, tudo fica mais fácil...',
    isPremium: false,
  },
  {
    id: '2',
    title: 'Como Lidar com Cólicas do Bebê',
    category: 'colicas',
    ageRange: '0-3meses',
    content: 'As cólicas são comuns nos primeiros 3 meses. Massagens suaves na barriguinha e compressas mornas podem ajudar...',
    isPremium: false,
  },
  {
    id: '3',
    title: 'Rotina de Sono do Recém-Nascido',
    category: 'sono',
    ageRange: '0-3meses',
    content: 'Criar uma rotina de sono desde cedo ajuda o bebê a dormir melhor. Ambiente escuro, silencioso e temperatura agradável são essenciais...',
    isPremium: false,
  },
  {
    id: '4',
    title: 'Técnicas Avançadas de Amamentação',
    category: 'amamentacao',
    ageRange: '3-6meses',
    content: 'Conteúdo premium com técnicas avançadas e vídeos exclusivos...',
    videoUrl: 'https://example.com/video-premium',
    isPremium: true,
  },
];

// Dicas de emergência
export const EMERGENCY_TIPS: EmergencyTip[] = [
  {
    id: '1',
    title: 'Bebê não para de chorar',
    description: 'Respira fundo, mamãe. Verifique fome, fralda, temperatura e ofereça colo.',
    category: 'urgente',
  },
  {
    id: '2',
    title: 'Dificuldade na amamentação',
    description: 'Ajuste a pega, mantenha o bebê bem posicionado e relaxe.',
    category: 'comum',
  },
  {
    id: '3',
    title: 'Bebê com febre',
    description: 'Mantenha a calma, vista roupas leves e consulte o pediatra imediatamente.',
    category: 'urgente',
  },
  {
    id: '4',
    title: 'Como saber se está mamando bem?',
    description: 'Observe a deglutição, fraldas molhadas (6+ por dia) e ganho de peso.',
    category: 'duvida',
  },
];

// Mensagens empáticas para o chat
export const CHAT_WELCOME_MESSAGES = [
  'Olá, mamãe! 💜 Como posso te ajudar hoje?',
  'Oi! Estou aqui para te apoiar. O que você precisa?',
  'Bem-vinda! 🤗 Conte comigo para o que precisar.',
];

export const CHAT_EMPATHY_PHRASES = [
  'Respira, mamãe ❤️ Isso é mais comum do que parece.',
  'Você está fazendo um ótimo trabalho! 💪',
  'É normal se sentir assim. Vamos juntas encontrar uma solução.',
  'Cada bebê é único, e você está aprendendo junto com ele.',
];
