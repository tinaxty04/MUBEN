import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, Globe, ShoppingBag, User } from "lucide-react";
import { DISPLAY, BODY, useLang, useT, useRouter, type Language } from "../design-system/types";
import { useCart } from "../contexts/CartContext";

const LANGS: { code: Language; label: string; native: string }[] = [
  { code: "en", label: "English", native: "EN" },
  { code: "zh", label: "中文", native: "中文" },
  { code: "ja", label: "日本語", native: "日本語" },
  { code: "fr", label: "Français", native: "FR" },
];

const NAV_LINKS = [
  {
    label: { en: "Collection", zh: "藏品", ja: "コレクション", fr: "Collection" },
    href: "#/collection",
    sub: [
      { label: { en: "2024 Archive", zh: "2024年藏品" }, href: "#/collection" },
      { label: { en: "Bags & Totes", zh: "包袋" }, href: "#/collection" },
      { label: { en: "Scarves & Wraps", zh: "围巾披肩" }, href: "#/collection" },
      { label: { en: "Home Textiles", zh: "家居织物" }, href: "#/collection" },
      { label: { en: "Wearable Art", zh: "可穿戴艺术" }, href: "#/collection" },
    ],
  },
  {
    label: { en: "Artisans", zh: "艺人", ja: "職人", fr: "Artisans" },
    href: "#/artisans",
    sub: [
      { label: { en: "Chen Lihua", zh: "陈丽华" }, href: "#/artisan/chen-lihua" },
      { label: { en: "Wang Yuzhen", zh: "王玉珍" }, href: "#/artisan/wang-yuzhen" },
      { label: { en: "Liu Meiying", zh: "刘梅英" }, href: "#/artisan/liu-meiying" },
      { label: { en: "All Artisans", zh: "所有艺人" }, href: "#/artisans" },
    ],
  },
  {
    label: { en: "Stories", zh: "故事", ja: "ストーリー", fr: "Récits" },
    href: "#/journal",
    sub: [
      { label: { en: "The Journal", zh: "期刊" }, href: "#/journal" },
      { label: { en: "Heritage Map", zh: "遗产地图" }, href: "#/journal" },
      { label: { en: "Craft Techniques", zh: "工艺技法" }, href: "#/journal" },
    ],
  },
];

const NAV_RIGHT = [
  { label: { en: "About", zh: "关于", ja: "について", fr: "À propos" }, href: "#/about" },
  { label: { en: "Journal", zh: "期刊", ja: "ジャーナル", fr: "Journal" }, href: "#/journal" },
  { label: { en: "Reserve", zh: "预约", ja: "予約", fr: "Réserver" }, href: "#/" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang } = useLang();
  const t = useT();
  const { navigate } = useRouter();
  const { count, openCart } = useCart();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const textColor = scrolled ? "var(--foreground)" : "rgba(245,240,232,0.88)";
  const accentColor = "rgba(184,150,90,0.9)";

  function handleNav(href: string) {
    setMenuOpen(false);
    setActiveDropdown(null);
    const path = href.replace("#", "");
    navigate(path);
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-600"
        style={{
          background: scrolled ? "rgba(245,240,232,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(26,23,20,0.07)" : "none",
        }}
      >
        <div className="max-w-[1440px] mx-auto px-8 md:px-14 flex items-center justify-between h-[68px] md:h-[76px]">
          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <div
                key={t(link.label)}
                className="relative"
                onMouseEnter={() => setActiveDropdown(t(link.label))}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="flex items-center gap-1 text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 hover:opacity-70 py-2"
                  style={{ fontFamily: BODY, color: textColor }}
                  onClick={() => handleNav(link.href)}
                >
                  {t(link.label)}
                  <ChevronDown size={10} className="opacity-50" />
                </button>
                <AnimatePresence>
                  {activeDropdown === t(link.label) && (
                    <motion.div
                      className="absolute top-full left-0 pt-2 z-50"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div
                        className="py-4 px-1 min-w-[190px] border border-border"
                        style={{ background: "rgba(245,240,232,0.98)", backdropFilter: "blur(12px)" }}
                      >
                        {link.sub.map((item) => (
                          <button
                            key={t(item.label)}
                            className="block w-full text-left px-5 py-2.5 text-xs tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200"
                            style={{ fontFamily: BODY, color: "var(--foreground)" }}
                            onClick={() => handleNav(item.href)}
                          >
                            {t(item.label)}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Brand mark */}
          <button
            className="flex flex-col items-center gap-0.5 group"
            onClick={() => handleNav("#/")}
          >
            <span
              className="text-[22px] tracking-[0.22em] leading-none transition-opacity duration-300 group-hover:opacity-70"
              style={{ fontFamily: DISPLAY, fontStyle: "italic", color: scrolled ? "var(--foreground)" : "#F5F0E8" }}
            >
              木本
            </span>
            <span
              className="text-[8px] tracking-[0.5em] uppercase leading-none"
              style={{ fontFamily: BODY, color: accentColor }}
            >
              MUBEN
            </span>
          </button>

          {/* Right nav + lang */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_RIGHT.map((link) => (
              <button
                key={t(link.label)}
                className="text-[11px] tracking-[0.2em] uppercase transition-opacity duration-300 hover:opacity-60"
                style={{ fontFamily: BODY, color: textColor }}
                onClick={() => handleNav(link.href)}
              >
                {t(link.label)}
              </button>
            ))}
            {/* Language switcher */}
            <div className="relative">
              <button
                className="flex items-center gap-1.5 text-[11px] tracking-[0.15em] uppercase py-2 transition-opacity duration-300 hover:opacity-70"
                style={{ fontFamily: BODY, color: accentColor }}
                onClick={() => setLangOpen(!langOpen)}
              >
                <Globe size={12} />
                {LANGS.find((l) => l.code === lang)?.native}
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    className="absolute top-full right-0 pt-2 z-50"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div
                      className="py-3 min-w-[140px] border border-border"
                      style={{ background: "rgba(245,240,232,0.98)" }}
                    >
                      {LANGS.map((l) => (
                        <button
                          key={l.code}
                          className="block w-full text-left px-5 py-2 text-xs tracking-[0.12em] transition-colors duration-200 hover:text-accent"
                          style={{ fontFamily: BODY, color: l.code === lang ? "var(--accent)" : "var(--foreground)" }}
                          onClick={() => { setLang(l.code); setLangOpen(false); }}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Cart + Account icons (desktop) */}
          <div className="hidden md:flex items-center gap-5 ml-2">
            <button
              className="transition-opacity duration-300 hover:opacity-60 relative"
              style={{ color: textColor }}
              onClick={() => navigate("/account")}
              aria-label="Account"
            >
              <User size={17} />
            </button>
            <button
              className="transition-opacity duration-300 hover:opacity-60 relative"
              style={{ color: textColor }}
              onClick={openCart}
              aria-label={`Cart (${count} items)`}
            >
              <ShoppingBag size={17} />
              {count > 0 && (
                <motion.span
                  className="absolute -top-1.5 -right-1.5 flex items-center justify-center text-[8px] font-medium"
                  style={{ width: 14, height: 14, borderRadius: "50%", background: "var(--accent)", color: "#111009", fontFamily: BODY }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                >
                  {count}
                </motion.span>
              )}
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button className="md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open navigation">
            <Menu size={20} color={scrolled ? "var(--foreground)" : "#F5F0E8"} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col"
            style={{ background: "var(--background)", fontFamily: BODY }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="flex justify-between items-center px-8 h-[68px] border-b border-border">
              <span className="text-xl tracking-[0.2em] italic" style={{ fontFamily: DISPLAY }}>木本 · MUBEN</span>
              <button onClick={() => setMenuOpen(false)}><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-8 py-8">
              {[...NAV_LINKS, ...NAV_RIGHT].map((link, i) => (
                <motion.button
                  key={t(link.label)}
                  className="w-full text-left text-2xl italic border-b border-border py-5"
                  style={{ fontFamily: DISPLAY }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                >
                  {t(link.label)}
                </motion.button>
              ))}
              {/* Mobile cart + account */}
              <div className="flex gap-5 mt-8 pt-6 border-t border-border">
                <button
                  className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase"
                  style={{ fontFamily: BODY, color: "var(--foreground)" }}
                  onClick={() => { setMenuOpen(false); navigate("/account"); }}
                >
                  <User size={15} /> Account
                </button>
                <button
                  className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase relative"
                  style={{ fontFamily: BODY, color: "var(--foreground)" }}
                  onClick={() => { setMenuOpen(false); openCart(); }}
                >
                  <ShoppingBag size={15} /> Basket {count > 0 && <span style={{ color: "var(--accent)" }}>({count})</span>}
                </button>
              </div>
              <div className="flex gap-4 mt-6">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    className="text-xs tracking-[0.2em] uppercase py-1"
                    style={{ fontFamily: BODY, color: l.code === lang ? "var(--accent)" : "var(--muted-foreground)" }}
                    onClick={() => { setLang(l.code); setMenuOpen(false); }}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
