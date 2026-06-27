import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useAppReady } from "@/contexts/AppReadyContext";

const LETTERS = "Sforzando".split("");

export function LoadingScreen() {
  const { markReady } = useAppReady();
  const [phase, setPhase] = useState<"piano" | "text" | "exit">("piano");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("text"), 900);
    const t2 = setTimeout(() => setPhase("exit"), 2500);
    const t3 = setTimeout(() => {
      markReady();        // ← Hero can now start animating
      setDone(true);
    }, 3100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [markReady]);

  if (done) return null;

  const whiteKeys = [0, 1, 2, 3, 4, 5, 6];
  const blackKeyPositions = [0.6, 1.6, 3.6, 4.6, 5.6];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "linear-gradient(160deg, #FFF8EE 0%, #FDF0D5 50%, #FDECC4 100%)" }}
        >
          {/* Warm orbs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-[-15%] left-[-10%] w-[60vw] h-[60vw] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(255,193,80,0.25) 0%, transparent 70%)" }}
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-[-10%] right-[-15%] w-[50vw] h-[50vw] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(220,140,60,0.2) 0%, transparent 70%)" }}
            />
          </div>

          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <LogoMark size={72} />
          </motion.div>

          {/* Piano keys */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="relative flex mb-8"
            style={{ width: 238, height: 80 }}
          >
            {whiteKeys.map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.28 + i * 0.065, duration: 0.38, ease: "easeOut" }}
                className="relative z-0 mx-[1.5px] rounded-b-lg"
                style={{
                  width: 30,
                  height: 80,
                  transformOrigin: "top",
                  background: "linear-gradient(180deg, #FFFDF8 0%, #FFF3D8 100%)",
                  border: "1px solid rgba(193,127,42,0.2)",
                  boxShadow: "0 3px 8px rgba(193,127,42,0.08)",
                }}
              />
            ))}
            {blackKeyPositions.map((pos, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.52 + i * 0.065, duration: 0.32, ease: "easeOut" }}
                className="absolute z-10 rounded-b-md"
                style={{
                  left: pos * 33 + 22,
                  top: 0,
                  width: 20,
                  height: 50,
                  transformOrigin: "top",
                  background: "linear-gradient(180deg, #3D2B0E 0%, #6B4A1E 100%)",
                  boxShadow: "inset 0 -3px 6px rgba(255,220,150,0.15), 2px 3px 8px rgba(0,0,0,0.3)",
                }}
              />
            ))}
          </motion.div>

          {/* Brand name — letter-by-letter */}
          {phase !== "piano" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-baseline gap-px overflow-hidden"
            >
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: i * 0.055, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: "inline-block",
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "2.4rem",
                    fontWeight: 700,
                    fontStyle: "italic",
                    color: "#2C1A0E",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
          )}

          {phase !== "piano" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-2 text-xs font-semibold tracking-[0.35em] uppercase"
              style={{ color: "#C17F2A" }}
            >
              Music Academy · Chennai
            </motion.p>
          )}

          {/* Progress bar */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2" style={{ width: 120 }}>
            <div className="h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(193,127,42,0.18)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #C17F2A, #E8A845)" }}
                initial={{ scaleX: 0, transformOrigin: "left" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.4, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Shared logo mark SVG ─── */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Warm gradient background circle */}
      <defs>
        <radialGradient id="logoGrad" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F0C060" />
          <stop offset="100%" stopColor="#B86E1A" />
        </radialGradient>
        <filter id="logoGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <circle cx="28" cy="28" r="28" fill="url(#logoGrad)" />
      {/* Treble-clef-inspired musical S mark */}
      <path
        d="M28 10 C28 10 38 13 38 20 C38 25.5 33 28 28 29.5 C34 31 39 35 39 41 C39 47 33.5 51 28 51 C22.5 51 17 47 17 41"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        filter="url(#logoGlow)"
      />
      <path
        d="M28 10 L28 48"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {/* Note flag */}
      <path
        d="M28 14 C32 12 36 14 36 18 C36 22 32 23 28 22"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Base note head */}
      <ellipse cx="25" cy="46" rx="5" ry="3.5" fill="white" opacity="0.95" />
    </svg>
  );
}
