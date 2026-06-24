import { createContext, useContext, useRef, useState, useEffect } from "react";

// ── Primitives ────────────────────────────────────────────────────────────────

export type Theme = "light" | "dark" | "warm" | "charcoal";
export type Language = "en" | "zh" | "ja" | "fr";
export type ImageRatio = "square" | "portrait" | "landscape" | "wide";

export interface LocalizedText {
  en: string;
  zh?: string;
  ja?: string;
  fr?: string;
}

export interface ImageAsset {
  url: string;
  alt: string;
  ratio?: ImageRatio;
}

export interface CTAButton {
  label: LocalizedText | string;
  href: string;
  variant?: "primary" | "ghost" | "outline";
}

// ── Content Types ─────────────────────────────────────────────────────────────

export type ProductType = "one-of-one" | "small-batch" | "made-to-order" | "exhibition" | "archive";

export interface Product {
  id: string;
  slug: string;
  edition: string;
  productType: ProductType;
  name: LocalizedText;
  description: LocalizedText;
  artisanSlug: string;
  village: string;
  province: string;
  technique: string;
  materials: LocalizedText;
  creationDays: number;
  price: number;
  currency: string;
  images: ImageAsset[];
  category: "bag" | "scarf" | "home" | "wearable" | "textile";
  collectionSlug?: string;
  available: boolean;
  year: number;
}

export interface Artisan {
  slug: string;
  name: string;
  chineseName: string;
  age: number;
  village: string;
  province: string;
  technique: string;
  yearsExperience: number;
  bio: LocalizedText;
  honors?: string[];
  portrait: ImageAsset;
  workImages: ImageAsset[];
}

export interface Article {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  category: string;
  date: string;
  readTime: number;
  coverImage: ImageAsset;
  author: string;
}

export interface StatItem {
  number: string;
  label: LocalizedText;
  sub?: LocalizedText;
}

export interface ProcessStep {
  num: string;
  numZh: string;
  en: string;
  zh: string;
  desc: LocalizedText;
}

export interface Testimonial {
  quote: LocalizedText;
  attribution: string;
  role?: string;
}

// ── Module System ─────────────────────────────────────────────────────────────

export type ModuleType =
  | "hero-banner"
  | "video-section"
  | "editorial-section"
  | "manifesto"
  | "artisan-profile"
  | "artisan-grid"
  | "product-showcase"
  | "collection-gallery"
  | "sustainability-section"
  | "impact-metrics"
  | "process-timeline"
  | "journal-feature"
  | "testimonials"
  | "newsletter-signup"
  | "press-feature"
  | "limited-edition-launch"
  | "landscape-break"
  | "heritage-map";

export interface SectionConfig {
  id: string;
  type: ModuleType;
  theme?: Theme;
  layout?: string;
  data: Record<string, unknown>;
}

export interface PageConfig {
  slug: string;
  title: string;
  sections: SectionConfig[];
}

// ── Language Context ──────────────────────────────────────────────────────────

export const LangContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
}>({ lang: "en", setLang: () => {} });

export function useLang() {
  return useContext(LangContext);
}

export function useT() {
  const { lang } = useLang();
  return (text: string | LocalizedText): string => {
    if (typeof text === "string") return text;
    return (text as LocalizedText)[lang] || (text as LocalizedText).en;
  };
}

// ── Router Context ────────────────────────────────────────────────────────────

export const RouterContext = createContext<{
  path: string;
  navigate: (to: string) => void;
}>({ path: "/", navigate: () => {} });

export function useRouter() {
  return useContext(RouterContext);
}

// ── Theme Utilities ───────────────────────────────────────────────────────────

export const themeClasses: Record<Theme, { bg: string; text: string; border: string; muted: string; subtext: string }> = {
  light: {
    bg: "bg-background",
    text: "text-foreground",
    border: "border-border",
    muted: "text-muted-foreground",
    subtext: "rgba(122,110,98,0.8)",
  },
  dark: {
    bg: "bg-[#111009]",
    text: "text-[#F5F0E8]",
    border: "border-[rgba(245,240,232,0.08)]",
    muted: "text-[rgba(245,240,232,0.45)]",
    subtext: "rgba(245,240,232,0.4)",
  },
  warm: {
    bg: "bg-card",
    text: "text-foreground",
    border: "border-border",
    muted: "text-muted-foreground",
    subtext: "rgba(122,110,98,0.8)",
  },
  charcoal: {
    bg: "bg-[#1A1714]",
    text: "text-[#F5F0E8]",
    border: "border-[rgba(245,240,232,0.1)]",
    muted: "text-[rgba(245,240,232,0.5)]",
    subtext: "rgba(245,240,232,0.45)",
  },
};

export const DISPLAY = "'Spectral', Georgia, serif";
export const BODY = "'Jost', system-ui, sans-serif";

// ── Shared Animation Variants ─────────────────────────────────────────────────

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.25, 0.1, 0.25, 1] } },
};

export const staggerChildren = {
  visible: { transition: { staggerChildren: 0.12 } },
};

// ── Shared Hooks ──────────────────────────────────────────────────────────────

export function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// JSX UI primitives live in src/design-system/ui.tsx (kept separate to avoid JSX in a .ts file)
