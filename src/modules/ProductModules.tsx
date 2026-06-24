import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Award, ShoppingBag, Check } from "lucide-react";
import {
  DISPLAY, BODY, useT, useRouter, useInView, fadeUp, staggerChildren, themeClasses,
  type SectionConfig
} from "../design-system/types";
import { products, artisans } from "../data/cms";
import { useCart } from "../contexts/CartContext";

// ── Product Card ──────────────────────────────────────────────────────────────

function ProductCard({ slug, index }: { slug: string; index: number }) {
  const t = useT();
  const { navigate } = useRouter();
  const { ref, inView } = useInView(0.08);
  const [hovered, setHovered] = useState(false);
  const { addItem, items } = useCart();
  const inCart = items.some((i) => i.productSlug === slug);
  const product = products[slug];
  if (!product) return null;
  const artisan = artisans[product.artisanSlug];
  const price = `$${product.price}`;

  return (
    <motion.div
      ref={ref}
      className="cursor-pointer"
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.85 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/product/${slug}`)}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-muted" style={{ aspectRatio: "3/4" }}>
        <motion.img
          src={product.images[0].url}
          alt={product.images[0].alt}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <div
          className="absolute inset-0 flex flex-col justify-between p-5 transition-opacity duration-500"
          style={{ background: "linear-gradient(to top, rgba(10,9,8,0.72) 0%, transparent 45%)", opacity: hovered ? 1 : 0.55 }}
        >
          <div className="flex justify-between items-start">
            <span
              className="text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 border"
              style={{ fontFamily: BODY, color: "rgba(184,150,90,0.9)", borderColor: "rgba(184,150,90,0.4)", background: "rgba(10,9,8,0.45)" }}
            >
              {product.edition}
            </span>
            <span className="text-[9px] tracking-[0.18em]" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.38)" }}>
              {product.id}
            </span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="pt-5 pb-7 border-b border-border">
        <div className="flex justify-between items-start mb-2.5">
          <div>
            <h3 className="text-lg font-light leading-tight" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
              {t(product.name)}
            </h3>
            <p className="text-[10px] tracking-[0.15em] mt-0.5" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
              {t(product.name) !== (product.name as { zh?: string }).zh ? (product.name as { zh?: string }).zh : ""}
            </p>
          </div>
          <p className="text-base font-light" style={{ fontFamily: DISPLAY, color: "var(--accent)" }}>{price}</p>
        </div>
        <div className="flex gap-5 mt-3.5">
          {[
            ["Artisan", artisan?.name],
            ["Origin", product.village],
            ["Time", `${product.creationDays} days`],
          ].map(([k, v]) => v && (
            <div key={k}>
              <p className="text-[9px] tracking-[0.22em] uppercase" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>{k}</p>
              <p className="text-[10px] mt-0.5" style={{ fontFamily: BODY }}>{v}</p>
            </div>
          ))}
        </div>
        {/* Action row */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            className="flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase hover:text-accent transition-colors duration-300"
            style={{ fontFamily: BODY, color: "var(--foreground)" }}
            onClick={(e) => { e.stopPropagation(); navigate(`/product/${slug}`); }}
          >
            View <ArrowRight size={10} />
          </button>
          <button
            className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase px-3 py-2 border transition-all duration-300"
            style={{
              fontFamily: BODY,
              borderColor: inCart ? "var(--accent)" : "rgba(26,23,20,0.2)",
              color: inCart ? "var(--accent)" : "var(--foreground)",
              background: inCart ? "rgba(184,150,90,0.06)" : "transparent",
            }}
            onClick={(e) => { e.stopPropagation(); addItem(slug); }}
          >
            {inCart ? <><Check size={10} /> Added</> : <><ShoppingBag size={10} /> Add</>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Product Showcase (grid-3, grid-2, single feature) ────────────────────────

export function ProductShowcase({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.08);
  const tc = themeClasses[section.theme || "light"];
  const label = section.data.label as Record<string, string>;
  const title = section.data.title as Record<string, string>;
  const subtitle = section.data.subtitle as Record<string, string> | undefined;
  const productSlugs = section.data.productSlugs as string[] | undefined;
  const artisanSlug = section.data.artisanSlug as string | undefined;

  const slugs = productSlugs || (artisanSlug
    ? Object.values(products).filter((p) => p.artisanSlug === artisanSlug).map((p) => p.slug)
    : Object.keys(products).slice(0, 3));

  const cols = section.layout === "grid-2" ? "md:grid-cols-2" : "md:grid-cols-3";

  return (
    <section id="collection" className={`${tc.bg} px-8 md:px-14 py-24 md:py-36`}>
      <motion.div
        ref={ref}
        className="max-w-[1300px] mx-auto"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
              {t(label)}
            </motion.p>
            <motion.h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic" }} variants={fadeUp}>
              {t(title)}
            </motion.h2>
          </div>
          {subtitle && (
            <motion.p className="text-sm max-w-xs" style={{ fontFamily: BODY, color: tc.subtext, lineHeight: "1.8" }} variants={fadeUp}>
              {t(subtitle)}
            </motion.p>
          )}
        </div>
        <div className={`grid grid-cols-1 ${cols} gap-8 md:gap-10`}>
          {slugs.map((slug, i) => <ProductCard key={slug} slug={slug} index={i} />)}
        </div>
        <motion.div className="mt-14 text-center" variants={fadeUp}>
          <a href="#/collection" className="inline-flex items-center gap-3 text-xs tracking-[0.3em] uppercase border border-foreground/20 px-10 py-4 hover:border-accent/60 hover:bg-accent/5 transition-all duration-400"
            style={{ fontFamily: BODY }}>
            View Full Archive <ArrowRight size={12} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── Collection Gallery with filter ───────────────────────────────────────────

const FILTER_MAP: Record<string, string[]> = {
  All: Object.keys(products),
  Bags: Object.keys(products).filter((s) => products[s].category === "bag"),
  "Scarves & Wraps": Object.keys(products).filter((s) => products[s].category === "scarf"),
  Textiles: Object.keys(products).filter((s) => products[s].category === "textile"),
  Home: Object.keys(products).filter((s) => products[s].category === "home"),
};

export function CollectionGallery({ section }: { section: SectionConfig }) {
  const t = useT();
  const tc = themeClasses[section.theme || "light"];
  const filters = (section.data.filters as string[] | undefined) || Object.keys(FILTER_MAP);
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleSlugs = FILTER_MAP[activeFilter] || Object.keys(products);

  return (
    <section className={`${tc.bg} px-8 md:px-14 py-24`}>
      <div className="max-w-[1300px] mx-auto">
        {/* Filter bar */}
        <div className="flex flex-wrap gap-1 mb-16 border-b border-border pb-6">
          {filters.map((f) => (
            <button
              key={f}
              className="px-5 py-2 text-[10px] tracking-[0.25em] uppercase transition-all duration-300"
              style={{
                fontFamily: BODY,
                color: f === activeFilter ? "var(--foreground)" : "var(--muted-foreground)",
                borderBottom: f === activeFilter ? "1px solid var(--foreground)" : "1px solid transparent",
              }}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        {/* Responsive grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {visibleSlugs.length > 0 ? (
            visibleSlugs.map((slug, i) => <ProductCard key={slug} slug={slug} index={i} />)
          ) : (
            <div className="col-span-3 text-center py-20">
              <p className="text-sm italic" style={{ fontFamily: DISPLAY, color: "var(--muted-foreground)" }}>No works in this category at this time.</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// ── Product Detail Page ───────────────────────────────────────────────────────

export function ProductDetailPage({ slug }: { slug: string }) {
  const t = useT();
  const { navigate } = useRouter();
  const { addItem, items } = useCart();
  const inCart = items.some((i) => i.productSlug === slug);
  const product = products[slug];
  if (!product) return <div className="pt-32 text-center">Product not found.</div>;
  const artisan = artisans[product.artisanSlug];
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="bg-background pt-20">
      {/* Main product split */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Images */}
        <div className="lg:w-[55%] sticky top-0" style={{ height: "100lvh" }}>
          <div className="w-full h-full overflow-hidden bg-muted relative">
            <motion.img
              key={activeImg}
              src={product.images[activeImg].url}
              alt={product.images[activeImg].alt}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              style={{ minHeight: 600 }}
            />
            <div className="absolute top-6 left-6">
              <span className="text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 border" style={{ fontFamily: BODY, color: "rgba(184,150,90,0.9)", borderColor: "rgba(184,150,90,0.45)", background: "rgba(10,9,8,0.4)" }}>
                {product.edition}
              </span>
            </div>
            {product.images.length > 1 && (
              <div className="absolute bottom-6 left-6 flex gap-2">
                {product.images.map((_, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className="w-8 h-0.5 transition-all duration-300"
                    style={{ background: i === activeImg ? "var(--accent)" : "rgba(245,240,232,0.3)" }} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="lg:w-[45%] px-10 md:px-16 py-20 flex flex-col justify-center">
          <p className="text-[9px] tracking-[0.4em] uppercase mb-2" style={{ fontFamily: BODY, color: "var(--accent)" }}>
            {product.id} · {product.edition}
          </p>
          <h1 className="text-3xl md:text-4xl font-light mb-1" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
            {t(product.name)}
          </h1>
          <p className="text-sm tracking-[0.15em] mb-8" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
            {(product.name as { zh?: string }).zh}
          </p>
          <p className="text-3xl font-light mb-10" style={{ fontFamily: DISPLAY, color: "var(--accent)" }}>
            ${product.price}
          </p>

          {/* Acquire CTA */}
          <button
            className="w-full py-4 text-xs tracking-[0.35em] uppercase transition-all duration-400 mb-3 flex items-center justify-center gap-2"
            style={{
              fontFamily: BODY,
              background: inCart ? "var(--accent)" : "var(--foreground)",
              color: inCart ? "#111009" : "var(--primary-foreground)",
            }}
            onClick={() => { addItem(slug); }}
          >
            {inCart ? <><Check size={13} /> Added to Basket — View Basket</> : <><ShoppingBag size={13} /> Add to Basket</>}
          </button>
          <button
            className="w-full py-3 text-xs tracking-[0.28em] uppercase border border-foreground/20 hover:border-foreground/50 transition-all duration-300 mb-4"
            style={{ fontFamily: BODY }}
            onClick={() => { addItem(slug); navigate("/checkout"); }}
          >
            Buy Now
          </button>
          <p className="text-[10px] tracking-[0.15em] text-center mb-12" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
            One-time purchase · Certificate of Authenticity included · Ships in archival packaging
          </p>

          {/* Provenance data */}
          <div className="border-t border-border pt-8 space-y-6">
            {[
              { label: "Artisan", value: artisan ? `${artisan.name} (${artisan.chineseName})` : product.artisanSlug },
              { label: "Village of Origin", value: `${product.village}, ${product.province}` },
              { label: "Craft Technique", value: product.technique },
              { label: "Materials", value: t(product.materials) },
              { label: "Creation Time", value: `${product.creationDays} days` },
              { label: "Year", value: String(product.year) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-start gap-6 pb-4 border-b border-border/50">
                <p className="text-[9px] tracking-[0.3em] uppercase flex-shrink-0" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>{label}</p>
                <p className="text-xs text-right" style={{ fontFamily: BODY }}>{value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mt-8">
            <p className="text-[9px] tracking-[0.3em] uppercase mb-4" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>About This Work</p>
            <p className="text-sm leading-loose" style={{ fontFamily: BODY, color: "var(--muted-foreground)", lineHeight: "1.85" }}>
              {t(product.description)}
            </p>
          </div>

          {/* Certificate badge */}
          <div className="mt-10 flex items-center gap-3 border border-accent/30 px-5 py-3.5">
            <Award size={16} color="var(--accent)" />
            <div>
              <p className="text-[9px] tracking-[0.25em] uppercase" style={{ fontFamily: BODY, color: "var(--accent)" }}>Certificate of Authenticity</p>
              <p className="text-[10px] mt-0.5" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>Hand-signed by {artisan?.name || "the artisan"} · Includes GPS provenance data</p>
            </div>
          </div>

          {/* Artisan link */}
          {artisan && (
            <button className="mt-6 flex items-center gap-2 text-xs tracking-[0.2em] uppercase hover:gap-4 transition-all duration-300 w-fit" style={{ fontFamily: BODY, color: "var(--accent)" }}
              onClick={() => navigate(`/artisan/${artisan.slug}`)}>
              About {artisan.name} <ArrowRight size={11} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Limited Edition Launch ────────────────────────────────────────────────────

export function LimitedEditionLaunch({ section }: { section: SectionConfig }) {
  const t = useT();
  const { ref, inView } = useInView(0.15);
  const tc = themeClasses[section.theme || "dark"];
  const isDark = section.theme === "dark" || section.theme === "charcoal";
  const label = section.data.label as Record<string, string>;
  const title = section.data.title as Record<string, string>;
  const slug = (section.data.productSlug as string) || Object.keys(products)[0];
  const product = products[slug];
  if (!product) return null;

  return (
    <section className={`${tc.bg} py-24 md:py-36 px-8 md:px-14`}>
      <motion.div
        ref={ref}
        className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        variants={staggerChildren}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div className="overflow-hidden bg-muted" style={{ aspectRatio: "3/4" }} variants={fadeUp}>
          <img src={product.images[0].url} alt={product.images[0].alt} className="w-full h-full object-cover" />
        </motion.div>
        <div>
          <motion.p className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ fontFamily: BODY, color: "var(--accent)" }} variants={fadeUp}>
            {t(label)}
          </motion.p>
          <motion.h2 className="text-4xl md:text-5xl font-light mb-3" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: isDark ? "#F5F0E8" : "var(--foreground)" }} variants={fadeUp}>
            {t(title)}
          </motion.h2>
          <motion.p className="text-sm mb-8" style={{ fontFamily: BODY, color: tc.subtext, lineHeight: "1.8" }} variants={fadeUp}>
            {t(product.description)}
          </motion.p>
          <motion.div variants={fadeUp}>
            <p className="text-2xl font-light mb-6" style={{ fontFamily: DISPLAY, color: "var(--accent)" }}>
              ${product.price}
            </p>
            <p className="text-[9px] tracking-[0.3em] uppercase mb-4" style={{ fontFamily: BODY, color: isDark ? "rgba(245,240,232,0.35)" : "var(--muted-foreground)" }}>
              {product.edition} · Available Now
            </p>
            <a href={`#/product/${slug}`} className="inline-flex items-center gap-3 text-xs tracking-[0.28em] uppercase border px-8 py-3.5 hover:border-accent/60 hover:bg-accent/6 transition-all duration-400"
              style={{ fontFamily: BODY, color: isDark ? "#F5F0E8" : "var(--foreground)", borderColor: isDark ? "rgba(245,240,232,0.22)" : "rgba(26,23,20,0.2)" }}>
              Acquire This Piece <ArrowRight size={12} />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
