import type { LucideIcon } from 'lucide-react';

// ── Navigation ──────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

// ── Stats ───────────────────────────────────────────────────
export interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
  description: string;
}

// ── Features ────────────────────────────────────────────────
export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface InteractiveFeature {
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  fullDescription: string;
  stats: { label: string; value: string }[];
}

// ── How It Works ────────────────────────────────────────────
export interface Step {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
}

// ── Implementation ──────────────────────────────────────────
export interface ImplementationStep {
  number: number;
  title: string;
  description: string;
}

// ── Security ────────────────────────────────────────────────
export interface Certification {
  name: string;
  description: string;
}

// ── Testimonials ────────────────────────────────────────────
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  practice: string;
  rating: number;
  stat: string;
  statLabel: string;
}

// ── Pricing ─────────────────────────────────────────────────
export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

export interface LandingPricingCardProps {
  plan: Plan;
  index: number;
  isAnnual: boolean;
}

// ── FAQ ─────────────────────────────────────────────────────
export interface FAQ {
  question: string;
  answer: string;
}

// ── Articles ────────────────────────────────────────────────
export interface Article {
  title: string;
  description: string;
  category: string;
  readTime: string;
  image: string;
}

// ── Tech Specs ──────────────────────────────────────────────
export interface TechSpecCategory {
  category: string;
  specs: { label: string; value: string }[];
}

export interface TechSpecFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

// ── Footer ──────────────────────────────────────────────────
export interface FooterLinks {
  Product: readonly string[];
  Company: readonly string[];
  Resources: readonly string[];
  Legal: readonly string[];
}

// ── Voice Demo ──────────────────────────────────────────────
export interface ChatPair {
  user: string;
  ai: string;
}

// ── Practice Quiz ───────────────────────────────────────────
export interface QuizAnswer {
  label: string;
  icon: LucideIcon;
}

export interface QuizQuestion {
  question: string;
  subtitle: string;
  answers: QuizAnswer[];
}

export interface QuizRecommendation {
  plan: string;
  price: string;
  description: string;
  features: string[];
}

// ── Interactive Phone ───────────────────────────────────────
export interface Scenario {
  title: string;
  subtitle: string;
  userSpeech: string;
  aiResponse: string;
  icon: LucideIcon;
}

export interface InteractivePhoneState {
  activeIndex: number;
  showAi: boolean;
}


// ── Interactive Chat ────────────────────────────────────────
export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

// ── Component Props ─────────────────────────────────────────
export interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export interface AnimatedCounterProps {
  value: string;
}

export interface AnimatedCountProps {
  target: number;
  isInView: boolean;
}

export interface TypingMessageProps {
  text: string;
  onComplete?: () => void;
}

export interface InteractiveFeatureCardProps {
  feature: InteractiveFeature;
  index: number;
}

export interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}

// ── Product Showcase ─────────────────────────────────────────
export type ShowcaseTabId = 'voice' | 'dashboard' | 'calls' | 'knowledge' | 'appointments';

export interface ShowcaseTab {
  id: ShowcaseTabId;
  label: string;
  badge?: string;
  description: string;
  icon: LucideIcon;
}


