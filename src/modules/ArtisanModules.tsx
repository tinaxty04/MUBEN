import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  DISPLAY, BODY, useT, useRouter, useInView, fadeUp, staggerChildren, themeClasses,
  type SectionConfig
} from "../design-system/types";
import { artisans } from "../data/cms";

// ── Artisan Profile (alternating split layout) ────────────────────────────────

export function ArtisanProfile({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.1);
  const { navigate } = useRouter();
  const tc = themeClasses[section.theme || "light"];
  const isLeft = section.layout === "portrait-left";
  const isDark = section.theme === "dark" || section.theme === "charcoal";

  const artisanSlug = section.data.artisanSlug as string;
  const artisan = artisans[artisanSlug];
  if (!artisan) return null;

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col md:flex-row ${isLeft ? "" : "md:flex-row-reverse"}`}
      style={{ minHeight: "68vh" }}
      variants={staggerChildren}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {/* Portrait */}
      <div className="md:w-[58%] overflow-hidden bg-muted relative" style={{ minHeight: 400 }}>
        <motion.img
          src={artisan.portrait.url}
          alt={artisan.portrait.alt}
          className="w-full h-full object-cover"
          style={{ minHeight: "68vh" }}
          initial={{ scale: 1.05 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <div className="absolute bottom-5 left-5 pointer-events-none">
          <span className="text-[5rem] leading-none opacity-10 select-none" style={{ fontFamily: DISPLAY, color: "#F5F0E8" }}>
            {artisan.chineseName}
          </span>
        </div>
      </div>

      {/* Text panel */}
      <div className={`md:w-[42%] flex flex-col justify-center px-10 md:px-16 py-16 md:py-20 ${tc.bg}`}>
        <motion.div variants={fadeUp}>
          <p className="text-[9px] tracking-[0.4em] uppercase mb-2" style={{ fontFamily: BODY, color: "var(--accent)" }}>
            Master Artisan · {artisan.province} Province
          </p>
          <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: isDark ? "#F5F0E8" : "var(--foreground)" }}>
            {artisan.name}
          </h2>
          <p className="text-sm tracking-[0.18em] mt-0.5" style={{ fontFamily: BODY, color: tc.subtext }}>
            {artisan.chineseName}
          </p>
        </motion.div>

        <motion.div className="mt-8 pt-8 border-t grid grid-cols-2 gap-5" style={{ borderColor: "rgba(26,23,20,0.1)" }} variants={fadeUp}>
          {([
            ["Age", `${artisan.age} years`],
            ["Village", artisan.village],
            ["Technique", artisan.technique],
            ["Experience", `${artisan.yearsExperience} years`],
          ] as [string, string][]).map(([label, value]) => (
            <div key={label}>
              <p className="text-[9px] tracking-[0.3em] uppercase mb-1" style={{ fontFamily: BODY, color: tc.subtext }}>{label}</p>
              <p className="text-xs font-light" style={{ fontFamily: BODY, color: isDark ? "#F5F0E8" : "var(--foreground)" }}>{value}</p>
            </div>
          ))}
        </motion.div>

        <motion.p className="mt-7 text-sm leading-loose" style={{ fontFamily: BODY, color: tc.subtext, lineHeight: "1.85" }} variants={fadeUp}>
          {t(artisan.bio)}
        </motion.p>

        {artisan.honors && artisan.honors.length > 0 && (
          <motion.div className="mt-6" variants={fadeUp}>
            {artisan.honors.map((h) => (
              <p key={h} className="text-[10px] tracking-[0.1em] mb-1" style={{ fontFamily: BODY, color: "var(--accent)" }}>· {h}</p>
            ))}
          </motion.div>
        )}

        <motion.button
          className="mt-8 flex items-center gap-2 text-xs tracking-[0.25em] uppercase hover:gap-4 transition-all duration-300 w-fit"
          style={{ fontFamily: BODY, color: "var(--accent)" }}
          variants={fadeUp}
          onClick={() => navigate(`/artisan/${artisan.slug}`)}
        >
          Read Her Full Story <ArrowRight size={12} />
        </motion.button>
      </div>
    </motion.div>
  );
}

// ── Artisan Grid (list view) ──────────────────────────────────────────────────

export function ArtisanGrid({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.1);
  const { navigate } = useRouter();
  const tc = themeClasses[section.theme || "light"];
  const label = (section.data.label || { en: "Our Artisans" }) as Record<string, string>;
  const title = (section.data.title || { en: "The Masters" }) as Record<string, string>;

  return (
    <section className={`${tc.bg} px-8 md:px-14 py-24 md:py-36`}>
      <motion.div
        ref={ref}
        className="max-w-[1300px] mx-auto"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
          {t(label)}
        </motion.p>
        <motion.h2 className="text-4xl md:text-5xl font-light mb-16" style={{ fontFamily: DISPLAY, fontStyle: "italic" }} variants={fadeUp}>
          {t(title)}
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {Object.values(artisans).map((artisan, i) => (
            <motion.button
              key={artisan.slug}
              className="text-left group"
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              onClick={() => navigate(`/artisan/${artisan.slug}`)}
            >
              <div className="overflow-hidden bg-muted mb-5" style={{ aspectRatio: "3/4" }}>
                <motion.img
                  src={artisan.portrait.url}
                  alt={artisan.portrait.alt}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.7 }}
                />
              </div>
              <p className="text-[9px] tracking-[0.3em] uppercase mb-1" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                {artisan.province} · {artisan.technique}
              </p>
              <h3 className="text-xl font-light group-hover:text-accent transition-colors duration-300" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                {artisan.name}
              </h3>
              <p className="text-xs tracking-[0.15em] mt-0.5" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                {artisan.chineseName} · {artisan.yearsExperience} years
              </p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
