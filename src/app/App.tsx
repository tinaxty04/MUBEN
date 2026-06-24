import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { DISPLAY, BODY, LangContext, RouterContext, useT, type Language, type SectionConfig } from "../design-system/types";
import { homepageConfig, collectionPageConfig, artisanPageConfig, artisans, articles } from "../data/cms";
import Nav from "../layout/Nav";
import Footer from "../layout/Footer";
import { PageRenderer } from "../modules/ModuleRenderer";
import { ProductDetailPage } from "../modules/ProductModules";
import { ArtisanGrid } from "../modules/ArtisanModules";
import { CartProvider } from "../contexts/CartContext";
import { CartDrawer } from "../modules/CartDrawer";
import { CheckoutPage } from "../templates/CheckoutPage";
import { AuthPage } from "../templates/AuthPage";
import { ShopifyProvider } from "../shopify/provider";

// ── Hash Router ───────────────────────────────────────────────────────────────

function useHashRouter() {
  const [path, setPath] = useState(() => {
    const h = window.location.hash.replace(/^#/, "");
    return h || "/";
  });
  useEffect(() => {
    const fn = () => {
      const h = window.location.hash.replace(/^#/, "");
      setPath(h || "/");
    };
    window.addEventListener("hashchange", fn);
    return () => window.removeEventListener("hashchange", fn);
  }, []);
  const navigate = (to: string) => {
    const normalized = to.startsWith("/") ? to : `/${to}`;
    window.location.hash = normalized;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return { path, navigate };
}

// ── Route Matching ────────────────────────────────────────────────────────────

function matchPath(path: string): { route: string; param?: string } {
  if (path === "/" || path === "") return { route: "home" };
  if (path === "/collection") return { route: "collection" };
  if (path === "/artisans") return { route: "artisans" };
  if (path === "/journal") return { route: "journal" };
  if (path === "/about") return { route: "about" };
  if (path === "/checkout") return { route: "checkout" };
  if (path === "/account") return { route: "account" };
  if (path.startsWith("/product/")) return { route: "product", param: path.replace("/product/", "") };
  if (path.startsWith("/artisan/")) return { route: "artisan", param: path.replace("/artisan/", "") };
  if (path.startsWith("/journal/")) return { route: "article", param: path.replace("/journal/", "") };
  return { route: "home" };
}

// ── Page Components ───────────────────────────────────────────────────────────

function PageTransition({ children, pathKey }: { children: React.ReactNode; pathKey: string }) {
  return (
    <motion.div
      key={pathKey}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function HomePage() {
  return <PageRenderer sections={homepageConfig} />;
}

function CollectionPage() {
  return <PageRenderer sections={collectionPageConfig} />;
}

function ArtisansPage() {
  const fakeSection: SectionConfig = {
    id: "artisans-grid",
    type: "artisan-grid",
    theme: "light",
    data: {
      label: { en: "The Masters", zh: "大师" },
      title: { en: "Our Artisans", zh: "我们的艺人" },
    },
  };
  const heroBannerSection: SectionConfig = {
    id: "artisans-hero",
    type: "hero-banner",
    theme: "charcoal",
    layout: "centered",
    data: {
      tagline: { en: "Living Heritage", zh: "活态遗产" },
      title: { en: "The Women\nWho Keep the Craft Alive", zh: "守护工艺\n的女性们" },
      subtitle: { en: "47 master artisans across 12 villages in 5 provinces", zh: "5省12村47位大师级艺人" },
      image: { url: "https://images.unsplash.com/photo-1776917983194-9d5c73b1ec16?w=1920&fit=crop&auto=format&q=85", alt: "Misty mountain village" },
    },
  };
  return (
    <PageRenderer sections={[heroBannerSection, fakeSection]} />
  );
}

function ArtisanPage({ slug }: { slug: string }) {
  return <PageRenderer sections={artisanPageConfig(slug)} />;
}

function ProductPage({ slug }: { slug: string }) {
  return <ProductDetailPage slug={slug} />;
}

function JournalPage() {
  const t = useT();
  const { navigate } = useHashRouter();
  const journalHero: SectionConfig = {
    id: "journal-hero",
    type: "hero-banner",
    theme: "dark",
    layout: "centered",
    data: {
      tagline: { en: "Editorial", zh: "编辑内容" },
      title: { en: "The Journal", zh: "期刊" },
      subtitle: { en: "Field notes, craft histories, artisan portraits, and cultural dispatches", zh: "田野笔记、工艺史、艺人肖像与文化报道" },
      image: { url: "https://images.unsplash.com/photo-1518019671582-55004f1bc9ab?w=1920&fit=crop&auto=format&q=85", alt: "Natural linen in soft light" },
    },
  };
  const journalSection: SectionConfig = {
    id: "journal-all",
    type: "journal-feature",
    theme: "light",
    data: {
      label: { en: "All Issues", zh: "所有期次" },
      title: { en: "The Archive", zh: "档案馆" },
      articleSlugs: Object.keys(articles),
    },
  };
  const newsletterSection: SectionConfig = {
    id: "journal-newsletter",
    type: "newsletter-signup",
    theme: "charcoal",
    data: {
      title: { en: "New Issues by Dispatch", zh: "新期次专属发送" },
      body: { en: "Receive new journal issues and field dispatches from our artisan communities.", zh: "接收来自艺人社区的新期次和田野报道。" },
      placeholder: { en: "Your email", zh: "您的邮箱" },
    },
  };
  return <PageRenderer sections={[journalHero, journalSection, newsletterSection]} />;
}

function ArticlePage({ slug }: { slug: string }) {
  const t = useT();
  const { navigate } = useHashRouter();
  const article = articles[slug];
  if (!article) return <NotFound />;

  return (
    <div className="bg-background min-h-screen pt-20">
      <div className="max-w-[720px] mx-auto px-8 py-20">
        <button
          className="text-[10px] tracking-[0.3em] uppercase mb-12 flex items-center gap-2 hover:text-accent transition-colors"
          style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}
          onClick={() => navigate("/journal")}
        >
          ← {t({ en: "The Journal", zh: "返回期刊" })}
        </button>
        <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }}>
          {article.category} · {article.date} · {article.readTime} min read
        </p>
        <h1 className="text-4xl md:text-5xl font-light mb-4 leading-snug" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
          {t(article.title)}
        </h1>
        <p className="text-xs tracking-[0.15em] mb-12" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
          By {article.author}
        </p>
        <div className="overflow-hidden bg-muted mb-14" style={{ aspectRatio: "16/9" }}>
          <img src={article.coverImage.url} alt={article.coverImage.alt} className="w-full h-full object-cover" />
        </div>
        <p className="text-lg italic mb-12 border-l-2 border-accent pl-6" style={{ fontFamily: DISPLAY, color: "var(--foreground)" }}>
          {t(article.excerpt)}
        </p>
        <div className="prose max-w-none">
          <p className="text-sm leading-loose" style={{ fontFamily: BODY, color: "var(--muted-foreground)", lineHeight: "1.9" }}>
            {t(article.excerpt)} {/* In a real CMS this would be the full body */}
            {" "}This is an extended excerpt from the Muben Journal editorial archive. Full-length field reports are available to archive subscribers.
          </p>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  const sections: SectionConfig[] = [
    // ── Hero ──────────────────────────────────────────────────────────────────
    {
      id: "about-hero",
      type: "hero-banner",
      theme: "dark",
      layout: "fullscreen",
      data: {
        tagline: { en: "木本 · Nature. Origin. Craft." },
        title: { en: "Muben:\nNature. Origin. Craft." },
        subtitle: { en: "Founded 2019 · Yunnan, China" },
        image: { url: "https://images.unsplash.com/photo-1774979130933-cf40d82185b4?w=1920&fit=crop&auto=format&q=85", alt: "Sandstone pillars rise from valley mist, Zhangjiajie" },
        cta: { label: { en: "Meet Our Artisans" }, href: "#/artisans" },
      },
    },

    // ── Opening manifesto ─────────────────────────────────────────────────────
    {
      id: "about-manifesto",
      type: "manifesto",
      theme: "light",
      data: {
        quote: { en: "Mu (木) represents trees — nature, material, the living world. Ben (本) means origin, the root of things. Together, Muben is our conviction: that beauty begins with natural materials handled with integrity, and that the origin of every cloth is a story worth telling." },
        attribution: { en: "Muben — Founded 2019, Yunnan, China" },
      },
    },

    // ── Chapter I — Uniqueness ────────────────────────────────────────────────
    {
      id: "about-unique",
      type: "editorial-section",
      theme: "light",
      layout: "image-right",
      data: {
        label: { en: "I. One of One" },
        title: { en: "No Two Threads\nShare the Same Story" },
        body: { en: "The true charm of vintage hand-woven textiles lies in their individuality. No two pieces are ever alike. Each textile possesses its own distinctive combination of colours, textures, and patterns, shaped by the fabrics from which it was reborn and the hands that remade it.\n\nEvery weave bears the marks of human hands and the passage of time, creating an authenticity that cannot be replicated by machines. Rich in character and quiet in its beauty, a Muben piece challenges conventional ideas of perfection and reveals something rarer: a raw, honest aesthetic that is both timeless and deeply personal.\n\nThis is not a design choice. It is the nature of the thing itself. A Muben piece does not have a colourway. It has a biography." },
        pullQuote: { en: "A Muben piece does not have a colourway. It has a biography." },
        image: { url: "https://images.unsplash.com/photo-1707978932202-751b08324daf?w=960&fit=crop&auto=format&q=85", alt: "Close-up of an ancient wooden weaving loom with silk threads" },
        cta: { label: { en: "View the Collection" }, href: "#/collection" },
      },
    },

    // ── Chapter II — From Object to Art ──────────────────────────────────────
    {
      id: "about-object-to-art",
      type: "editorial-section",
      theme: "warm",
      layout: "image-left",
      data: {
        label: { en: "II. From Object to Art" },
        title: { en: "Born From Thrift,\nRaised Into Beauty" },
        body: { en: "Vintage hand-woven textiles originated during times when resources were scarce and nothing was wasted. Rather than discarding worn garments and household fabrics, people carefully cut them into strips and rewove them into entirely new textiles — extending their usefulness, preserving their value, and transforming the ordinary into the extraordinary.\n\nAt Muben, we carry this tradition forward. Each piece begins not with a design brief but with material: salvaged cloth, natural fibre, thread dyed from plants grown in the same soil as the village that made it. Our artisans do not manufacture. They transform. What leaves their hands is not a product inspired by the past — it is the past itself, rewoven into something a person can live with today.\n\nThis is the lineage Muben was founded to protect. The object you acquire is the latest chapter in a very long story." },
        pullQuote: { en: "What emerged from that practice was not merely recycled fabric. It was an art form." },
        image: { url: "https://images.unsplash.com/photo-1769931437604-37d970acfbf6?w=960&fit=crop&auto=format&q=85", alt: "Misty mountain village with winding river, Guizhou province" },
        cta: { label: { en: "Read Our Artisan Stories" }, href: "#/artisans" },
      },
    },

    // ── Chapter III — Sustainability ──────────────────────────────────────────
    {
      id: "about-sustainability-editorial",
      type: "sustainability-section",
      theme: "light",
      data: {
        label: { en: "III. Made to Outlast Us" },
        title: { en: "Sustainability Is Not\nOur Marketing. It Is Our Method." },
        points: [
          { en: "Every material is natural — silk, cotton, plant-dyed thread — gathered from the land surrounding the artisan's village. Nothing synthetic enters the process." },
          { en: "Salvage and repurpose are built into the tradition. Offcuts, remnant threads, and worn cloth are worked back into new textiles rather than discarded." },
          { en: "Each piece is made to last generations, not seasons. The techniques used have been tested over centuries; they do not degrade in ten washes." },
          { en: "15% of every sale is directed to apprenticeship wages, ensuring the next generation of artisans can afford to learn the craft without financial penalty." },
        ],
        image: { url: "https://images.unsplash.com/photo-1565539433134-f41a89c7346e?w=1200&fit=crop&auto=format&q=85", alt: "Fine woven grey textile texture, close-up" },
      },
    },

    // ── Impact numbers ────────────────────────────────────────────────────────
    {
      id: "about-impact",
      type: "impact-metrics",
      theme: "dark",
      data: {
        label: { en: "Five Years In" },
        title: { en: "What We Have Built" },
        body: { en: "Since 2019, Muben has documented 23 endangered craft techniques, supported 47 master artisans, and placed over 200 unique works in private collections across 18 countries. Every number represents a technique still alive, a woman still weaving, a piece of history still in the world." },
      },
    },

    // ── Press + close ─────────────────────────────────────────────────────────
    {
      id: "about-press",
      type: "press-feature",
      theme: "warm",
      data: { label: { en: "Critical Reception" } },
    },
    {
      id: "about-newsletter",
      type: "newsletter-signup",
      theme: "charcoal",
      data: {
        title: { en: "Stay Connected" },
        body: { en: "Receive new works, journal dispatches, and invitations to private events." },
        placeholder: { en: "Your email address" },
      },
    },
  ];
  return <PageRenderer sections={sections} />;
}

function NotFound() {
  const t = useT();
  const { navigate } = useHashRouter();
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-8">
      <p className="text-7xl font-light italic mb-4" style={{ fontFamily: DISPLAY, color: "var(--accent)" }}>404</p>
      <h1 className="text-2xl font-light mb-3" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
        {t({ en: "This page does not exist", zh: "此页面不存在" })}
      </h1>
      <p className="text-sm mb-10" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
        {t({ en: "The archive holds many things. This is not one of them.", zh: "档案馆藏有许多，但这不在其中。" })}
      </p>
      <button onClick={() => navigate("/")} className="text-xs tracking-[0.3em] uppercase border border-foreground/20 px-8 py-3.5 hover:border-accent/50 transition-all" style={{ fontFamily: BODY }}>
        {t({ en: "Return Home", zh: "返回主页" })}
      </button>
    </div>
  );
}

// ── System Architecture Overlay (Design System Demo) ─────────────────────────

function SystemBadge() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="text-[9px] tracking-[0.25em] uppercase px-3 py-2 border transition-all duration-300"
        style={{ fontFamily: BODY, background: "rgba(26,23,20,0.9)", color: "rgba(184,150,90,0.8)", borderColor: "rgba(184,150,90,0.25)", backdropFilter: "blur(8px)" }}
      >
        {open ? "✕ Close" : "⬡ Design System"}
      </button>
      {open && (
        <motion.div
          className="absolute bottom-10 left-0 border p-5 text-left"
          style={{ background: "rgba(26,23,20,0.97)", borderColor: "rgba(184,150,90,0.2)", width: 280, backdropFilter: "blur(12px)" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase mb-4" style={{ fontFamily: BODY, color: "var(--accent)" }}>Module Architecture</p>
          {[
            ["hero-banner", "fullscreen / centered / split"],
            ["artisan-profile", "portrait-left / portrait-right"],
            ["product-showcase", "grid-2 / grid-3 / feature"],
            ["collection-gallery", "filterable grid"],
            ["process-timeline", "interactive step selector"],
            ["impact-metrics", "dark stats panel"],
            ["sustainability-section", "image + points"],
            ["journal-feature", "3-col editorial grid"],
            ["testimonials", "carousel with pagination"],
            ["press-feature", "quote + logo grid"],
            ["newsletter-signup", "dark / light variants"],
            ["manifesto", "centered editorial quote"],
            ["landscape-break", "cinematic spacer"],
          ].map(([type, layouts]) => (
            <div key={type} className="mb-2.5">
              <p className="text-[9px]" style={{ fontFamily: BODY, color: "#F5F0E8" }}>{type}</p>
              <p className="text-[8px] tracking-[0.08em]" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.35)" }}>{layouts}</p>
            </div>
          ))}
          <div className="border-t border-[rgba(245,240,232,0.1)] pt-4 mt-4">
            <p className="text-[8px] tracking-[0.12em]" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.3)" }}>
              Each module accepts: theme (light/dark/warm/charcoal), layout variant, and a typed data object. Pages are arrays of SectionConfig resolved from the CMS.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState<Language>("en");
  const router = useHashRouter();

  const { route, param } = matchPath(router.path);
  const noShell = route === "checkout" || route === "account";

  function renderPage() {
    switch (route) {
      case "home":        return <HomePage />;
      case "collection":  return <CollectionPage />;
      case "artisans":    return <ArtisansPage />;
      case "artisan":     return param ? <ArtisanPage slug={param} /> : <ArtisansPage />;
      case "product":     return param ? <ProductPage slug={param} /> : <CollectionPage />;
      case "journal":     return <JournalPage />;
      case "article":     return param ? <ArticlePage slug={param} /> : <JournalPage />;
      case "about":       return <AboutPage />;
      case "checkout":    return <CheckoutPage />;
      case "account":     return <AuthPage />;
      default:            return <NotFound />;
    }
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <RouterContext.Provider value={{ path: router.path, navigate: router.navigate }}>
        <ShopifyProvider>
        <CartProvider>
          <div
            className="bg-background text-foreground overflow-x-hidden"
            style={{ fontFamily: BODY, scrollbarWidth: "none" }}
          >
            <style>{`
              ::-webkit-scrollbar { display: none; }
              * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
              input::placeholder { color: rgba(122,110,98,0.45); }
              select option { background: var(--background); }
            `}</style>

            <Nav />

            <PageTransition pathKey={router.path}>
              <main>{renderPage()}</main>
            </PageTransition>

            {!noShell && <Footer />}

            <CartDrawer />
            <SystemBadge />
          </div>
        </CartProvider>
        </ShopifyProvider>
      </RouterContext.Provider>
    </LangContext.Provider>
  );
}
