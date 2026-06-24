import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DISPLAY, BODY, useT, useRouter, type Theme, type SectionConfig } from "../design-system/types";
import { artisans } from "../data/cms";

interface HeroBannerData {
  tagline?: Record<string, string>;
  title: Record<string, string>;
  subtitle?: Record<string, string>;
  image: { url: string; alt: string };
  cta?: { label: Record<string, string>; href: string };
  artisanSlug?: string;
}

// ── Fullscreen Hero ───────────────────────────────────────────────────────────

function HeroFullscreen({ data }: { data: HeroBannerData }) {
  const t = useT();
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100svh", minHeight: 600 }}>
      <div className="absolute inset-0 bg-[#1A1714]">
        <img
          src={data.image.url}
          alt={data.image.alt}
          className="w-full h-full object-cover opacity-75"
          style={{ animation: "heroZoom 20s ease-in-out infinite alternate" }}
        />
      </div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,9,8,0.88) 0%, rgba(10,9,8,0.18) 55%, transparent 100%)" }} />
      {data.tagline && (
        <div className="absolute top-24 left-8 md:left-14">
          <p className="text-[10px] tracking-[0.35em] uppercase" style={{ fontFamily: BODY, color: "rgba(184,150,90,0.85)" }}>
            {t(data.tagline)}
          </p>
        </div>
      )}
      <div className="absolute bottom-16 md:bottom-20 left-8 md:left-14 max-w-2xl">
        {data.subtitle && (
          <motion.p className="text-[10px] tracking-[0.3em] uppercase mb-5" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.45)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>
            {t(data.subtitle)}
          </motion.p>
        )}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-light leading-[1.05] tracking-tight whitespace-pre-line"
          style={{ fontFamily: DISPLAY, color: "#F5F0E8" }}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <em>{t(data.title)}</em>
        </motion.h1>
        {data.cta && (
          <motion.div className="mt-9" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }}>
            <HeroCTA cta={data.cta} />
          </motion.div>
        )}
      </div>
      <div className="absolute bottom-8 right-8 md:right-14 flex flex-col items-end gap-2">
        <p className="text-[9px] tracking-[0.3em] uppercase" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.3)" }}>Scroll</p>
        <div className="w-px h-10 bg-accent opacity-40" style={{ animation: "scrollPulse 2.5s ease-in-out infinite" }} />
      </div>
      <style>{`
        @keyframes heroZoom { 0% { transform: scale(1); } 100% { transform: scale(1.07); } }
        @keyframes scrollPulse { 0%,100% { opacity: 0.25; } 50% { opacity: 0.9; } }
      `}</style>
    </section>
  );
}

// ── Centered/Compact Hero ─────────────────────────────────────────────────────

function HeroCentered({ data, theme }: { data: HeroBannerData; theme?: Theme }) {
  const t = useT();
  const isDark = theme === "dark" || theme === "charcoal";
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "60vh" }}>
      <div className={`absolute inset-0 ${isDark ? "bg-[#1A1714]" : "bg-card"}`}>
        <img src={data.image.url} alt={data.image.alt} className="w-full h-full object-cover opacity-30" />
      </div>
      <div className="absolute inset-0" style={{ background: isDark ? "rgba(26,23,20,0.65)" : "rgba(237,231,220,0.5)" }} />
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[60vh] px-8 py-24">
        {data.tagline && (
          <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-5" style={{ fontFamily: BODY, color: "var(--accent)" }}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            {t(data.tagline)}
          </motion.p>
        )}
        <motion.h1
          className="text-4xl md:text-6xl font-light leading-tight"
          style={{ fontFamily: DISPLAY, fontStyle: "italic", color: isDark ? "#F5F0E8" : "var(--foreground)" }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 1 }}
        >
          {t(data.title)}
        </motion.h1>
        {data.subtitle && (
          <motion.p className="mt-4 text-sm" style={{ fontFamily: BODY, color: isDark ? "rgba(245,240,232,0.45)" : "var(--muted-foreground)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
            {t(data.subtitle)}
          </motion.p>
        )}
        {data.cta && (
          <motion.div className="mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            <HeroCTA cta={data.cta} theme={theme} />
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ── Split Hero (artisan page) ─────────────────────────────────────────────────

function HeroSplit({ data, layout, theme }: { data: HeroBannerData; layout?: string; theme?: Theme }) {
  const t = useT();
  const { navigate } = useRouter();
  const artisan = data.artisanSlug ? artisans[data.artisanSlug] : null;
  const image = artisan ? artisan.portrait : data.image;
  const title = artisan ? artisan.name : t(data.title);
  const chinese = artisan?.chineseName || "";
  const isDark = theme === "dark" || theme === "charcoal";
  const isLeft = layout === "split-left";

  return (
    <section className="flex flex-col md:flex-row" style={{ minHeight: "75vh" }}>
      <div className={`md:w-[55%] overflow-hidden bg-[#1A1714] ${isLeft ? "md:order-1" : "md:order-2"}`} style={{ minHeight: 400 }}>
        <motion.img
          src={image.url} alt={image.alt}
          className="w-full h-full object-cover opacity-85"
          style={{ minHeight: "75vh" }}
          initial={{ scale: 1.05 }} animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
      <div className={`md:w-[45%] flex flex-col justify-center px-10 md:px-16 py-20 ${isDark ? "bg-[#1A1714]" : "bg-card"} ${isLeft ? "md:order-2" : "md:order-1"}`}>
        <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ fontFamily: BODY, color: "var(--accent)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          {data.tagline ? t(data.tagline) : ""}
        </motion.p>
        <motion.h1 className="text-4xl md:text-5xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: isDark ? "#F5F0E8" : "var(--foreground)" }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 1 }}>
          {title}
        </motion.h1>
        {chinese && <p className="mt-1 text-sm tracking-[0.2em]" style={{ fontFamily: BODY, color: isDark ? "rgba(245,240,232,0.4)" : "var(--muted-foreground)" }}>{chinese}</p>}
        {artisan && (
          <motion.div className="mt-8 pt-8 border-t border-border grid grid-cols-2 gap-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            {[["Province", artisan.province], ["Village", artisan.village], ["Technique", artisan.technique], ["Experience", `${artisan.yearsExperience} years`]].map(([k, v]) => (
              <div key={k}>
                <p className="text-[9px] tracking-[0.25em] uppercase mb-1" style={{ fontFamily: BODY, color: isDark ? "rgba(245,240,232,0.35)" : "var(--muted-foreground)" }}>{k}</p>
                <p className="text-xs" style={{ fontFamily: BODY, color: isDark ? "#F5F0E8" : "var(--foreground)" }}>{v}</p>
              </div>
            ))}
          </motion.div>
        )}
        <motion.div className="mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          {artisan ? (
            <button
              className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase hover:gap-4 transition-all duration-300"
              style={{ fontFamily: BODY, color: "var(--accent)" }}
              onClick={() => navigate(`/artisan/${artisan.slug}`)}
            >
              Read Her Story <ArrowRight size={12} />
            </button>
          ) : data.cta ? <HeroCTA cta={data.cta} theme={theme} /> : null}
        </motion.div>
      </div>
    </section>
  );
}

function HeroCTA({ cta, theme }: { cta: { label: Record<string, string>; href: string }; theme?: Theme }) {
  const t = useT();
  const { navigate } = useRouter();
  const isDark = theme === "dark" || theme === "charcoal";
  return (
    <button
      className="flex items-center gap-3 text-xs tracking-[0.25em] uppercase border px-7 py-3.5 transition-all duration-500 hover:border-[rgba(184,150,90,0.6)] hover:bg-[rgba(184,150,90,0.07)]"
      style={{ fontFamily: BODY, color: isDark ? "#F5F0E8" : "var(--foreground)", borderColor: isDark ? "rgba(245,240,232,0.25)" : "rgba(26,23,20,0.2)" }}
      onClick={() => navigate(cta.href.replace("#", ""))}
    >
      {t(cta.label)} <ArrowRight size={13} />
    </button>
  );
}

// ── LandscapeBreak ────────────────────────────────────────────────────────────

export function LandscapeBreak({ data }: { data: Record<string, unknown> }) {
  const t = useT();
  const image = data.image as { url: string; alt: string };
  const caption = data.caption as Record<string, string>;
  return (
    <div className="relative overflow-hidden bg-[#1A1714]" style={{ height: "55vh", minHeight: 320 }}>
      <img src={image.url} alt={image.alt} className="w-full h-full object-cover opacity-65" />
      <div className="absolute inset-0 flex items-end justify-center pb-12">
        <p className="text-[9px] tracking-[0.45em] uppercase" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.38)" }}>
          {t(caption)}
        </p>
      </div>
    </div>
  );
}

// ── Exported HeroBanner ───────────────────────────────────────────────────────

export function HeroBanner({ section }: { section: SectionConfig }) {
  const data = section.data as unknown as HeroBannerData;
  const { layout, theme } = section;

  if (layout === "fullscreen" || !layout) return <HeroFullscreen data={data} />;
  if (layout === "centered") return <HeroCentered data={data} theme={theme} />;
  if (layout === "split-left" || layout === "split-right") return <HeroSplit data={data} layout={layout} theme={theme} />;
  return <HeroFullscreen data={data} />;
}
