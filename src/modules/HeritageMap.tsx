import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DISPLAY, BODY, useT, useRouter, useInView, fadeUp, staggerChildren, type SectionConfig } from "../design-system/types";

// ── Origin data ───────────────────────────────────────────────────────────────

const ORIGINS = [
  {
    id: "yunnan",
    province: "Yunnan",
    chinese: "云南",
    description: "Southwestern plateau at 1,900m elevation. Home to 26 ethnic minorities, each carrying distinct textile vocabularies — Bai brocade, Yi embroidery, Dai silk weaving. The Cangshan mountains provide natural dye plants unavailable anywhere else.",
    artisans: 19,
    techniques: ["Bai Minority Brocade", "Yi Cross-Stitch Embroidery", "Dai Silk Loom"],
    climate: "Highland subtropical — cool dry winters shape fibre tension",
    x: 22, y: 62,
  },
  {
    id: "guizhou",
    province: "Guizhou",
    chinese: "贵州",
    description: "Karst mountain terrain carved by ancient rivers. The Miao and Dong peoples have practiced batik and back-strap weaving here for over two thousand years. Cold-wax indigo resist-dyeing reached its apex in these valleys.",
    artisans: 18,
    techniques: ["Miao Batik Resist-Dyeing", "Dong Back-Strap Loom", "Buyi Indigo Print"],
    climate: "Humid mountain — indigo fermentation thrives in the valley air",
    x: 48, y: 60,
  },
  {
    id: "hunan",
    province: "Hunan",
    chinese: "湖南",
    description: "The Xiang River basin where Tujia brocade (xilankapu) has been produced since the Tang dynasty. Each woven motif is a cosmological record — maps of mountains, river paths, and ancestral memory encoded in thread.",
    artisans: 10,
    techniques: ["Tujia Xilankapu Brocade", "Dong Minority Back-Strap Loom", "Natural Cotton Weave"],
    climate: "Subtropical monsoon — rain feeds the mulberry groves",
    x: 66, y: 54,
  },
];

// ── Simplified China outline (southern focus) ─────────────────────────────────
// Normalised coordinates within a 200×160 viewBox, artistically simplified

const CHINA_PATHS = {
  // Approximate southern China provinces as simplified polygons
  yunnan: "M 18 52 L 12 58 L 14 68 L 22 74 L 30 72 L 36 64 L 34 56 L 28 50 Z",
  guizhou: "M 36 50 L 30 56 L 32 68 L 40 72 L 50 70 L 56 62 L 52 52 L 44 48 Z",
  hunan: "M 58 48 L 52 54 L 54 66 L 62 72 L 72 70 L 78 60 L 74 50 L 66 46 Z",
  // Surrounding regions (muted)
  sichuan: "M 22 28 L 14 38 L 18 50 L 30 52 L 40 46 L 46 36 L 40 26 L 30 24 Z",
  guangxi: "M 40 72 L 34 80 L 44 88 L 58 86 L 62 76 L 54 68 Z",
  guangdong: "M 62 72 L 56 80 L 66 88 L 78 84 L 82 72 L 74 68 Z",
  fujian: "M 90 54 L 82 60 L 84 72 L 92 76 L 100 68 L 96 56 Z",
  zhejiang: "M 92 42 L 84 48 L 86 58 L 96 58 L 104 50 L 100 40 Z",
  jiangxi: "M 72 52 L 64 58 L 66 70 L 76 74 L 84 68 L 84 56 Z",
  chongqing: "M 40 44 L 34 50 L 38 56 L 48 56 L 52 48 L 46 42 Z",
};

// ── Map SVG ───────────────────────────────────────────────────────────────────

function MapSVG({ active, onHover }: { active: string | null; onHover: (id: string | null) => void }) {
  const highlightMap: Record<string, string> = {
    yunnan: "#B8965A",
    guizhou: "#8B7355",
    hunan: "#C9A96E",
  };
  const bgRegions = ["sichuan", "guangxi", "guangdong", "fujian", "zhejiang", "jiangxi", "chongqing"] as const;

  return (
    <svg
      viewBox="0 8 120 88"
      className="w-full h-full"
      style={{ filter: "drop-shadow(0 4px 24px rgba(0,0,0,0.25))" }}
    >
      {/* Background regions */}
      {bgRegions.map((r) => (
        <path
          key={r}
          d={CHINA_PATHS[r]}
          fill="rgba(245,240,232,0.04)"
          stroke="rgba(245,240,232,0.08)"
          strokeWidth="0.4"
        />
      ))}

      {/* Highlighted provinces */}
      {(["yunnan", "guizhou", "hunan"] as const).map((r) => {
        const origin = ORIGINS.find((o) => o.id === r)!;
        const isActive = active === r;
        return (
          <g key={r} style={{ cursor: "pointer" }} onMouseEnter={() => onHover(r)} onMouseLeave={() => onHover(null)}>
            <path
              d={CHINA_PATHS[r]}
              fill={isActive ? highlightMap[r] : "rgba(184,150,90,0.18)"}
              stroke={isActive ? highlightMap[r] : "rgba(184,150,90,0.45)"}
              strokeWidth="0.5"
              style={{ transition: "fill 0.35s ease, stroke 0.35s ease" }}
            />
            {/* Province label */}
            <text
              x={origin.x}
              y={origin.y}
              textAnchor="middle"
              fontSize="2.8"
              fill={isActive ? "#F5F0E8" : "rgba(245,240,232,0.55)"}
              style={{ fontFamily: "'Jost', sans-serif", letterSpacing: "0.05em", transition: "fill 0.35s ease" }}
            >
              {origin.chinese}
            </text>
            {/* Artisan dot */}
            <circle
              cx={origin.x}
              cy={origin.y - 5}
              r={isActive ? 1.8 : 1.2}
              fill={isActive ? "#F5F0E8" : "rgba(184,150,90,0.7)"}
              style={{ transition: "all 0.35s ease" }}
            />
            {/* Pulse ring on active */}
            {isActive && (
              <circle
                cx={origin.x}
                cy={origin.y - 5}
                r={3.5}
                fill="none"
                stroke="rgba(184,150,90,0.45)"
                strokeWidth="0.5"
                style={{ animation: "mapPulse 1.8s ease-out infinite" }}
              />
            )}
          </g>
        );
      })}

      {/* Connecting lines between provinces */}
      <line
        x1={ORIGINS[0].x} y1={ORIGINS[0].y - 5}
        x2={ORIGINS[1].x} y2={ORIGINS[1].y - 5}
        stroke="rgba(184,150,90,0.2)" strokeWidth="0.3" strokeDasharray="1,1.5"
      />
      <line
        x1={ORIGINS[1].x} y1={ORIGINS[1].y - 5}
        x2={ORIGINS[2].x} y2={ORIGINS[2].y - 5}
        stroke="rgba(184,150,90,0.2)" strokeWidth="0.3" strokeDasharray="1,1.5"
      />

      <style>{`@keyframes mapPulse { 0% { r: 2; opacity: 1; } 100% { r: 6; opacity: 0; } }`}</style>
    </svg>
  );
}

// ── Heritage Map Module ───────────────────────────────────────────────────────

export function HeritageMap({ section }: { section: SectionConfig }) {
  const t = useT();
  const { navigate } = useRouter();
  const { ref, inView } = useInView(0.1);
  const [activeOrigin, setActiveOrigin] = useState<string | null>(ORIGINS[0].id);
  const label = (section.data.label || { en: "Where the Craft Lives" }) as Record<string, string>;
  const title = (section.data.title || { en: "Origins" }) as Record<string, string>;
  const active = ORIGINS.find((o) => o.id === activeOrigin) || ORIGINS[0];

  return (
    <section className="bg-[#111009] overflow-hidden">
      <motion.div
        ref={ref}
        className="max-w-[1440px] mx-auto"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Header */}
        <div className="px-8 md:px-14 pt-20 md:pt-28 pb-12">
          <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
            {t(label)}
          </motion.p>
          <motion.h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "#F5F0E8" }} variants={fadeUp}>
            {t(title)}
          </motion.h2>
        </div>

        {/* Map + Detail */}
        <div className="flex flex-col lg:flex-row">
          {/* Province selector (left/top) */}
          <div className="lg:w-[28%] px-8 md:px-14 pb-8 lg:pb-24 flex flex-col justify-center">
            <div className="space-y-0 border-l border-[rgba(245,240,232,0.08)]">
              {ORIGINS.map((origin) => (
                <motion.button
                  key={origin.id}
                  className="w-full text-left pl-6 py-5 pr-4 border-b border-[rgba(245,240,232,0.05)] transition-all duration-300 group"
                  style={{ borderLeftColor: activeOrigin === origin.id ? "var(--accent)" : "transparent", borderLeftWidth: 2, marginLeft: -1 }}
                  onMouseEnter={() => setActiveOrigin(origin.id)}
                  onClick={() => setActiveOrigin(origin.id)}
                  variants={fadeUp}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.3em] uppercase mb-1 transition-colors duration-300"
                        style={{ fontFamily: BODY, color: activeOrigin === origin.id ? "var(--accent)" : "rgba(245,240,232,0.35)" }}>
                        {origin.chinese}
                      </p>
                      <p className="text-lg font-light transition-colors duration-300"
                        style={{ fontFamily: DISPLAY, fontStyle: "italic", color: activeOrigin === origin.id ? "#F5F0E8" : "rgba(245,240,232,0.5)" }}>
                        {origin.province}
                      </p>
                    </div>
                    <p className="text-xs mt-1 flex-shrink-0" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.25)" }}>
                      {origin.artisans} artisans
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Map SVG (center) */}
          <motion.div
            className="lg:w-[40%] flex items-center justify-center py-8 lg:py-16 px-8"
            variants={fadeUp}
          >
            <div className="w-full" style={{ maxWidth: 480 }}>
              <MapSVG active={activeOrigin} onHover={setActiveOrigin} />
            </div>
          </motion.div>

          {/* Detail panel (right/bottom) */}
          <div className="lg:w-[32%] px-8 md:px-14 pb-20 lg:py-20 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <p className="text-[9px] tracking-[0.35em] uppercase mb-2" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                  {active.climate}
                </p>
                <h3 className="text-2xl font-light mb-4" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "#F5F0E8" }}>
                  {active.province} · {active.chinese}
                </h3>
                <p className="text-sm mb-8" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.5)", lineHeight: "1.85" }}>
                  {active.description}
                </p>
                <div className="border-t border-[rgba(245,240,232,0.07)] pt-6 mb-8">
                  <p className="text-[9px] tracking-[0.3em] uppercase mb-3" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.3)" }}>
                    Active Techniques
                  </p>
                  <ul className="space-y-2">
                    {active.techniques.map((tech) => (
                      <li key={tech} className="flex items-center gap-2">
                        <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)", flexShrink: 0, display: "inline-block" }} />
                        <span className="text-xs" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.55)" }}>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase hover:gap-4 transition-all duration-300"
                  style={{ fontFamily: BODY, color: "var(--accent)" }}
                  onClick={() => navigate("/artisans")}
                >
                  Meet the Artisans <ArrowRight size={11} />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom stat strip */}
        <motion.div
          className="border-t border-[rgba(245,240,232,0.06)] mx-8 md:mx-14 py-10 grid grid-cols-3 gap-8"
          variants={fadeUp}
        >
          {[
            ["47", "Master Artisans", "Across all three provinces"],
            ["3", "Provinces", "Yunnan · Guizhou · Hunan"],
            ["12", "Villages", "Each with a distinct craft tradition"],
          ].map(([num, label, sub]) => (
            <div key={label}>
              <p className="text-3xl md:text-4xl font-light mb-1" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "var(--accent)" }}>{num}</p>
              <p className="text-xs tracking-[0.18em] uppercase" style={{ fontFamily: BODY, color: "#F5F0E8" }}>{label}</p>
              <p className="text-[9px] mt-0.5" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.3)" }}>{sub}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
