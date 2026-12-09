import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";

type Variant = "fullscreen" | "section";

type Props = {
  variant?: Variant;
  title?: string;
  messages?: string[];
  className?: string;
};

const DEFAULT_MESSAGES = [
  "Working on your assessment…",
  "Almost there…",
  "Preparing your dashboard…",
];

/**
 * CredNova logo sting loading animation:
 * 1. Tilted ink card with burnt-orange stripe whips in from the left
 * 2. Speed lines + CREDNOVA wordmark reveal
 * 3. Perspective tech grid + gentle bob + glossy light sweep
 * 4. Card streaks out to upper-right and loops
 */
export default function CredNovaMaterialLoader({
  variant = "fullscreen",
  title = "CREDNOVA",
  messages = DEFAULT_MESSAGES,
  className = "",
}: Props) {
  const [idx, setIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (messages.length <= 1) return;
    const t = window.setInterval(() => {
      setIdx((i) => (i + 1) % messages.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, [messages.length]);

  const msg = messages[idx] ?? messages[0];

  const inner = (
    <div className="relative flex flex-col items-center justify-center w-full max-w-md px-6 py-10 overflow-hidden">
      {/* Perspective tech grid (fades in during mid-phase) */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0, 0, 0.35, 0.35, 0] }}
          transition={{ duration: 2, repeat: Infinity, times: [0, 0.3, 0.42, 0.85, 1] }}
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(232,112,58,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,112,58,0.16) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            transform: "perspective(500px) rotateX(55deg) scale(1.5)",
            transformOrigin: "center 70%",
          }}
        />
      )}

      <div className="relative flex flex-col items-center justify-center w-72 h-52">
        {/* Speed lines behind card */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: [0, 1, 1, 0.4, 0],
              scaleX: [0.3, 1, 1.4, 1, 0.2],
              x: [-40, 0, 40, 0, 80],
            }}
            transition={{ duration: 2, repeat: Infinity, times: [0, 0.15, 0.4, 0.75, 1] }}
            className="absolute left-2 top-14 flex flex-col gap-2 pointer-events-none"
          >
            <span className="w-12 h-1 rounded-full bg-[#FF8A4C]" />
            <span className="w-16 h-1 rounded-full bg-[#14110F]" />
            <span className="w-10 h-1 rounded-full bg-[#FF8A4C]" />
          </motion.div>
        )}

        {/* Animated Credit Card */}
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [-200, 0, 0, 0, 240],
                  y: [0, 0, -6, 0, -160],
                  rotate: [-18, -10, 0, 0, -15],
                  scale: [0.85, 1, 1.04, 1, 0.7],
                  opacity: [0, 1, 1, 1, 0],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            times: [0, 0.14, 0.42, 0.82, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative w-36 h-24 rounded-2xl bg-[#14110F] shadow-xl overflow-hidden flex flex-col justify-between p-3.5 border border-white/10"
        >
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-4 w-12 h-36 bg-[#E8703A] rotate-[24deg]"
          />
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-140%", "220%"] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
              className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]"
            />
          )}
          <div className="w-6 h-4 rounded-sm bg-[#FFC4A3] relative z-10" />
          <div className="flex gap-2 relative z-10">
            <span className="w-8 h-1 rounded-full bg-[#FFC4A3]/80" />
            <span className="w-5 h-1 rounded-full bg-[#FFC4A3]/50" />
          </div>
        </motion.div>

        {/* Wordmark */}
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  opacity: [0, 1, 1, 0.9, 0],
                  y: [12, 0, 0, 0, -8],
                }
          }
          transition={{ duration: 2, repeat: Infinity, times: [0, 0.18, 0.45, 0.85, 1] }}
          className="cn-display text-2xl font-bold uppercase tracking-[0.18em] text-[#14110F] mt-6"
        >
          {title}
        </motion.div>
      </div>

      <p className="text-sm text-[#7A7570] mt-2 text-center" key={idx}>
        {msg}
      </p>
    </div>
  );

  if (variant === "section") {
    return (
      <div className={`flex items-center justify-center py-8 ${className}`} role="status" aria-live="polite">
        {inner}
      </div>
    );
  }

  return createPortal(
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-[#EFEDEA]/95 backdrop-blur-sm ${className}`}
      role="status"
      aria-live="polite"
    >
      {inner}
    </div>,
    document.body
  );
}
