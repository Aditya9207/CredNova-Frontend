import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, UploadCloud, CheckCircle2 } from "lucide-react";
import Lenis from "lenis";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useReducedMotion,
  useInView,
  type MotionValue,
} from "motion/react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HEADLINE_LINES = [
  "KNOW YOUR CREDIT.",
  "WITHOUT THE WAIT.",
  "ONLY THE FACTS.",
];

const STATEMENT_WORDS =
  "MOST CREDIT SCORES NEED A CREDIT HISTORY. CREDNOVA ONLY NEEDS A BANK STATEMENT.".split(" ");

const STEPS = [
  {
    num: "01",
    title: "Upload your statement",
    desc: "Drop your bank PDF or CSV. No manual form-filling or branch visits.",
  },
  {
    num: "02",
    title: "We extract and analyze cashflow",
    desc: "Automated parsing of UPI velocity, recurring credits, and cash ratios.",
  },
  {
    num: "03",
    title: "The model scores you 300 to 900",
    desc: "Gradient-boosted underwriting calibrated for thin-file and bureau users.",
  },
  {
    num: "04",
    title: "See what moved your score",
    desc: "Clear SHAP feature attributions and actionable steps to improve.",
  },
];

function MagneticPillButton({
  to,
  children,
  className = "",
  reducedMotion,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  reducedMotion: boolean | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 60 + Math.max(rect.width, rect.height) / 2) {
        x.set(dx * 0.25);
        y.set(dy * 0.25);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion, x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x: reducedMotion ? 0 : springX, y: reducedMotion ? 0 : springY }}
      className="inline-flex items-center"
    >
      <Link to={to} className={`group cn-pill-btn overflow-hidden ${className}`}>
        <span className="relative inline-block overflow-hidden h-[1.25em] leading-[1.25em]">
          <span className="block transition-transform duration-250 group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="block absolute left-0 top-full transition-transform duration-250 group-hover:-translate-y-full"
          >
            {children}
          </span>
        </span>
      </Link>
    </motion.div>
  );
}

function CountUpNumber({
  target,
  start = 0,
  suffix = "",
  prefix = "",
  reducedMotion,
}: {
  target: number;
  start?: number;
  suffix?: string;
  prefix?: string;
  reducedMotion: boolean | null;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [val, setVal] = useState(reducedMotion ? target : start);

  useEffect(() => {
    if (reducedMotion || !isInView) return;
    let rafId = 0;
    const duration = 800;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(start + (target - start) * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, start, reducedMotion]);

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

function StatementWord({
  word,
  index,
  total,
  progress,
  isHighlight,
  reducedMotion,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isHighlight: boolean;
  reducedMotion: boolean | null;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const color = useTransform(
    progress,
    [start, end],
    ["#14110F", isHighlight ? "#FF8A4C" : "#14110F"]
  );

  return (
    <motion.span
      style={{
        opacity: reducedMotion ? 1 : opacity,
        color: reducedMotion ? (isHighlight ? "#FF8A4C" : "#14110F") : color,
        display: "inline-block",
        marginRight: "0.26em",
      }}
    >
      {word}
    </motion.span>
  );
}

function FloatingGlassScoreCard({
  heroProgress,
  mouseX,
  mouseY,
  reducedMotion,
}: {
  heroProgress: MotionValue<number>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  reducedMotion: boolean | null;
}) {
  const [score, setScore] = useState(reducedMotion ? 742 : 300);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    const delayTimer = setTimeout(() => {
      const duration = 1400;
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setScore(Math.round(300 + (742 - 300) * eased));
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, 500);

    return () => {
      clearTimeout(delayTimer);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const cardMouseX = useTransform(mouseX, (v) => Math.max(-30, Math.min(30, v * 1.5)));
  const cardMouseY = useTransform(mouseY, (v) => Math.max(-30, Math.min(30, v * 1.5)));
  const cardScrollY = useTransform(heroProgress, [0, 1], [0, -180]);
  const cardScrollScale = useTransform(heroProgress, [0.4, 0.8], [1, 0.9]);
  const cardScrollOpacity = useTransform(heroProgress, [0.4, 0.8], [1, 0]);

  const pct = ((score - 300) / 600) * 100;

  return (
    <motion.div
      style={{
        y: reducedMotion ? 0 : cardScrollY,
        scale: reducedMotion ? 1 : cardScrollScale,
        opacity: reducedMotion ? 1 : cardScrollOpacity,
        willChange: "transform, opacity",
      }}
      className="mt-6 mx-auto lg:mt-0 lg:mx-0 lg:absolute lg:left-[-240px] lg:bottom-[10%] z-20 scale-[0.85] sm:scale-100"
    >
      <motion.div
        style={{
          x: reducedMotion ? 0 : cardMouseX,
          y: reducedMotion ? 0 : cardMouseY,
          willChange: "transform",
        }}
      >
        <div className="cn-score-card-enter">
          <div className="cn-score-card-float">
            <div
              className="w-[280px] rounded-[24px] transition-all duration-200 hover:-translate-y-1"
              style={{
                padding: "16px 18px",
                background: "rgba(255, 255, 255, 0.78)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255, 255, 255, 0.9)",
                boxShadow: "0 16px 40px rgba(120, 60, 20, 0.16)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] font-medium uppercase tracking-[0.08em]"
                  style={{ color: "var(--cn-muted)" }}
                >
                  SAMPLE SCORE
                </span>
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-3">
                <div
                  className="cn-display font-medium leading-none tabular-nums"
                  style={{ fontSize: "56px", color: "var(--cn-ink)" }}
                >
                  {score}
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#16A34A]/15 text-[#15803D]">
                  Band A
                </span>
              </div>

              <div className="mt-3">
                <div className="relative h-[6px] rounded-full bg-[#E6E2DD]">
                  <div
                    className="h-full rounded-full bg-[#14110F]"
                    style={{ width: `${pct}%` }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#14110F] border-2 border-white shadow"
                    style={{ left: `${pct}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] mt-1.5" style={{ color: "var(--cn-muted)" }}>
                  <span>300</span>
                  <span>900</span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[12px]" style={{ color: "var(--cn-ink)" }}>
                <span className="w-2 h-2 rounded-full bg-[#16A34A] inline-block" />
                <span>Est. risk 12.4%</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function StepDeviceCard({
  activeStep,
  reducedMotion,
}: {
  activeStep: number;
  reducedMotion: boolean | null;
}) {
  const transition = reducedMotion
    ? { duration: 0.2 }
    : { duration: 0.5, ease: EASE_OUT_EXPO };

  const cards = [
    (
      <div key="step-0">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#E6E2DD]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7A7570]">
            01 · Statement Upload
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#16A34A]/10 text-[#16A34A]">
            <CheckCircle2 size={12} /> Parsed
          </span>
        </div>
        <div className="border-2 border-dashed border-[#E6E2DD] rounded-2xl p-8 text-center bg-[#EFEDEA]/40">
          <UploadCloud size={28} className="mx-auto mb-3 text-[#7A7570]" />
          <div className="text-sm font-semibold text-[#14110F]">hdfc_statement_6mo.pdf</div>
          <div className="text-xs text-[#7A7570] mt-1">207 transactions · 6 months detected</div>
        </div>
      </div>
    ),
    (
      <div key="step-1">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#E6E2DD]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7A7570]">
            02 · Cashflow Analysis
          </span>
          <span className="text-xs font-mono text-[#7A7570]">6 mo parsed</span>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="p-3.5 rounded-xl border border-[#E6E2DD] bg-white">
            <div className="text-[11px] text-[#7A7570]">Total credits</div>
            <div className="cn-display text-2xl font-bold text-[#16A34A] mt-0.5">₹5.54 L</div>
          </div>
          <div className="p-3.5 rounded-xl border border-[#E6E2DD] bg-white">
            <div className="text-[11px] text-[#7A7570]">Total debits</div>
            <div className="cn-display text-2xl font-bold text-[#DC2626] mt-0.5">₹4.07 L</div>
          </div>
          <div className="p-3.5 rounded-xl border border-[#E6E2DD] bg-white">
            <div className="text-[11px] text-[#7A7570]">Net savings</div>
            <div className="cn-display text-2xl font-bold text-[#14110F] mt-0.5">+₹1.47 L</div>
          </div>
        </div>
        <div className="space-y-2.5">
          {[
            { label: "UPI Velocity", pct: 82 },
            { label: "Recurring Inflow", pct: 68 },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3 text-xs">
              <span className="w-28 text-[#7A7570]">{row.label}</span>
              <div className="flex-1 h-2 rounded-full bg-[#E6E2DD] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: activeStep === 1 ? `${row.pct}%` : 0 }}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                  className="h-full rounded-full bg-[#14110F]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    (
      <div key="step-2">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#E6E2DD]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7A7570]">
            03 · ML Scoring Branch
          </span>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#16A34A]/10 text-[#16A34A]">
            Band A
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="p-3.5 rounded-xl bg-[#EFEDEA]/70">
            <div className="text-[11px] text-[#7A7570]">Model score</div>
            <div className="cn-display text-2xl font-bold text-[#14110F]">742</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#EFEDEA]/70">
            <div className="text-[11px] text-[#7A7570]">Est. risk</div>
            <div className="cn-display text-2xl font-bold text-[#16A34A]">12.4%</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#EFEDEA]/70">
            <div className="text-[11px] text-[#7A7570]">Band</div>
            <div className="cn-display text-2xl font-bold text-[#14110F]">A</div>
          </div>
        </div>
        <div className="text-xs text-[#7A7570] mb-1.5 flex justify-between">
          <span>Score position (300–900)</span>
          <span className="font-semibold text-[#14110F]">742 / 900</span>
        </div>
        <div className="h-2.5 rounded-full bg-[#E6E2DD] overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: activeStep === 2 ? "74%" : 0 }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            className="h-full rounded-full bg-[#14110F]"
          />
        </div>
      </div>
    ),
    (
      <div key="step-3">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#E6E2DD]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#7A7570]">
            04 · SHAP Feature Attribution
          </span>
          <span className="text-xs font-mono text-[#7A7570]">Explainable AI</span>
        </div>
        <div className="space-y-3">
          {[
            { label: "Income stability", impact: "+42", pct: 84, positive: true },
            { label: "UPI monthly count", impact: "+28", pct: 64, positive: true },
            { label: "Bill on-time ratio", impact: "+19", pct: 52, positive: true },
            { label: "Cash ratio", impact: "-8", pct: 22, positive: false },
          ].map((feat) => (
            <div key={feat.label} className="flex items-center gap-3 text-xs">
              <span className="w-32 text-[#7A7570] truncate">{feat.label}</span>
              <div className="flex-1 h-2.5 rounded-full bg-[#E6E2DD] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: activeStep === 3 ? `${feat.pct}%` : 0 }}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                  className="h-full rounded-full"
                  style={{
                    backgroundColor: feat.positive ? "var(--cn-positive)" : "var(--cn-negative)",
                  }}
                />
              </div>
              <span
                className="w-10 text-right font-mono font-semibold"
                style={{
                  color: feat.positive ? "var(--cn-positive)" : "var(--cn-negative)",
                }}
              >
                {feat.impact}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  ];

  return (
    <div style={{ display: "grid", width: "100%" }}>
      {cards.map((card, idx) => {
        const isActive = activeStep === idx;
        return (
          <motion.div
            key={idx}
            initial={false}
            animate={
              reducedMotion
                ? { opacity: isActive ? 1 : 0 }
                : {
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 24,
                    scale: isActive ? 1 : 0.98,
                  }
            }
            transition={transition}
            className="cn-glass-card p-6 md:p-8 w-full"
            style={{
              gridArea: "1 / 1",
              background: "rgba(255, 255, 255, 0.88)",
              borderRadius: "var(--cn-radius-card)",
              boxShadow: "var(--cn-shadow)",
              pointerEvents: isActive ? "auto" : "none",
              willChange: "transform, opacity",
            }}
          >
            {card}
          </motion.div>
        );
      })}
    </div>
  );
}

export default function LandingPage() {
  const reducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [heroImgError, setHeroImgError] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [navGlass, setNavGlass] = useState(false);
  const [wordmarkVisible, setWordmarkVisible] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLElement>(null);
  const howRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  // Page scroll progress
  const { scrollYProgress: pageProgress } = useScroll();

  // Lenis smooth scroll
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Nav hide/show + glass on scroll
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setNavGlass(y > 80);
      if (y > 120 && y > lastY) {
        setNavHidden(true);
      } else {
        setNavHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Footer wordmark IntersectionObserver
  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setWordmarkVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Hero scroll scene (160vh -> sticky 100vh)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const line1X = useTransform(heroProgress, [0, 1], ["0vw", "-8vw"]);
  const line2X = useTransform(heroProgress, [0, 1], ["0vw", "8vw"]);
  const line3X = useTransform(heroProgress, [0, 1], ["0vw", "-8vw"]);
  const heroHeadlineOpacity = useTransform(heroProgress, [0.5, 0.9], [1, 0]);
  const heroSubOpacity = useTransform(heroProgress, [0, 0.35], [1, 0]);
  const sphereScale = useTransform(heroProgress, [0, 1], [1, 2.2]);
  const sphereX = useTransform(heroProgress, [0, 1], ["0vw", "-15vw"]);
  const sphereOpacity = useTransform(heroProgress, [0.7, 1], [1, 0]);
  const peachBlobOpacity = useTransform(heroProgress, [0, 1], [0.65, 0.1]);
  const deepOrangeBlobOpacity = useTransform(heroProgress, [0, 1], [0, 0.8]);

  // Mouse parallax for sphere (disabled on touch / reducedMotion)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 40;
      const ny = (e.clientY / window.innerHeight - 0.5) * 40;
      mouseX.set(Math.max(-20, Math.min(20, nx)));
      mouseY.set(Math.max(-20, Math.min(20, ny)));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion, mouseX, mouseY]);

  // Statement scrub
  const { scrollYProgress: statementProgress } = useScroll({
    target: statementRef,
    offset: ["start start", "end end"],
  });

  // How It Works sticky scroll progress
  const { scrollYProgress: howProgress } = useScroll({
    target: howRef,
    offset: ["start start", "end end"],
  });
  const lineScaleY = useTransform(howProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(howProgress, "change", (v) => {
    setActiveStep(Math.min(3, Math.max(0, Math.floor(v * 4))));
  });

  // Features horizontal scroll (400vh)
  const { scrollYProgress: featuresProgress } = useScroll({
    target: featuresRef,
    offset: ["start start", "end end"],
  });
  const featuresTrackX = useTransform(featuresProgress, [0, 1], ["0vw", "-216vw"]);
  useMotionValueEvent(featuresProgress, "change", (v) => {
    setActiveFeature(Math.min(3, Math.max(0, Math.floor(v * 4))));
  });

  // Dev check: warn if any ancestor of stickyRef has overflow other than visible or clip
  useEffect(() => {
    if (!import.meta.env.DEV || !stickyRef.current) return;
    let parent: HTMLElement | null = stickyRef.current.parentElement;
    while (parent) {
      const style = window.getComputedStyle(parent);
      const overflows = [style.overflow, style.overflowX, style.overflowY];
      if (overflows.some((o) => o !== "visible" && o !== "clip")) {
        console.warn("[Sticky Check] Ancestor has overflow breaking position:sticky:", parent, overflows);
      }
      parent = parent.parentElement;
    }
  }, []);

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement);
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const handleEarlyAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div
      className="relative min-h-screen overflow-x-clip"
      style={{
        backgroundColor: "var(--cn-bg)",
        color: "var(--cn-ink)",
        fontFamily: "var(--cn-font-sans)",
      }}
    >
      {/* B0: Fixed 3px Orange Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: reducedMotion ? 0 : pageProgress,
          transformOrigin: "left",
          backgroundColor: "var(--cn-orange)",
          willChange: "transform",
        }}
        className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none"
      />

      {/* Decorative Background Blobs */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, 40, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.08, 1.02, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        style={{
          position: "fixed",
          top: "8%",
          left: "-120px",
          width: "340px",
          height: "620px",
          borderRadius: "999px",
          background: "linear-gradient(180deg, var(--cn-peach), var(--cn-orange))",
          opacity: reducedMotion ? 0.65 : peachBlobOpacity,
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
          willChange: "transform, opacity",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, -35, 25, 0], y: [0, 35, -20, 0], scale: [1, 1.06, 1.03, 1] }
        }
        transition={{ duration: 24, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        style={{
          position: "fixed",
          top: "-60px",
          right: "-140px",
          width: "560px",
          height: "560px",
          borderRadius: "999px",
          background: "radial-gradient(circle, var(--cn-orange), #C2410C)",
          opacity: reducedMotion ? 0.3 : deepOrangeBlobOpacity,
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
          willChange: "transform, opacity",
        }}
      />

      {/* a) Sticky Nav */}
      <motion.header
        initial={reducedMotion ? { opacity: 0 } : { y: -24, opacity: 0 }}
        animate={{ y: navHidden ? "-100%" : 0, opacity: 1 }}
        transition={{ duration: navHidden ? 0.3 : 0.5, ease: EASE_OUT_EXPO }}
        className="sticky top-0 z-40 transition-colors duration-300"
        style={{
          backgroundColor: navGlass ? "rgba(239, 237, 234, 0.78)" : "transparent",
          backdropFilter: navGlass ? "blur(16px)" : "none",
          WebkitBackdropFilter: navGlass ? "blur(16px)" : "none",
          borderBottom: navGlass ? "1px solid var(--cn-hairline)" : "1px solid transparent",
          willChange: "transform",
        }}
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-[88px] flex items-center justify-between gap-4">
          <Link
            to="/"
            className="cn-display text-xl font-bold tracking-wider uppercase no-underline"
            style={{ color: "var(--cn-ink)" }}
          >
            CREDNOVA
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "About", href: "#stats" },
              { label: "How it works", href: "#how-it-works" },
              { label: "Features", href: "#features" },
              { label: "Demo", to: "/sign-in" },
            ].map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="group relative text-[11px] font-medium uppercase tracking-[0.08em] no-underline py-1"
                  style={{ color: "var(--cn-ink)" }}
                >
                  {item.label}
                  <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#14110F] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.href) scrollToTarget(item.href);
                  }}
                  className="group relative text-[11px] font-medium uppercase tracking-[0.08em] no-underline py-1"
                  style={{ color: "var(--cn-ink)" }}
                >
                  {item.label}
                  <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#14110F] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-5">
            <MagneticPillButton to="/sign-in" reducedMotion={reducedMotion}>
              Sign in
            </MagneticPillButton>
          </div>
        </div>
      </motion.header>

      {/* B1: Hero Scroll Scene (160vh desktop, normal on mobile) */}
      <section ref={heroRef} className="relative z-10 md:h-[160vh]">
        <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-center max-w-[1360px] mx-auto px-6 md:px-10 pt-8 md:pt-12 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <motion.h1
                style={{
                  opacity: reducedMotion ? 1 : heroHeadlineOpacity,
                  fontSize: "clamp(42px, 6.2vw, 96px)",
                  lineHeight: 0.95,
                  color: "var(--cn-ink)",
                  letterSpacing: "-0.02em",
                }}
                className="cn-display font-bold uppercase m-0"
              >
                {HEADLINE_LINES.map((line, i) => {
                  const xMotion = i === 0 ? line1X : i === 1 ? line2X : line3X;
                  return (
                    <motion.span
                      key={line}
                      className="cn-hero-line"
                      style={{
                        ["--i" as string]: i,
                        x: reducedMotion ? 0 : xMotion,
                        willChange: "transform",
                      }}
                    >
                      <span className="md:whitespace-nowrap">{line}</span>
                    </motion.span>
                  );
                })}
              </motion.h1>

              <motion.p
                style={{
                  opacity: reducedMotion ? 1 : heroSubOpacity,
                  maxWidth: "36ch",
                  color: "var(--cn-muted)",
                }}
                className="cn-hero-fade cn-hero-fade--sub mt-6 text-[14px] leading-relaxed"
              >
                Upload a bank statement and get an explainable credit score from your real cashflow.
              </motion.p>

              <motion.div
                style={{ opacity: reducedMotion ? 1 : heroSubOpacity }}
                className="cn-hero-fade cn-hero-fade--cta mt-8 flex flex-wrap items-center gap-6"
              >
                <MagneticPillButton to="/sign-in" reducedMotion={reducedMotion}>
                  Check your score
                </MagneticPillButton>
                <button
                  type="button"
                  onClick={() => scrollToTarget("#how-it-works")}
                  className="inline-flex items-center gap-1.5 text-sm font-medium bg-transparent border-none cursor-pointer p-0 transition-opacity hover:opacity-70"
                  style={{ color: "var(--cn-ink)" }}
                >
                  See how it works <ArrowRight size={15} />
                </button>
              </motion.div>
            </div>

            {/* Right: Glossy Orange 3D Sphere + Floating Glass Score Card */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center relative lg:right-[-4vw]">
              <motion.div
                style={{
                  x: reducedMotion ? 0 : sphereX,
                  scale: reducedMotion ? 1 : sphereScale,
                  opacity: reducedMotion ? 1 : sphereOpacity,
                  width: "clamp(320px, 32vw, 520px)",
                  willChange: "transform, opacity",
                }}
                className="aspect-square relative flex flex-col items-center justify-center"
              >
                <motion.div
                  style={{ x: reducedMotion ? 0 : springX, y: reducedMotion ? 0 : springY, willChange: "transform" }}
                  className="w-full aspect-square"
                >
                  <motion.div
                    animate={
                      reducedMotion
                        ? undefined
                        : { y: [0, -16] }
                    }
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                    className="w-full aspect-square relative"
                    style={{ willChange: "transform" }}
                  >
                    {!heroImgError ? (
                      <img
                        src="/assets/hero-object.png"
                        alt="CredNova 3D sphere"
                        onError={() => setHeroImgError(true)}
                        className="w-full h-full object-contain drop-shadow-[0_28px_40px_rgba(194,65,12,0.28)]"
                      />
                    ) : (
                      <div
                        className="w-full aspect-square rounded-full relative"
                        style={{
                          background:
                            "radial-gradient(circle at 30% 25%, #FFE3D1 0%, #FFA66E 22%, #FF7A2F 55%, #D4500F 80%, #A93A08 100%)",
                          boxShadow:
                            "inset -30px -40px 80px rgba(120,30,0,0.45), inset 12px 14px 30px rgba(255,255,255,0.25)",
                        }}
                      >
                        <div
                          className="absolute top-[14%] left-[18%] w-[22%] h-[14%] rounded-full"
                          style={{
                            background: "rgba(255, 255, 255, 0.9)",
                            filter: "blur(10px)",
                            opacity: 0.6,
                            transform: "rotate(-30deg)",
                          }}
                        />
                      </div>
                    )}
                  </motion.div>
                </motion.div>
                <motion.div
                  animate={reducedMotion ? undefined : { scale: [1, 0.85], opacity: [0.35, 0.25] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }}
                  className="w-[65%] h-[7%] rounded-full -mt-3"
                  style={{
                    background: "rgba(120, 40, 10, 0.35)",
                    filter: "blur(24px)",
                  }}
                />
              </motion.div>

              <FloatingGlassScoreCard
                heroProgress={heroProgress}
                mouseX={springX}
                mouseY={springY}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              onClick={() => scrollToTarget("#stats")}
              aria-label="Scroll to stats"
              animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 rounded-full flex items-center justify-center border cursor-pointer"
              style={{
                borderColor: "var(--cn-hairline)",
                backgroundColor: "rgba(255,255,255,0.6)",
                color: "var(--cn-ink)",
                willChange: "transform",
              }}
            >
              <ArrowDown size={18} />
            </motion.button>
          </div>
        </div>
      </section>

      {/* B3: Statement Scrub */}
      <section ref={statementRef} className="relative z-10 h-[200vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center max-w-[1160px] mx-auto px-6 md:px-10">
          <p
            className="cn-display font-bold uppercase text-center m-0"
            style={{
              fontSize: "clamp(36px, 5vw, 72px)",
              lineHeight: 1.08,
            }}
          >
            {STATEMENT_WORDS.map((word, idx) => (
              <StatementWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={STATEMENT_WORDS.length}
                progress={statementProgress}
                isHighlight={idx >= STATEMENT_WORDS.length - 2}
                reducedMotion={reducedMotion}
              />
            ))}
          </p>
        </div>
      </section>

      {/* Stats Row */}
      <section id="stats" className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-10 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            {
              custom: true,
              label: "Score range",
            },
            { node: <CountUpNumber target={8} reducedMotion={reducedMotion} />, label: "Engineered features" },
            { node: <CountUpNumber target={6} suffix=" mo" reducedMotion={reducedMotion} />, label: "Statements analyzed" },
            { node: <span>SHAP</span>, label: "Explainable scores" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
              whileInView={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reducedMotion ? 0.2 : 0.6,
                delay: reducedMotion ? 0 : idx * 0.1,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -4, boxShadow: "0 16px 40px rgba(120, 60, 20, 0.14)" }
              }
              className="cn-glass-card p-6 flex flex-col justify-between"
              style={{ willChange: "transform, opacity" }}
            >
              <div
                className="cn-display font-bold leading-none"
                style={{ fontSize: "40px", color: "var(--cn-ink)" }}
              >
                {stat.custom ? (
                  <>
                    300 to <CountUpNumber start={300} target={900} reducedMotion={reducedMotion} />
                  </>
                ) : (
                  stat.node
                )}
              </div>
              <div className="mt-3 text-[12px] font-medium" style={{ color: "var(--cn-muted)" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works (300vh sticky on desktop, stacked on mobile — untouched) */}
      <section
        id="how-it-works"
        ref={howRef}
        className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-10 py-16 md:py-0 md:h-[300vh]"
      >
        <div
          ref={stickyRef}
          className="md:sticky md:top-0 md:h-screen flex flex-col justify-center"
        >
          <h2
            className="cn-display font-bold uppercase mb-10"
            style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1, color: "var(--cn-ink)" }}
          >
            HOW IT WORKS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5 relative pl-6 flex flex-col gap-7">
              <div className="absolute left-1 top-2 bottom-2 w-[2px] bg-[#E6E2DD] rounded-full overflow-hidden">
                <motion.div
                  className="w-full h-full origin-top rounded-full"
                  style={{
                    backgroundColor: "var(--cn-orange)",
                    scaleY: reducedMotion ? 1 : lineScaleY,
                    willChange: "transform",
                  }}
                />
              </div>

              {STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={step.num}
                    onClick={() => setActiveStep(idx)}
                    className="cursor-pointer transition-opacity duration-300 relative"
                    style={{ opacity: isActive ? 1 : 0.4 }}
                  >
                    <span
                      className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full transition-transform duration-300"
                      style={{
                        backgroundColor: isActive ? "var(--cn-orange)" : "var(--cn-hairline)",
                        transform: isActive ? "scale(1.3)" : "scale(1)",
                      }}
                    />
                    <span
                      className="cn-display text-xs font-semibold tracking-wider block mb-1"
                      style={{ color: "var(--cn-muted)" }}
                    >
                      {step.num}
                    </span>
                    <h3
                      className="text-lg m-0"
                      style={{ color: "var(--cn-ink)", fontWeight: isActive ? 600 : 500 }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed m-0" style={{ color: "var(--cn-muted)" }}>
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="hidden md:block md:col-span-7">
              <StepDeviceCard activeStep={activeStep} reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>
      </section>

      {/* B4: Features (Horizontal Pinned Scroll on desktop, vertical stack on mobile) */}
      <section id="features" ref={featuresRef} className="relative z-10 md:h-[400vh]">
        <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-center overflow-x-clip py-16 md:py-0">
          <div className="max-w-[1360px] w-full mx-auto px-6 md:px-10 mb-8">
            <h2
              className="cn-display font-bold uppercase m-0"
              style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1, color: "var(--cn-ink)" }}
            >
              FEATURES
            </h2>
          </div>

          <motion.div
            style={{ x: reducedMotion ? 0 : featuresTrackX, willChange: "transform" }}
            className="hidden md:flex items-center gap-6 px-[10vw]"
          >
            {[
              {
                num: "01",
                title: "UPI velocity",
                desc: "Measures monthly digital payment frequency and consistency.",
                visual: (
                  <div className="flex items-end gap-3 h-28 mt-6">
                    {[40, 62, 55, 84, 76, 94].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: activeFeature === 0 ? 1 : 0.2 }}
                        transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_OUT_EXPO }}
                        style={{ height: `${h}%`, transformOrigin: "bottom", backgroundColor: "var(--cn-ink)" }}
                        className="flex-1 rounded-t-lg"
                      />
                    ))}
                  </div>
                ),
              },
              {
                num: "02",
                title: "Cash ratio",
                desc: "Tracks ATM withdrawals relative to total digital spend.",
                visual: (
                  <div className="flex items-center gap-6 mt-6">
                    <div className="relative w-24 h-24">
                      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#E6E2DD" strokeWidth="8" />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#14110F"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={251.2}
                          animate={{ strokeDashoffset: activeFeature === 1 ? 251.2 * 0.92 : 251.2 }}
                          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center cn-display font-bold text-xl">
                        8.0%
                      </span>
                    </div>
                    <span className="text-sm text-[#7A7570]">Low cash reliance</span>
                  </div>
                ),
              },
              {
                num: "03",
                title: "Recurring inflows",
                desc: "Detects regular salary or business credits across 6 months.",
                visual: (
                  <div className="relative flex items-center justify-between mt-12 px-2">
                    <div className="absolute left-2 right-2 top-1/2 h-[2px] bg-[#E6E2DD]" />
                    {["M1", "M2", "M3", "M4", "M5", "M6"].map((m, i) => (
                      <motion.div
                        key={m}
                        animate={{ scale: activeFeature === 2 ? 1 : 0.5, opacity: activeFeature === 2 ? 1 : 0.3 }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="relative z-10 w-8 h-8 rounded-full bg-[#14110F] text-white text-[10px] font-semibold flex items-center justify-center"
                      >
                        {m}
                      </motion.div>
                    ))}
                  </div>
                ),
              },
              {
                num: "04",
                title: "SHAP attribution",
                desc: "Shows exact positive and negative drivers behind every score.",
                visual: (
                  <div className="space-y-3 mt-6">
                    {[
                      { label: "Income stability", val: "+42", pos: true, w: "75%" },
                      { label: "UPI count", val: "+28", pos: true, w: "55%" },
                      { label: "Cash ratio", val: "-8", pos: false, w: "25%" },
                    ].map((b) => (
                      <div key={b.label} className="grid grid-cols-[1fr_1fr_40px] items-center gap-3 text-xs">
                        <span className="text-[#7A7570]">{b.label}</span>
                        <div className="h-2.5 bg-[#E6E2DD] rounded-full overflow-hidden">
                          <motion.div
                            animate={{ width: activeFeature === 3 ? b.w : "0%" }}
                            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: b.pos ? "var(--cn-positive)" : "var(--cn-negative)" }}
                          />
                        </div>
                        <span
                          className="font-mono font-semibold text-right"
                          style={{ color: b.pos ? "var(--cn-positive)" : "var(--cn-negative)" }}
                        >
                          {b.val}
                        </span>
                      </div>
                    ))}
                  </div>
                ),
              },
            ].map((panel, idx) => {
              const isFocused = activeFeature === idx;
              return (
                <motion.div
                  key={panel.num}
                  animate={{
                    scale: isFocused ? 1 : 0.92,
                    opacity: isFocused ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  className="w-[70vw] shrink-0 bg-white rounded-[24px] p-10 border border-[#E6E2DD]"
                  style={{ boxShadow: "var(--cn-shadow)", willChange: "transform, opacity" }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold m-0" style={{ color: "var(--cn-ink)" }}>
                        {panel.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#7A7570] max-w-md">{panel.desc}</p>
                    </div>
                    <span className="cn-display font-bold leading-none text-[#E6E2DD]" style={{ fontSize: "120px" }}>
                      {panel.num}
                    </span>
                  </div>
                  {panel.visual}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Mobile vertical stack */}
          <div className="md:hidden px-6 flex flex-col gap-4">
            {[
              { num: "01", title: "UPI velocity", desc: "Measures monthly digital payment frequency and consistency." },
              { num: "02", title: "Cash ratio", desc: "Tracks ATM withdrawals relative to total digital spend." },
              { num: "03", title: "Recurring inflows", desc: "Detects regular salary or business credits across 6 months." },
              { num: "04", title: "SHAP attribution", desc: "Shows exact positive and negative drivers behind every score." },
            ].map((p) => (
              <div key={p.num} className="bg-white rounded-[24px] p-6 border border-[#E6E2DD]">
                <div className="cn-display text-4xl font-bold text-[#E6E2DD]">{p.num}</div>
                <h3 className="text-lg font-semibold mt-2 m-0">{p.title}</h3>
                <p className="text-sm text-[#7A7570] mt-1 m-0">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* 4-dot indicator */}
          <div className="hidden md:flex justify-center gap-2.5 mt-8">
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: activeFeature === dot ? "var(--cn-orange)" : "var(--cn-hairline)",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* A2: Closing + Footer */}
      <footer
        className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-10 pt-16 pb-12"
        style={{ borderTop: "1px solid var(--cn-hairline)" }}
      >
        {/* Full-width SVG Wordmark (never clipped, visible even if JS fails) */}
        <div ref={wordmarkRef} className="cn-wordmark-mask w-full mb-10">
          <svg
            viewBox="0 0 1000 175"
            className={`w-full h-auto block ${wordmarkVisible ? "cn-wordmark-rise" : ""}`}
            aria-label="CREDNOVA"
          >
            <text
              x="500"
              y="150"
              textAnchor="middle"
              fill="#14110F"
              fontFamily="Oswald, sans-serif"
              fontWeight="700"
              fontSize="168"
              letterSpacing="-2"
            >
              CREDNOVA
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-10">
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed max-w-md m-0" style={{ color: "var(--cn-muted)" }}>
              Explainable credit underwriting built on real cashflow, UPI velocity, and transparent
              SHAP scoring.
            </p>
            <div className="mt-6 relative inline-block">
              {!reducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0, 0.35] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border-2 border-[#14110F] pointer-events-none"
                />
              )}
              <MagneticPillButton to="/sign-in" reducedMotion={reducedMotion}>
                Start your analysis
              </MagneticPillButton>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col lg:items-end justify-between gap-8">
            <form onSubmit={handleEarlyAccess} className="w-full max-w-md">
              <label
                className="block text-xs font-medium uppercase tracking-wider mb-2"
                style={{ color: "var(--cn-muted)" }}
              >
                Get early access
              </label>
              <div
                className="flex items-center p-1.5 rounded-full bg-white border transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#14110F]/20"
                style={{ borderColor: "var(--cn-hairline)" }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={subscribed ? "You're on the list!" : "Enter your email"}
                  className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-[#14110F] placeholder:text-[#7A7570]"
                />
                <button
                  type="submit"
                  aria-label="Get early access"
                  className="group w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white"
                  style={{ backgroundColor: "var(--cn-ink)" }}
                >
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:rotate-45"
                  />
                </button>
              </div>
            </form>

            <div className="flex flex-wrap gap-8 text-xs font-medium" style={{ color: "var(--cn-muted)" }}>
              <a
                href="#stats"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#stats");
                }}
                className="no-underline hover:opacity-70"
                style={{ color: "var(--cn-muted)" }}
              >
                About
              </a>
              <a
                href="#how-it-works"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#how-it-works");
                }}
                className="no-underline hover:opacity-70"
                style={{ color: "var(--cn-muted)" }}
              >
                How it works
              </a>
              <a
                href="https://github.com/Aditya9207/CredNova-Frontend"
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:opacity-70"
                style={{ color: "var(--cn-muted)" }}
              >
                GitHub
              </a>
              <Link to="/credit-ai" className="no-underline hover:opacity-70" style={{ color: "var(--cn-muted)" }}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
