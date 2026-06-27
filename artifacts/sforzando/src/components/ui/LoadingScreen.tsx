import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const LETTERS = "Sforzando".split("");

export function LoadingScreen() {
  const [phase, setPhase] = useState<"piano" | "text" | "exit">("piano");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("text"), 900);
    const t2 = setTimeout(() => setPhase("exit"), 2600);
    const t3 = setTimeout(() => setDone(true), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (done) return null;

  const whiteKeys = [0,1,2,3,4,5,6];
  const blackKeyPositions = [0.6, 1.6, 3.6, 4.6, 5.6];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "linear-gradient(160deg, #FFF8EE 0%, #FDF0D5 50%, #FDECC4 100%)" }}
        >
          {/* Warm decorative orbs */}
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

          {/* Musical note SVG */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <motion.path
                d="M32 58 L32 22 L62 16 L62 30 L44 35 L44 62 C44 67.5 39 72 33 70 C27 68 24 63 27 59 C29 56 32 55.5 32 58Z"
                stroke="#C17F2A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
              <motion.circle
                cx="33" cy="62" r="8"
                fill="rgba(193,127,42,0.15)"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, duration: 0.4 }}
              />
            </svg>
          </motion.div>

          {/* Piano keys */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative flex mb-10"
            style={{ width: 238, height: 80 }}
          >
            {whiteKeys.map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0, originY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.3 + i * 0.07, duration: 0.4, ease: "easeOut" }}
                className="relative z-0 mx-[1.5px] rounded-b-lg border border-amber-200/80 shadow-sm"
                style={{
                  width: 30,
                  height: 80,
                  background: "linear-gradient(180deg, #FFFDF8 0%, #FFF3D8 100%)",
                }}
              />
            ))}
            {blackKeyPositions.map((pos, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0, originY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.55 + i * 0.07, duration: 0.35, ease: "easeOut" }}
                className="absolute z-10 rounded-b-md"
                style={{
                  left: pos * 33 + 22,
                  top: 0,
                  width: 20,
                  height: 50,
                  background: "linear-gradient(180deg, #3D2B0E 0%, #6B4A1E 100%)",
                  boxShadow: "inset 0 -3px 6px rgba(255,220,150,0.15), 2px 3px 8px rgba(0,0,0,0.3)",
                }}
              />
            ))}
          </motion.div>

          {/* Brand name letter reveal */}
          {phase !== "piano" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-baseline gap-0.5 overflow-hidden"
            >
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-4xl font-black tracking-tight"
                  style={{
                    color: "#2C1A0E",
                    display: "inline-block",
                    transformOrigin: "top center",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
          )}
          {phase !== "piano" && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-2 text-sm font-medium tracking-[0.3em] uppercase"
              style={{ color: "#C17F2A" }}
            >
              Music Academy · Chennai
            </motion.p>
          )}

          {/* Progress bar */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            style={{ width: 120 }}
          >
            <div className="h-0.5 rounded-full bg-amber-200/50 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #C17F2A, #E8A845)" }}
                initial={{ scaleX: 0, transformOrigin: "left" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
