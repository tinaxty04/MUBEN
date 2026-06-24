import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  DISPLAY, BODY, useT, useRouter, useInView, fadeUp, staggerChildren, themeClasses,
  type SectionConfig
} from "../design-system/types";
import { articles, IMGS } from "../data/cms";

// ── Journal Feature ───────────────────────────────────────────────────────────

export function JournalFeature({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.1);
  const { navigate } = useRouter();
  const tc = themeClasses[section.theme || "light"];
  const label = section.data.label as Record<string, string>;
  const title = section.data.title as Record<string, string>;
  const articleSlugs = (section.data.articleSlugs as string[]) || Object.keys(articles);

  return (
    <section className={`${tc.bg} px-8 md:px-14 py-24 md:py-36`}>
      <motion.div
        ref={ref}
        className="max-w-[1300px] mx-auto"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
              {t(label)}
            </motion.p>
            <motion.h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic" }} variants={fadeUp}>
              {t(title)}
            </motion.h2>
          </div>
          <motion.button
            className="text-xs tracking-[0.25em] uppercase flex items-center gap-2 hover:gap-4 transition-all duration-300"
            style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}
            variants={fadeUp}
            onClick={() => navigate("/journal")}
          >
            All Issues <ArrowRight size={11} />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-border">
          {articleSlugs.map((slug, i) => {
            const article = articles[slug];
            if (!article) return null;
            return (
              <motion.button
                key={slug}
                className="group text-left px-0 md:px-8 first:pl-0 last:pr-0 py-6 md:py-0"
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/journal/${slug}`)}
              >
                <div className="overflow-hidden bg-muted mb-6" style={{ aspectRatio: "4/3" }}>
                  <motion.img
                    src={article.coverImage.url}
                    alt={article.coverImage.alt}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.7 }}
                  />
                </div>
                <p className="text-[9px] tracking-[0.3em] uppercase mb-3 flex items-center gap-3" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                  {article.category}
                  <span style={{ color: "var(--muted-foreground)" }}>·</span>
                  <span style={{ color: "var(--muted-foreground)" }}>{article.readTime} min</span>
                </p>
                <h3 className="text-lg font-light mb-3 leading-snug group-hover:text-accent transition-colors duration-300" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                  {t(article.title)}
                </h3>
                <p className="text-xs leading-loose" style={{ fontFamily: BODY, color: "var(--muted-foreground)", lineHeight: "1.8" }}>
                  {t(article.excerpt)}
                </p>
                <p className="mt-4 text-[9px] tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                  {article.date}
                </p>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

// ── Newsletter Signup ─────────────────────────────────────────────────────────

export function NewsletterSignup({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.2);
  const tc = themeClasses[section.theme || "charcoal"];
  const isDark = section.theme === "dark" || section.theme === "charcoal";
  const title = section.data.title as Record<string, string>;
  const body = section.data.body as Record<string, string>;
  const placeholder = (section.data.placeholder as Record<string, string>) || { en: "Your email address" };
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className={`${tc.bg} relative overflow-hidden`}>
      <div className="absolute inset-0 pointer-events-none">
        <img src={IMGS.texture.url} alt="" className="w-full h-full object-cover opacity-10" />
      </div>
      <motion.div
        ref={ref}
        className="relative z-10 flex flex-col items-center text-center px-8 md:px-14 py-28 md:py-40"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-5" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
          {t(title)}
        </motion.p>
        <motion.h2 className="text-4xl md:text-5xl font-light mb-5 max-w-xl leading-tight" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: isDark ? "#F5F0E8" : "var(--foreground)" }} variants={fadeUp}>
          {t(title)}
        </motion.h2>
        <motion.p className="text-sm max-w-md mb-12" style={{ fontFamily: BODY, color: tc.subtext, lineHeight: "1.85" }} variants={fadeUp}>
          {t(body)}
        </motion.p>
        <motion.form onSubmit={handleSubmit} className="w-full max-w-md" variants={fadeUp}>
          {submitted ? (
            <motion.p
              className="text-sm tracking-[0.1em] py-5 border-b border-accent/40"
              style={{ fontFamily: BODY, color: "var(--accent)" }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {t({ en: "You are now part of the archive.", zh: "您已加入档案馆。" })}
            </motion.p>
          ) : (
            <div className="flex border-b border-[rgba(245,240,232,0.2)] focus-within:border-accent/50 transition-colors duration-400">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t(placeholder)}
                required
                className="flex-1 bg-transparent py-4 text-sm outline-none"
                style={{ fontFamily: BODY, color: isDark ? "#F5F0E8" : "var(--foreground)", ["--tw-placeholder-color" as string]: tc.subtext }}
              />
              <button type="submit" className="text-[10px] tracking-[0.28em] uppercase pl-6 hover:text-accent transition-colors duration-300" style={{ fontFamily: BODY, color: isDark ? "rgba(245,240,232,0.55)" : "var(--muted-foreground)" }}>
                {t({ en: "Subscribe", zh: "订阅" })}
              </button>
            </div>
          )}
          <p className="mt-4 text-[9px] tracking-[0.15em]" style={{ fontFamily: BODY, color: isDark ? "rgba(245,240,232,0.18)" : "var(--muted-foreground)" }}>
            {t({ en: "No frequency. No algorithms. Only what matters.", zh: "无固定频率。无算法推送。只有真正重要的内容。" })}
          </p>
        </motion.form>
      </motion.div>
    </section>
  );
}

// ── Artisan Dispatch (editorial) ──────────────────────────────────────────────

export function EditorialFullBleed({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.15);
  const { navigate } = useRouter();
  const feature = Object.values(articles)[0];
  if (!feature) return null;

  return (
    <section className="relative overflow-hidden bg-[#1A1714]" style={{ minHeight: "70vh" }}>
      <div className="absolute inset-0">
        <img src={feature.coverImage.url} alt={feature.coverImage.alt} className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,9,8,0.9) 0%, rgba(10,9,8,0.35) 100%)" }} />
      </div>
      <motion.div
        ref={ref}
        className="relative z-10 flex flex-col justify-center h-full min-h-[70vh] px-10 md:px-20 py-20"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-5" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
          {feature.category} · {feature.date}
        </motion.p>
        <motion.h2 className="text-4xl md:text-6xl font-light max-w-2xl leading-tight mb-6" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "#F5F0E8" }} variants={fadeUp}>
          {t(feature.title)}
        </motion.h2>
        <motion.p className="text-sm max-w-lg mb-8" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.5)", lineHeight: "1.85" }} variants={fadeUp}>
          {t(feature.excerpt)}
        </motion.p>
        <motion.button
          className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase hover:gap-4 transition-all duration-300 w-fit"
          style={{ fontFamily: BODY, color: "var(--accent)" }}
          variants={fadeUp}
          onClick={() => navigate(`/journal/${feature.slug}`)}
        >
          Read the Full Story <ArrowRight size={12} />
        </motion.button>
      </motion.div>
    </section>
  );
}
