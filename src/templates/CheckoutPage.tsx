import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Lock, ArrowRight, Check, ExternalLink } from "lucide-react";
import { DISPLAY, BODY, useRouter } from "../design-system/types";
import { useCart } from "../contexts/CartContext";
import { useShopifyData } from "../shopify/provider";
import { artisans as mockArtisans } from "../data/cms";

type Step = "review" | "contact" | "payment" | "confirmed";

const FIELD = "w-full bg-transparent border-b border-border py-3.5 text-sm outline-none focus:border-foreground transition-colors duration-300 placeholder:text-muted-foreground";
const LABEL = "text-[9px] tracking-[0.3em] uppercase mb-1.5 block";

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={LABEL} style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>{label}</label>
      {children}
    </div>
  );
}

// ── Step indicator ────────────────────────────────────────────────────────────

function StepBar({ step }: { step: Step }) {
  const steps: Step[] = ["review", "contact", "payment", "confirmed"];
  const labels = ["Review", "Details", "Payment", "Confirmed"];
  const current = steps.indexOf(step);
  return (
    <div className="flex items-center gap-0 mb-12">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-6 h-6 flex items-center justify-center transition-all duration-400"
              style={{
                background: i < current ? "var(--foreground)" : i === current ? "var(--accent)" : "transparent",
                border: `1px solid ${i <= current ? "transparent" : "rgba(26,23,20,0.2)"}`,
              }}
            >
              {i < current
                ? <Check size={11} color="var(--primary-foreground)" />
                : <span className="text-[9px]" style={{ fontFamily: BODY, color: i === current ? "#F5F0E8" : "var(--muted-foreground)" }}>{i + 1}</span>
              }
            </div>
            <span className="text-[8px] tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: i === current ? "var(--foreground)" : "var(--muted-foreground)" }}>
              {labels[i]}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="h-px w-10 md:w-16 mx-2 mb-4 transition-all duration-400" style={{ background: i < current ? "var(--foreground)" : "var(--border)" }} />
          )}
        </div>
      ))}
    </div>
  );
}

// ── Order summary sidebar ─────────────────────────────────────────────────────

function OrderSummary({ compact = false }: { compact?: boolean }) {
  const { items, getProduct, total } = useCart();
  const { artisans } = useShopifyData();
  const [open, setOpen] = useState(!compact);

  return (
    <div className={compact ? "border border-border p-5 mb-8 md:hidden" : ""}>
      {compact && (
        <button
          className="w-full flex items-center justify-between"
          onClick={() => setOpen(!open)}
        >
          <span className="text-xs tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: "var(--accent)" }}>
            Order Summary — ${total}
          </span>
          <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={compact ? { height: 0, opacity: 0 } : false}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className={compact ? "pt-4 space-y-4" : "space-y-6"}>
              {items.map((item) => {
                const product = getProduct(item.productSlug);
                if (!product) return null;
                const artisan = artisans[product.artisanSlug];
                return (
                  <div key={item.productSlug} className="flex gap-4">
                    <div className="w-16 h-20 flex-shrink-0 overflow-hidden bg-muted">
                      <img src={product.images[0].url} alt={product.images[0].alt} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[9px] tracking-[0.22em] uppercase mb-0.5" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                        {product.edition}
                      </p>
                      <p className="text-sm font-light leading-snug" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                        {product.name.en}
                      </p>
                      <p className="text-[10px] mt-1" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                        {artisan?.name} · {product.technique}
                      </p>
                      <p className="text-sm font-light mt-2" style={{ fontFamily: DISPLAY, color: "var(--accent)" }}>${product.price}</p>
                    </div>
                  </div>
                );
              })}
              <div className="pt-4 border-t border-border space-y-2">
                {[["Subtotal", `$${total}`], ["Shipping", "Free"], ["Tax", "Calculated at payment"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center">
                    <span className="text-xs" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>{k}</span>
                    <span className="text-xs" style={{ fontFamily: BODY }}>{v}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="text-xs tracking-[0.15em] uppercase" style={{ fontFamily: BODY }}>Total</span>
                  <span className="text-lg font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic", color: "var(--accent)" }}>${total}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Steps ─────────────────────────────────────────────────────────────────────

function ReviewStep({ onNext }: { onNext: () => void }) {
  const { items, getProduct, total } = useCart();
  const { navigate } = useRouter();
  return (
    <div>
      <h2 className="text-2xl font-light mb-8" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>Your Selection</h2>
      <div className="space-y-6 mb-10">
        {items.map((item) => {
          const product = getProduct(item.productSlug);
          if (!product) return null;
          const artisan = artisans[product.artisanSlug];
          return (
            <div key={item.productSlug} className="flex gap-5 pb-6 border-b border-border">
              <div className="w-20 h-24 flex-shrink-0 overflow-hidden bg-muted">
                <img src={product.images[0].url} alt={product.images[0].alt} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-[9px] tracking-[0.22em] uppercase mb-1" style={{ fontFamily: BODY, color: "var(--accent)" }}>{product.edition} · {product.id}</p>
                <p className="text-base font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>{product.name.en}</p>
                <p className="text-[10px] mt-1" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                  {artisan?.name} · {product.village}, {product.province}
                </p>
                <p className="text-[10px] mt-0.5" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                  {product.technique} · {product.creationDays} days to make
                </p>
                <p className="text-sm font-light mt-3" style={{ fontFamily: DISPLAY, color: "var(--accent)" }}>${product.price}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-4 flex-wrap">
        <button onClick={onNext} className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase px-8 py-4 transition-all hover:opacity-80" style={{ fontFamily: BODY, background: "var(--foreground)", color: "var(--primary-foreground)" }}>
          Continue <ArrowRight size={12} />
        </button>
        <button onClick={() => navigate("/collection")} className="text-xs tracking-[0.25em] uppercase px-8 py-4 border border-border hover:border-foreground/40 transition-all" style={{ fontFamily: BODY }}>
          Add More
        </button>
      </div>
    </div>
  );
}

function ContactStep({ onNext }: { onNext: () => void }) {
  const [form, setForm] = useState({ email: "", firstName: "", lastName: "", phone: "", address: "", city: "", country: "United States", zip: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext(); }}>
      <h2 className="text-2xl font-light mb-8" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>Contact & Delivery</h2>
      <div className="space-y-6 mb-8">
        <FieldGroup label="Email">
          <input required type="email" placeholder="you@example.com" className={FIELD} style={{ fontFamily: BODY }} value={form.email} onChange={set("email")} />
        </FieldGroup>
        <div className="grid grid-cols-2 gap-6">
          <FieldGroup label="First Name">
            <input required placeholder="First" className={FIELD} style={{ fontFamily: BODY }} value={form.firstName} onChange={set("firstName")} />
          </FieldGroup>
          <FieldGroup label="Last Name">
            <input required placeholder="Last" className={FIELD} style={{ fontFamily: BODY }} value={form.lastName} onChange={set("lastName")} />
          </FieldGroup>
        </div>
        <FieldGroup label="Phone (optional)">
          <input type="tel" placeholder="+1 555 000 0000" className={FIELD} style={{ fontFamily: BODY }} value={form.phone} onChange={set("phone")} />
        </FieldGroup>
        <div className="h-px bg-border my-2" />
        <FieldGroup label="Street Address">
          <input required placeholder="123 Example Street" className={FIELD} style={{ fontFamily: BODY }} value={form.address} onChange={set("address")} />
        </FieldGroup>
        <div className="grid grid-cols-2 gap-6">
          <FieldGroup label="City">
            <input required placeholder="New York" className={FIELD} style={{ fontFamily: BODY }} value={form.city} onChange={set("city")} />
          </FieldGroup>
          <FieldGroup label="ZIP / Postal">
            <input required placeholder="10001" className={FIELD} style={{ fontFamily: BODY }} value={form.zip} onChange={set("zip")} />
          </FieldGroup>
        </div>
        <FieldGroup label="Country">
          <select required className={FIELD} style={{ fontFamily: BODY }} value={form.country} onChange={set("country")}>
            {["United States", "United Kingdom", "Canada", "Australia", "France", "Germany", "Japan", "China", "Singapore", "Hong Kong"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </FieldGroup>
      </div>
      <button type="submit" className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase px-8 py-4 transition-all hover:opacity-80" style={{ fontFamily: BODY, background: "var(--foreground)", color: "var(--primary-foreground)" }}>
        Continue to Payment <ArrowRight size={12} />
      </button>
    </form>
  );
}

function PaymentStep({ onNext }: { onNext: () => void }) {
  const { total, checkoutUrl } = useCart();
  const { isLive } = useShopifyData();
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "", name: "" });
  const [loading, setLoading] = useState(false);

  // When Shopify is live, skip the mock payment form and go straight to Shopify checkout
  if (isLive && checkoutUrl) {
    return (
      <div>
        <h2 className="text-2xl font-light mb-3" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>Payment</h2>
        <p className="text-sm mb-8" style={{ fontFamily: BODY, color: "var(--muted-foreground)", lineHeight: "1.8" }}>
          You'll complete payment on Shopify's secure checkout. Your order details are saved and will carry over.
        </p>
        <div className="flex flex-wrap gap-3 mb-8">
          {["Certificate of Authenticity Included", "Free Worldwide Shipping", "14-day Returns"].map((s) => (
            <div key={s} className="flex items-center gap-1.5">
              <Check size={10} color="var(--accent)" />
              <span className="text-[10px]" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>{s}</span>
            </div>
          ))}
        </div>
        <a
          href={checkoutUrl}
          className="w-full flex items-center justify-center gap-3 py-4 text-sm tracking-[0.25em] uppercase transition-all hover:opacity-80"
          style={{ fontFamily: BODY, background: "var(--foreground)", color: "var(--primary-foreground)", display: "flex" }}
        >
          <Lock size={13} /> Complete on Shopify · ${total} <ExternalLink size={12} />
        </a>
      </div>
    );
  }

  const setF = (k: keyof typeof card) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value;
    if (k === "number") v = v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    if (k === "expiry") v = v.replace(/\D/g, "").slice(0, 4).replace(/^(\d{2})(\d)/, "$1 / $2");
    if (k === "cvc") v = v.replace(/\D/g, "").slice(0, 4);
    setCard((f) => ({ ...f, [k]: v }));
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onNext(); }, 1800);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-light mb-2" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>Payment</h2>
      <p className="text-xs mb-8 flex items-center gap-1.5" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
        <Lock size={11} /> SSL encrypted · Powered by Stripe
      </p>

      <div className="space-y-6 mb-8">
        <FieldGroup label="Name on Card">
          <input required placeholder="Full name" className={FIELD} style={{ fontFamily: BODY }} value={card.name} onChange={setF("name")} />
        </FieldGroup>
        <FieldGroup label="Card Number">
          <input required placeholder="0000 0000 0000 0000" className={FIELD} style={{ fontFamily: BODY, letterSpacing: "0.05em" }} value={card.number} onChange={setF("number")} inputMode="numeric" />
        </FieldGroup>
        <div className="grid grid-cols-2 gap-6">
          <FieldGroup label="Expiry">
            <input required placeholder="MM / YY" className={FIELD} style={{ fontFamily: BODY }} value={card.expiry} onChange={setF("expiry")} inputMode="numeric" />
          </FieldGroup>
          <FieldGroup label="CVC">
            <input required placeholder="•••" className={FIELD} style={{ fontFamily: BODY }} value={card.cvc} onChange={setF("cvc")} inputMode="numeric" type="password" />
          </FieldGroup>
        </div>
      </div>

      {/* Trust signals */}
      <div className="flex flex-wrap gap-4 mb-8">
        {["Certificate of Authenticity Included", "Free Worldwide Shipping", "14-day Returns"].map((s) => (
          <div key={s} className="flex items-center gap-1.5">
            <Check size={10} color="var(--accent)" />
            <span className="text-[10px]" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>{s}</span>
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 py-4 text-sm tracking-[0.25em] uppercase transition-all hover:opacity-80 disabled:opacity-60"
        style={{ fontFamily: BODY, background: "var(--foreground)", color: "var(--primary-foreground)" }}
      >
        {loading ? (
          <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            Processing…
          </motion.span>
        ) : (
          <><Lock size={13} /> Complete Purchase · ${total}</>
        )}
      </button>
    </form>
  );
}

function ConfirmedStep() {
  const { clearCart } = useCart();
  const { navigate } = useRouter();
  const orderNum = `MB-${Date.now().toString().slice(-6)}`;

  return (
    <motion.div
      className="text-center py-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="w-14 h-14 mx-auto mb-8 flex items-center justify-center border border-accent"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <Check size={22} color="var(--accent)" strokeWidth={1.5} />
      </motion.div>
      <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }}>Order {orderNum}</p>
      <h2 className="text-3xl md:text-4xl font-light mb-4" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
        Your piece is on its way.
      </h2>
      <p className="text-sm max-w-sm mx-auto mb-3" style={{ fontFamily: BODY, color: "var(--muted-foreground)", lineHeight: "1.85" }}>
        Thank you for your trust. A confirmation and tracking details have been sent to your email. Your piece will be dispatched in archival packaging within 3 – 5 business days.
      </p>
      <p className="text-xs mb-10" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
        Your Certificate of Authenticity will be included, hand-signed by the artisan.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={() => { clearCart(); navigate("/"); }}
          className="text-xs tracking-[0.28em] uppercase border border-foreground/20 px-8 py-3.5 hover:border-accent/50 transition-all"
          style={{ fontFamily: BODY }}
        >
          Return Home
        </button>
        <button
          onClick={() => { clearCart(); navigate("/collection"); }}
          className="text-xs tracking-[0.28em] uppercase px-8 py-3.5 transition-all hover:opacity-70"
          style={{ fontFamily: BODY, background: "var(--foreground)", color: "var(--primary-foreground)" }}
        >
          Continue Browsing
        </button>
      </div>
    </motion.div>
  );
}

// ── Main CheckoutPage ─────────────────────────────────────────────────────────

export function CheckoutPage() {
  const [step, setStep] = useState<Step>("review");
  const { items } = useCart();
  const { navigate } = useRouter();

  if (items.length === 0 && step !== "confirmed") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-8 pt-20">
        <p className="text-5xl font-light italic mb-4 opacity-10" style={{ fontFamily: DISPLAY }}>∅</p>
        <p className="text-lg font-light mb-2" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>Your cart is empty.</p>
        <p className="text-sm mb-8" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
          Select a piece from the collection to begin.
        </p>
        <button onClick={() => navigate("/collection")} className="text-xs tracking-[0.28em] uppercase border border-foreground/20 px-8 py-3.5 hover:border-accent/50 transition-all" style={{ fontFamily: BODY }}>
          View Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-[1100px] mx-auto px-8 py-14 md:py-20">
        {/* Brand + back */}
        <div className="flex items-center justify-between mb-10">
          <button onClick={() => navigate("/")} className="flex flex-col items-center">
            <span className="text-xl tracking-[0.22em] italic" style={{ fontFamily: "'Spectral', Georgia, serif" }}>木本</span>
            <span className="text-[8px] tracking-[0.5em] uppercase" style={{ fontFamily: BODY, color: "var(--accent)" }}>MUBEN</span>
          </button>
          {step !== "confirmed" && (
            <button onClick={() => navigate(-1 as unknown as string)} className="text-xs tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
              ← Back
            </button>
          )}
        </div>

        {/* Step bar */}
        {step !== "confirmed" && <StepBar step={step} />}

        {/* Mobile order summary accordion */}
        {step !== "confirmed" && <OrderSummary compact />}

        {/* Grid: form + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16">
          {/* Left: active step */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                {step === "review"    && <ReviewStep    onNext={() => setStep("contact")} />}
                {step === "contact"   && <ContactStep   onNext={() => setStep("payment")} />}
                {step === "payment"   && <PaymentStep   onNext={() => setStep("confirmed")} />}
                {step === "confirmed" && <ConfirmedStep />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: persistent order summary (desktop) */}
          {step !== "confirmed" && (
            <div className="hidden lg:block">
              <div className="sticky top-28">
                <p className="text-[9px] tracking-[0.35em] uppercase mb-6" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                  Your Order
                </p>
                <OrderSummary />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
