import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Trash2 } from "lucide-react";
import { DISPLAY, BODY, useRouter } from "../design-system/types";
import { useCart } from "../contexts/CartContext";
import { artisans } from "../data/cms";

export function CartDrawer() {
  const { items, removeItem, isOpen, closeCart, total, getProduct } = useCart();
  const { navigate } = useRouter();

  function goToCheckout() {
    closeCart();
    navigate("/checkout");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60]"
            style={{ background: "rgba(26,23,20,0.45)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.aside
            className="fixed top-0 right-0 h-full z-[70] flex flex-col"
            style={{ width: "min(480px, 100vw)", background: "var(--background)", borderLeft: "1px solid var(--border)" }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-border">
              <div>
                <p className="text-[9px] tracking-[0.35em] uppercase" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                  Your Selection
                </p>
                <p className="text-lg font-light mt-0.5" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                  {items.length === 0 ? "Empty" : `${items.length} piece${items.length > 1 ? "s" : ""}`}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="opacity-50 hover:opacity-100 transition-opacity"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-20">
                  <p className="text-4xl font-light italic opacity-10" style={{ fontFamily: DISPLAY }}>∅</p>
                  <p className="text-sm" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                    Nothing selected yet.
                  </p>
                  <button
                    className="mt-2 text-xs tracking-[0.25em] uppercase border border-foreground/20 px-6 py-3 hover:border-accent/50 transition-all"
                    style={{ fontFamily: BODY }}
                    onClick={() => { closeCart(); navigate("/collection"); }}
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                items.map((item) => {
                  const product = getProduct(item.productSlug);
                  if (!product) return null;
                  const artisan = artisans[product.artisanSlug];
                  return (
                    <motion.div
                      key={item.productSlug}
                      className="flex gap-4"
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      {/* Thumbnail */}
                      <div className="w-20 h-24 flex-shrink-0 overflow-hidden bg-muted">
                        <img
                          src={product.images[0].url}
                          alt={product.images[0].alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] tracking-[0.25em] uppercase mb-1" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                          {product.edition}
                        </p>
                        <p className="text-sm font-light leading-snug" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                          {product.name.en}
                        </p>
                        <p className="text-[10px] mt-1" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                          {artisan?.name} · {product.village}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-sm font-light" style={{ fontFamily: DISPLAY, color: "var(--accent)" }}>
                            ${product.price}
                          </p>
                          <button
                            onClick={() => removeItem(item.productSlug)}
                            className="opacity-30 hover:opacity-70 transition-opacity"
                            aria-label="Remove item"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-8 py-6 border-t border-border space-y-4">
                {/* One-of-one notice */}
                <div className="flex items-start gap-2 py-3 px-4 bg-card">
                  <span style={{ color: "var(--accent)", fontSize: 12, marginTop: 1 }}>✦</span>
                  <p className="text-[10px] leading-relaxed" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                    Each piece is one of one. Selecting it removes it from the public archive until purchase is complete or abandoned.
                  </p>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center py-2">
                  <p className="text-xs tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                    Total
                  </p>
                  <p className="text-xl font-light" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                    ${total}
                  </p>
                </div>

                {/* CTA */}
                <button
                  onClick={goToCheckout}
                  className="w-full flex items-center justify-center gap-3 py-4 text-xs tracking-[0.3em] uppercase transition-all duration-300 hover:opacity-80"
                  style={{ fontFamily: BODY, background: "var(--foreground)", color: "var(--primary-foreground)" }}
                >
                  Proceed to Checkout <ArrowRight size={13} />
                </button>

                <button
                  onClick={closeCart}
                  className="w-full text-center text-xs tracking-[0.2em] uppercase py-2 opacity-40 hover:opacity-70 transition-opacity"
                  style={{ fontFamily: BODY }}
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
