import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const DIVIDER_NOTES = [
  { sym: "♩", pct: 18, line: 0, delay: 1.0 },
  { sym: "♫", pct: 33, line: 3, delay: 1.18 },
  { sym: "♬", pct: 52, line: 1, delay: 1.35 },
  { sym: "♪", pct: 69, line: 4, delay: 1.52 },
  { sym: "♩", pct: 83, line: 2, delay: 1.68 },
];

// The line spacing: 5 lines, 10px apart, centred in a 88px tall band
// lines sit at y = 22, 32, 42, 52, 62 (centred in 88px = top margin ~22px, bottom margin ~26px)
const LINE_Y = [22, 32, 42, 52, 62];

export function MusicSheetDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: "relative",
        width: "100%",
        height: 88,
        overflow: "hidden",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    >
      {/* Treble clef */}
      <motion.div
        initial={{ opacity: 0, x: -28, scale: 0.65 }}
        animate={inView ? { opacity: 0.6, x: 0, scale: 1 } : {}}
        transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
        style={{
          position: "absolute",
          left: 40,
          top: "50%",
          transform: "translateY(-52%)",
          fontSize: 46,
          color: "#C17F2A",
          fontFamily: "system-ui,'Segoe UI Symbol',sans-serif",
          lineHeight: 1,
          zIndex: 5,
        }}
      >
        𝄞
      </motion.div>

      {/* Bass clef (right side) */}
      <motion.div
        initial={{ opacity: 0, x: 28, scale: 0.65 }}
        animate={inView ? { opacity: 0.35, x: 0, scale: 1 } : {}}
        transition={{ duration: 0.75, delay: 0.9, ease: "easeOut" }}
        style={{
          position: "absolute",
          right: 40,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: 32,
          color: "#C17F2A",
          fontFamily: "system-ui,'Segoe UI Symbol',sans-serif",
          lineHeight: 1,
          zIndex: 5,
        }}
      >
        𝄢
      </motion.div>

      {/* 5 staff lines — draw from center outward */}
      {LINE_Y.map((top, i) => (
        <motion.div
          key={i}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.08 + i * 0.06, ease: "easeOut" }}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top,
            height: 1.5,
            background: "rgba(139,94,60,0.2)",
            transformOrigin: "center",
          }}
        />
      ))}

      {/* Notes on the staff */}
      {DIVIDER_NOTES.map((n, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0, y: -6 }}
          animate={inView ? { opacity: 0.8, scale: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: n.delay }}
          style={{
            position: "absolute",
            left: `${n.pct}%`,
            top: LINE_Y[n.line] - 14,
            fontSize: 18,
            color: "#C17F2A",
            fontFamily: "system-ui,'Segoe UI Symbol',sans-serif",
            lineHeight: 1,
            zIndex: 5,
          }}
        >
          {n.sym}
        </motion.div>
      ))}

      {/* Central glow line */}
      <div style={{
        position: "absolute",
        left: "8%", right: "8%",
        top: 42,
        height: 1,
        background: "linear-gradient(90deg, transparent, rgba(193,127,42,0.12) 20%, rgba(193,127,42,0.12) 80%, transparent)",
      }}/>
    </div>
  );
}
