import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  DISPLAY, BODY, useT, useInView, fadeUp, staggerChildren, themeClasses,
  type Theme, type SectionConfig
} from "../design-system/types";
import { pressQuotes, testimonials } from "../data/cms";

// ── Manifesto ─────────────────────────────────────────────────────────────────

export function Manifesto({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.2);
  const quote = section.data.quote as Record<string, string>;
  const attribution = section.data.attribution as Record<string, string>;

  return (
    <section className="py-32 md:py-48 px-8 md:px-14 bg-background">
      <motion.div
        ref={ref}
        className="max-w-4xl mx-auto text-center"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.blockquote
          className="text-3xl md:text-5xl lg:text-[3.5rem] font-light leading-[1.22] tracking-tight"
          style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "var(--foreground)" }}
          variants={fadeUp}
        >
          {t(quote)}
        </motion.blockquote>
        <motion.div className="mt-12 flex items-center justify-center gap-5" variants={fadeUp}>
          <div className="h-px w-14 bg-accent opacity-50" />
          <p className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
            {t(attribution)}
          </p>
          <div className="h-px w-14 bg-accent opacity-50" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── Editorial Section ─────────────────────────────────────────────────────────

interface EditorialData {
  label?: Record<string, string>;
  title: Record<string, string>;
  body: Record<string, string>;
  pullQuote?: Record<string, string>;
  image: { url: string; alt: string };
  cta?: { label: Record<string, string>; href: string };
}

export function EditorialSection({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.12);
  const data = section.data as unknown as EditorialData;
  const tc = themeClasses[section.theme || "light"];
  const layout = section.layout || "image-right";
  const isImageLeft = layout === "image-left";
  const isDark = section.theme === "dark" || section.theme === "charcoal";

  return (
    <section className={`${tc.bg} overflow-hidden`}>
      <motion.div
        ref={ref}
        className="flex flex-col md:flex-row"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className={`md:w-[50%] overflow-hidden bg-muted ${isImageLeft ? "md:order-1" : "md:order-2"}`} style={{ minHeight: 480 }}>
          <motion.img
            src={data.image.url}
            alt={data.image.alt}
            className="w-full h-full object-cover"
            style={{ minHeight: 480 }}
            initial={{ scale: 1.05 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
          />
        </div>
        <div className={`md:w-[50%] flex flex-col justify-center px-10 md:px-16 py-16 md:py-20 ${isImageLeft ? "md:order-2" : "md:order-1"}`}>
          {data.label && (
            <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
              {t(data.label)}
            </motion.p>
          )}
          <motion.h2 className="text-3xl md:text-4xl font-light mb-6" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: isDark ? "#F5F0E8" : "var(--foreground)" }} variants={fadeUp}>
            {t(data.title)}
          </motion.h2>
          {data.pullQuote && (
            <motion.blockquote className="border-l-2 border-accent pl-5 mb-7 text-lg italic leading-snug" style={{ fontFamily: DISPLAY, color: isDark ? "#F5F0E8" : "var(--foreground)" }} variants={fadeUp}>
              {t(data.pullQuote)}
            </motion.blockquote>
          )}
          <motion.div className="space-y-4 mb-6" variants={fadeUp}>
            {t(data.body).split("\n\n").map((para, i) => (
              <p key={i} className="text-sm" style={{ fontFamily: BODY, color: tc.subtext, lineHeight: "1.9" }}>
                {para}
              </p>
            ))}
          </motion.div>
          {data.cta && (
            <motion.a href={data.cta.href} className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase hover:gap-4 transition-all duration-300 w-fit" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
              {t(data.cta.label)} →
            </motion.a>
          )}
        </div>
      </motion.div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────

export function TestimonialsSection({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.15);
  const [active, setActive] = useState(0);
  const tc = themeClasses[section.theme || "light"];
  const isDark = section.theme === "dark" || section.theme === "charcoal";
  const label = section.data.label as Record<string, string>;

  const prev = () => setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className={`${tc.bg} py-24 md:py-36 px-8 md:px-14`}>
      <motion.div
        ref={ref}
        className="max-w-[900px] mx-auto text-center"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-12" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
          {t(label)}
        </motion.p>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <blockquote
              className="text-2xl md:text-3xl font-light leading-relaxed mb-8"
              style={{ fontFamily: DISPLAY, fontStyle: "italic", color: isDark ? "#F5F0E8" : "var(--foreground)" }}
            >
              {t(testimonials[active].quote)}
            </blockquote>
            <p className="text-xs tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: "var(--accent)" }}>
              {testimonials[active].attribution}
            </p>
            {testimonials[active].role && (
              <p className="text-[10px] tracking-[0.1em] mt-1" style={{ fontFamily: BODY, color: tc.subtext }}>
                {testimonials[active].role}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center justify-center gap-8 mt-12">
          <button onClick={prev} className="opacity-40 hover:opacity-100 transition-opacity" aria-label="Previous">
            <ChevronLeft size={18} color={isDark ? "#F5F0E8" : "var(--foreground)"} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className="transition-all duration-300"
                onClick={() => setActive(i)}
                style={{ width: i === active ? 20 : 6, height: 2, background: i === active ? "var(--accent)" : isDark ? "rgba(245,240,232,0.25)" : "var(--muted)" }}
              />
            ))}
          </div>
          <button onClick={next} className="opacity-40 hover:opacity-100 transition-opacity" aria-label="Next">
            <ChevronRight size={18} color={isDark ? "#F5F0E8" : "var(--foreground)"} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}

// ── Press Feature ─────────────────────────────────────────────────────────────

export function PressFeature({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.15);
  const tc = themeClasses[section.theme || "warm"];
  const label = section.data.label as Record<string, string>;

  return (
    <section className={`${tc.bg} py-20 md:py-28 px-8 md:px-14 border-t border-b ${tc.border}`}>
      <motion.div
        ref={ref}
        className="max-w-[1300px] mx-auto"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.p className="text-[10px] tracking-[0.4em] uppercase text-center mb-14" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }} variants={fadeUp}>
          {t(label)}
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {pressQuotes.slice(0, 3).map((item, i) => (
            <motion.div key={item.pub} className="flex flex-col gap-4" variants={fadeUp} transition={{ delay: i * 0.1 }}>
              <p className="text-xs tracking-[0.3em] uppercase" style={{ fontFamily: BODY, color: "var(--accent)" }}>{item.pub}</p>
              <p className="text-lg font-light italic" style={{ fontFamily: DISPLAY, color: "var(--foreground)", lineHeight: "1.45" }}>
                "{item.quote}"
              </p>
            </motion.div>
          ))}
        </div>
        <motion.div className="mt-14 pt-10 border-t border-border flex flex-wrap gap-10 md:gap-16 justify-center items-center" variants={fadeUp}>
          {pressQuotes.map((item) => (
            <p key={item.pub} className="text-[10px] tracking-[0.35em] uppercase" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
              {item.pub}
            </p>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
