
export type ContentMode = 'text' | 'image' | 'video' | 'youtube_desc' | 'landing_page';

export type Platform = 'twitter' | 'linkedin' | 'tiktok' | 'instagram' | 'youtube' | 'facebook' | 'blog' | 'web';

export type BrandVoice = 'professional' | 'minimalist' | 'visionary' | 'humorous' | 'gen-z' | 'custom';

export type Language = 'english' | 'spanish' | 'french' | 'catalan' | 'arabic' | 'italian';

export type AudioMood = 'energetic' | 'chill' | 'suspense' | 'corporate' | 'happy' | 'lofi' | 'dramatic' | 'funny';
export type NarratorVoice = 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr' | 'Custom';

export type VideoStyle = 'cinematic' | 'cartoon' | 'anime' | '3d-render' | 'pixel' | 'glitch' | 'vlog' | 'drone' | 'vintage' | 'minimal' | 'documentary' | 'horror';

export type AIModel = 'gemini-3-flash-preview' | 'gemini-3-pro-preview' | 'gemini-2.5-flash-image' | 'gemini-3-pro-image-preview';

export type TransitionEffect = 
  | 'none' 
  | 'zoom-in' 
  | 'zoom-out' 
  | 'pan-left' 
  | 'pan-right' 
  | 'glitch' 
  | 'flash' 
  | 'static' 
  | 'morph' 
  | 'light-leak' 
  | 'dissolve' 
  | 'blur-fade';

export type Dictionary = Record<string, string>;

export const VLOOP_COSTS = {
    TEXT: 10,
    IMAGE: 20,
    VIDEO: 150,
    BRAND: 250,
    AUDIO: 15,
    TRENDS: 5,
    LANDING: 100
};

export const DAILY_FREE_TOKENS = 150;

export interface Scene {
  id: string;
  narration: string;
  visualPrompt: string;
  duration: number;
  generatedImage?: string; 
  generatedVideo?: string; 
  transitionEffect: TransitionEffect;
  backgroundMusicMood: AudioMood;
}

export interface LandingPage {
  heroTitle: string;
  heroSubtitle: string;
  features: { title: string, desc: string }[];
  ctaText: string;
  socialProof: string;
  layoutColor: string;
  fullHtmlCode?: string; // Código HTML listo para usar
}

export interface ViralContent {
  hook: string;
  body: string;
  hashtags: string[];
  cta: string;
  scenes: Scene[]; 
  generatedImage?: string; 
  generatedVideo?: string; 
  generatedAudio?: string; 
  suggestedAudioMood?: AudioMood; 
  viralScore: number;
  seoKeywords: string[];
  improvementTips: string[];
  aspectRatio?: string;
  landingPage?: LandingPage; // Para modo landing_page
}

export interface Trend {
  title: string;
  description: string;
  source: string;
  relevance: number;
  viralHook: string;
  platform: Platform;
}

export interface BrandAsset {
    id: string;
    type: 'logo' | 'facebook_cover' | 'twitter_header' | 'website_hero' | 'instagram_story' | 'linkedin_banner';
    title: string;
    prompt: string;
    imageUrl?: string; 
    aspectRatio: string; 
}

export interface BrandIdentity {
  name: string;
  tagline: string;
  mission: string;
  colors: string[]; 
  colorNames: string[];
  typography: string;
  voice: string;
  logoPrompt: string; 
  logoUrl?: string; 
  assets: BrandAsset[]; 
  viralScore: number;
  seoKeywords: string[];
  improvementTips: string[];
}

export interface PerformanceLog {
    timestamp: string;
    views: number;
    engagement: number;
    platform: Platform;
}

export interface NeuroSlot {
    day: string;
    hour: string;
    probability: number;
    reason: string;
}

export interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  platform: Platform;
}

export interface ABTestVariant {
  hook: string;
  ctr: number;
  retention: number;
  shareability: number;
  score: number;
  verdict: string;
}

export interface ABTestResult {
  variantA: ABTestVariant;
  variantB: ABTestVariant;
  winner: 'A' | 'B';
  globalAnalysis: string;
}

export interface UserState {
  credits: number; 
  lastDailyReset: string; 
  plan: 'free' | 'creator' | 'agency';
  history: HistoryItem[];
  xp: number;
  level: number;
  customVoiceSample?: string; 
  customNarratorAudio?: string; 
  scheduledPosts: CalendarEvent[];
  referralCode?: string;
  affiliateEarnings?: number;
  connections: Record<Platform, boolean>;
  performanceLogs: PerformanceLog[];
}

export interface HistoryItem {
  id: string;
  date: string;
  topic: string;
  platform: Platform;
  content: ViralContent;
}

export interface GenerateParams {
  topic: string;
  mode: ContentMode;
  platform: Platform;
  voice: BrandVoice;
  language: Language;
  videoStyle?: VideoStyle; 
  aspectRatio?: string;
  sceneCount?: number;
  model?: AIModel;
}
