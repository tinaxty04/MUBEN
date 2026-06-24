import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  DISPLAY, BODY, useT, useInView, fadeUp, staggerChildren, themeClasses,
  type SectionConfig
} from "../design-system/types";
import { impactStats, processSteps, IMGS } from "../data/cms";

// ── Impact Metrics ────────────────────────────────────────────────────────────

export function ImpactMetrics({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.12);
  const label = section.data.label as Record<string, string>;
  const title = section.data.title as Record<string, string>;
  const body = section.data.body as Record<string, string>;

  return (
    <section className="bg-[#111009] py-24 md:py-36 px-8 md:px-14">
      <motion.div
        ref={ref}
        className="max-w-[1300px] mx-auto"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-0 md:items-center mb-20">
          <motion.div variants={fadeUp}>
            <p className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ fontFamily: BODY, color: "var(--accent)" }}>
              {t(label)}
            </p>
            <h2 className="text-4xl md:text-5xl font-light leading-snug" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "#F5F0E8" }}>
              {t(title)}
            </h2>
          </motion.div>
          <motion.p className="text-sm max-w-md" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.45)", lineHeight: "1.9" }} variants={fadeUp}>
            {t(body)}
          </motion.p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[rgba(245,240,232,0.06)] pt-14">
          {impactStats.map((stat, i) => (
            <motion.div key={stat.number} variants={fadeUp} transition={{ delay: i * 0.08 }}>
              <p className="text-5xl md:text-6xl font-light mb-2" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "var(--accent)" }}>
                {stat.number}
              </p>
              <p className="text-xs tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: "#F5F0E8" }}>{t(stat.label)}</p>
              {stat.sub && (
                <p className="text-[10px] tracking-[0.1em] mt-1" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.32)" }}>{t(stat.sub)}</p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ── Sustainability Section ────────────────────────────────────────────────────

export function SustainabilitySection({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.12);
  const tc = themeClasses[section.theme || "warm"];
  const label = section.data.label as Record<string, string>;
  const title = section.data.title as Record<string, string>;
  const points = section.data.points as Record<string, string>[];
  const image = (section.data.image as { url: string; alt: string }) || IMGS.process;

  return (
    <section className={`${tc.bg} overflow-hidden`}>
      <motion.div
        ref={ref}
        className="flex flex-col md:flex-row"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className="md:w-[48%] overflow-hidden bg-muted" style={{ minHeight: 480 }}>
          <motion.img
            src={image.url} alt={image.alt}
            className="w-full h-full object-cover"
            style={{ minHeight: 480 }}
            initial={{ scale: 1.05 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
          />
        </div>
        <div className="md:w-[52%] flex flex-col justify-center px-10 md:px-16 py-16 md:py-20">
          <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
            {t(label)}
          </motion.p>
          <motion.h2 className="text-3xl md:text-4xl font-light mb-10" style={{ fontFamily: DISPLAY, fontStyle: "italic" }} variants={fadeUp}>
            {t(title)}
          </motion.h2>
          <div className="space-y-6">
            {points.map((point, i) => (
              <motion.div key={i} className="flex gap-4 items-start pb-5 border-b border-border" variants={fadeUp} transition={{ delay: i * 0.08 }}>
                <span className="text-sm flex-shrink-0 mt-0.5" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "var(--accent)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm" style={{ fontFamily: BODY, color: "var(--muted-foreground)", lineHeight: "1.75" }}>
                  {t(point)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// ── Step images (one per act) ─────────────────────────────────────────────────
const STEP_IMAGES = [
  { url: "https://images.unsplash.com/photo-1518019671582-55004f1bc9ab?w=700&fit=crop&auto=format&q=82", alt: "Natural linen and raw cotton fibre" },
  { url: "https://images.unsplash.com/photo-1604690078253-f73b6fbfcbd1?w=700&fit=crop&auto=format&q=82", alt: "Deep indigo textile batik technique" },
  { url: "https://images.unsplash.com/photo-1565539433134-f41a89c7346e?w=700&fit=crop&auto=format&q=82", alt: "Fine woven grey textile thread texture" },
  { url: "https://images.unsplash.com/photo-1707978932202-751b08324daf?w=700&fit=crop&auto=format&q=82", alt: "Ancient wooden weaving loom with silk threads" },
  { url: "https://images.unsplash.com/photo-1705290304455-35ffb433f560?w=700&fit=crop&auto=format&q=82", alt: "Close-up layered woven cloth, natural tones" },
  { url: "https://images.unsplash.com/photo-1758542988969-39a10168b2ce?w=700&fit=crop&auto=format&q=82", alt: "Finished handcrafted textile piece" },
];

const STEP_DURATION = ["3 – 7 days", "4 – 6 days", "10 – 14 days", "30 – 60 days", "7 days", "2 days"];

// ── Process Timeline ──────────────────────────────────────────────────────────

export function ProcessTimeline({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.08);
  const [active, setActive] = useState(0);
  const label = section.data.label as Record<string, string>;
  const title = section.data.title as Record<string, string>;
  const total = processSteps.length;

  return (
    <section className="bg-[#111009] overflow-hidden">
      {/* Header */}
      <div className="px-8 md:px-14 pt-20 md:pt-28 pb-0">
        <motion.div
          ref={ref}
          variants={staggerChildren}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
            {t(label)}
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <motion.h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "#F5F0E8" }} variants={fadeUp}>
              {t(title)}
            </motion.h2>
            <motion.p className="text-sm" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.35)" }} variants={fadeUp}>
              {active + 1} / {total}
            </motion.p>
          </div>

          {/* Progress rail */}
          <motion.div className="flex gap-0 mb-0" variants={fadeUp}>
            {processSteps.map((_, i) => (
              <button
                key={i}
                className="flex-1 h-px transition-all duration-500 relative"
                style={{ background: i <= active ? "var(--accent)" : "rgba(245,240,232,0.1)" }}
                onClick={() => setActive(i)}
              >
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 transition-all duration-300"
                  style={{
                    width: i === active ? 8 : 4,
                    height: i === active ? 8 : 4,
                    borderRadius: "50%",
                    background: i <= active ? "var(--accent)" : "rgba(245,240,232,0.2)",
                    marginLeft: -4,
                  }}
                />
              </button>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Main content: image + detail */}
      <div className="flex flex-col lg:flex-row">
        {/* Step image */}
        <div className="lg:w-[52%] overflow-hidden bg-[#1A1714]" style={{ minHeight: 420 }}>
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={STEP_IMAGES[active].url}
              alt={STEP_IMAGES[active].alt}
              className="w-full h-full object-cover"
              style={{ minHeight: 420 }}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </AnimatePresence>
        </div>

        {/* Step list + detail */}
        <div className="lg:w-[48%] flex flex-col">
          {/* Step selector tabs */}
          <div className="grid grid-cols-3 md:grid-cols-6 border-b border-[rgba(245,240,232,0.07)]">
            {processSteps.map((step, i) => (
              <button
                key={step.num}
                className="py-4 text-center border-r border-[rgba(245,240,232,0.05)] transition-all duration-300 last:border-r-0"
                style={{ background: i === active ? "rgba(184,150,90,0.08)" : "transparent" }}
                onClick={() => setActive(i)}
              >
                <span
                  className="text-base transition-colors duration-300"
                  style={{ fontFamily: DISPLAY, fontStyle: "italic", color: i === active ? "var(--accent)" : "rgba(245,240,232,0.25)" }}
                >
                  {step.num}
                </span>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="flex-1 px-8 md:px-12 py-10 md:py-14 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-[9px] tracking-[0.3em] uppercase mb-1" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                      Act {active + 1} of {total}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "#F5F0E8" }}>
                      {processSteps[active].en}
                    </h3>
                    <p className="text-xs tracking-[0.12em] mt-1" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.38)" }}>
                      {processSteps[active].zh}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.3)" }}>Duration</p>
                    <p className="text-sm" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "var(--accent)" }}>
                      {STEP_DURATION[active]}
                    </p>
                  </div>
                </div>

                <p className="text-sm mb-8" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.52)", lineHeight: "1.9" }}>
                  {t(processSteps[active].desc)}
                </p>

                {/* Navigation */}
                <div className="flex items-center gap-6">
                  <button
                    className="text-[10px] tracking-[0.25em] uppercase disabled:opacity-20 transition-opacity hover:text-accent"
                    style={{ fontFamily: BODY, color: "rgba(245,240,232,0.5)" }}
                    disabled={active === 0}
                    onClick={() => setActive((i) => Math.max(0, i - 1))}
                  >
                    ← Previous
                  </button>
                  <div className="flex-1 h-px" style={{ background: "rgba(245,240,232,0.07)" }} />
                  <button
                    className="text-[10px] tracking-[0.25em] uppercase disabled:opacity-20 transition-opacity hover:text-accent"
                    style={{ fontFamily: BODY, color: "rgba(245,240,232,0.5)" }}
                    disabled={active === total - 1}
                    onClick={() => setActive((i) => Math.min(total - 1, i + 1))}
                  >
                    Next →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
