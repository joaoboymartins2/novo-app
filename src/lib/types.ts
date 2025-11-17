// Types para o app Mamãe Tranquila

export interface User {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
  babyBirthDate?: Date;
}

export interface CryAnalysis {
  id: string;
  timestamp: Date;
  audioUrl: string;
  result: CryType;
  confidence: number;
  tips: string[];
}

export type CryType = 
  | 'fome'
  | 'sono'
  | 'desconforto'
  | 'colica'
  | 'fralda'
  | 'aconchego';

export interface GuideArticle {
  id: string;
  title: string;
  category: GuideCategory;
  ageRange: AgeRange;
  content: string;
  videoUrl?: string;
  isPremium: boolean;
}

export type GuideCategory = 
  | 'amamentacao'
  | 'sono'
  | 'higiene'
  | 'colicas'
  | 'desenvolvimento';

export type AgeRange = 
  | '0-3meses'
  | '3-6meses'
  | '6-12meses'
  | '12+meses';

export interface BabyRoutine {
  id: string;
  date: Date;
  type: RoutineType;
  time: string;
  notes?: string;
  mood?: 'feliz' | 'calmo' | 'irritado' | 'chorando';
}

export type RoutineType = 
  | 'mamada'
  | 'troca'
  | 'sono'
  | 'banho';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface EmergencyTip {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  category: 'urgente' | 'comum' | 'duvida';
}

export interface KirvanoCheckout {
  planType: 'free' | 'premium';
  price: number;
  features: string[];
}
