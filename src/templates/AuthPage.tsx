import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, ArrowRight, Check } from "lucide-react";
import { DISPLAY, BODY, useRouter } from "../design-system/types";

type AuthMode = "signin" | "join" | "verify";

const FIELD = "w-full bg-transparent border-b border-border py-3.5 text-sm outline-none focus:border-foreground transition-colors duration-300 placeholder:text-muted-foreground";
const LABEL = "text-[9px] tracking-[0.3em] uppercase mb-1.5 block";

const BENEFITS = [
  "Early access to new pieces before public release",
  "Artisan dispatch — field notes from our villages",
  "Invitations to private cultural events",
  "Order history and Certificate of Authenticity archive",
];

export function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("join");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { navigate } = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "join") setMode("verify");
      else navigate("/");
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left: form panel */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 py-20 max-w-[560px] mx-auto lg:mx-0">
        {/* Brand */}
        <button className="flex flex-col items-start mb-14" onClick={() => navigate("/")}>
          <span className="text-2xl tracking-[0.22em] italic" style={{ fontFamily: DISPLAY }}>木本</span>
          <span className="text-[8px] tracking-[0.5em] uppercase mt-0.5" style={{ fontFamily: BODY, color: "var(--accent)" }}>MUBEN</span>
        </button>

        <AnimatePresence mode="wait">

          {/* ── Verify email ── */}
          {mode === "verify" && (
            <motion.div
              key="verify"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-12 h-12 mx-auto mb-8 border border-accent flex items-center justify-center">
                <Check size={20} color="var(--accent)" strokeWidth={1.5} />
              </div>
              <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: BODY, color: "var(--accent)" }}>
                Check Your Email
              </p>
              <h1 className="text-3xl font-light mb-4" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                Welcome to the Archive
              </h1>
              <p className="text-sm mb-3" style={{ fontFamily: BODY, color: "var(--muted-foreground)", lineHeight: "1.8" }}>
                We've sent a confirmation link to <strong>{email}</strong>. Click it to activate your account and receive your first artisan dispatch.
              </p>
              <p className="text-xs" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                No email? Check your spam folder or{" "}
                <button className="underline hover:text-foreground transition-colors" onClick={() => setMode("join")}>try again</button>.
              </p>
            </motion.div>
          )}

          {/* ── Sign in / Join ── */}
          {(mode === "signin" || mode === "join") && (
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              {/* Tab switcher */}
              <div className="flex border-b border-border mb-10">
                {(["join", "signin"] as AuthMode[]).map((m) => (
                  <button
                    key={m}
                    className="flex-1 pb-3 text-xs tracking-[0.25em] uppercase transition-all duration-300 relative"
                    style={{ fontFamily: BODY, color: mode === m ? "var(--foreground)" : "var(--muted-foreground)" }}
                    onClick={() => setMode(m)}
                  >
                    {m === "join" ? "Join the Archive" : "Sign In"}
                    {mode === m && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-px bg-foreground"
                        layoutId="authTab"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Headline */}
              <h1 className="text-3xl md:text-4xl font-light mb-2" style={{ fontFamily: DISPLAY, fontStyle: "italic" }}>
                {mode === "join" ? "Begin Your Collection" : "Welcome Back"}
              </h1>
              <p className="text-sm mb-10" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                {mode === "join"
                  ? "Create an account to access early releases and artisan stories."
                  : "Sign in to your archive account."}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === "join" && (
                  <div>
                    <label className={LABEL} style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      className={FIELD}
                      style={{ fontFamily: BODY }}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                )}
                <div>
                  <label className={LABEL} style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>Email</label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className={FIELD}
                    style={{ fontFamily: BODY }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>Password</label>
                  <div className="relative">
                    <input
                      required
                      type={showPw ? "text" : "password"}
                      placeholder={mode === "join" ? "Create a password (8+ characters)" : "Your password"}
                      className={FIELD}
                      style={{ fontFamily: BODY, paddingRight: 32 }}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={8}
                    />
                    <button
                      type="button"
                      className="absolute right-0 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-80 transition-opacity"
                      onClick={() => setShowPw(!showPw)}
                    >
                      {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                {mode === "signin" && (
                  <div className="text-right">
                    <button type="button" className="text-[10px] tracking-[0.15em] hover:text-foreground transition-colors" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                      Forgot password?
                    </button>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 py-4 text-xs tracking-[0.3em] uppercase transition-all hover:opacity-80 disabled:opacity-60"
                    style={{ fontFamily: BODY, background: "var(--foreground)", color: "var(--primary-foreground)" }}
                  >
                    {loading ? (
                      <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                        {mode === "join" ? "Creating Account…" : "Signing In…"}
                      </motion.span>
                    ) : (
                      <>{mode === "join" ? "Join the Archive" : "Sign In"} <ArrowRight size={13} /></>
                    )}
                  </button>
                </div>
              </form>

              {mode === "join" && (
                <p className="mt-5 text-[10px] leading-relaxed text-center" style={{ fontFamily: BODY, color: "var(--muted-foreground)" }}>
                  By joining you agree to our privacy policy. We never sell your data or send promotional frequency without consent.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: brand panel — hidden on mobile */}
      <div className="hidden lg:flex flex-col justify-center flex-1 bg-[#111009] px-16 xl:px-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1776917983194-9d5c73b1ec16?w=1200&fit=crop&auto=format&q=80"
            alt="Misty mountains, Yunnan province"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(17,16,9,0.8) 0%, rgba(17,16,9,0.4) 100%)" }} />
        </div>
        <div className="relative z-10 max-w-sm">
          <p className="text-[10px] tracking-[0.4em] uppercase mb-8" style={{ fontFamily: BODY, color: "var(--accent)" }}>
            Archive Members Receive
          </p>
          <ul className="space-y-5 mb-12">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0" style={{ color: "var(--accent)" }}>✦</span>
                <p className="text-sm" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.65)", lineHeight: "1.75" }}>{b}</p>
              </li>
            ))}
          </ul>
          <blockquote className="border-l-2 border-accent/40 pl-5">
            <p className="text-lg font-light italic leading-snug mb-3" style={{ fontFamily: DISPLAY, color: "rgba(245,240,232,0.7)" }}>
              "I am not buying a product. I am acquiring a piece of living history."
            </p>
            <p className="text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.3)" }}>
              Muben Collector, Hong Kong
            </p>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
