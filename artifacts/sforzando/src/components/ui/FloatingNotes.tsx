import { useEffect, useRef } from "react";

// Pre-seeded config — no Math.random on render (avoids SSR mismatch & re-render drift)
const NOTES = [
  { id: 0,  sym: "𝄞", left: 4,  size: 50, delay: 0,    dur: 24, xA:  22, xB: -12, rotA:  10, rotB:  -5, op: 0.13 },
  { id: 1,  sym: "♪",  left: 13, size: 18, delay: 3.5,  dur: 19, xA: -16, xB:  10, rotA: -12, rotB:   7, op: 0.17 },
  { id: 2,  sym: "♫",  left: 23, size: 30, delay: 7,    dur: 26, xA:  18, xB: -20, rotA:  14, rotB:  -8, op: 0.12 },
  { id: 3,  sym: "♬",  left: 34, size: 22, delay: 1.8,  dur: 21, xA: -20, xB:  14, rotA:  -9, rotB:   5, op: 0.15 },
  { id: 4,  sym: "♭",  left: 45, size: 20, delay: 5.5,  dur: 23, xA:  25, xB: -10, rotA:   8, rotB: -12, op: 0.11 },
  { id: 5,  sym: "♩",  left: 55, size: 16, delay: 9.2,  dur: 20, xA: -14, xB:  18, rotA: -16, rotB:   6, op: 0.16 },
  { id: 6,  sym: "𝄢",  left: 65, size: 40, delay: 2.5,  dur: 27, xA:  16, xB: -22, rotA:   6, rotB: -10, op: 0.11 },
  { id: 7,  sym: "♯",  left: 75, size: 18, delay: 11.5, dur: 22, xA: -22, xB:  12, rotA: -12, rotB:   8, op: 0.14 },
  { id: 8,  sym: "♫",  left: 85, size: 26, delay: 6,    dur: 24, xA:  20, xB: -16, rotA:  18, rotB:  -6, op: 0.12 },
  { id: 9,  sym: "♪",  left: 93, size: 14, delay: 4,    dur: 18, xA: -18, xB:   8, rotA:  -8, rotB:  14, op: 0.18 },
  { id: 10, sym: "♬",  left: 9,  size: 34, delay: 14,   dur: 29, xA:  12, xB: -18, rotA:  10, rotB: -14, op: 0.10 },
  { id: 11, sym: "♩",  left: 79, size: 20, delay: 8.5,  dur: 23, xA: -24, xB:  16, rotA: -20, rotB:  10, op: 0.14 },
];

// Build CSS @keyframes as a string — injected once, runs in compositor thread
function buildCSS() {
  return NOTES.map(
    (n) => `
    @keyframes fn_${n.id} {
      0%   { transform: translateY(105vh) translateX(0px)        rotate(0deg);         opacity: 0; }
      10%  {                                                                             opacity: ${n.op}; }
      48%  { transform: translateY(52vh)  translateX(${n.xA}px)  rotate(${n.rotA}deg); opacity: ${n.op}; }
      88%  {                                                                             opacity: ${n.op}; }
      96%  {                                                                             opacity: 0; }
      100% { transform: translateY(-12vh) translateX(${n.xB}px)  rotate(${n.rotB}deg); opacity: 0; }
    }`
  ).join("\n");
}

export function FloatingNotes() {
  const styleRef = useRef<HTMLStyleElement | null>(null);

  useEffect(() => {
    if (styleRef.current) return;
    const el = document.createElement("style");
    el.dataset.floatingNotes = "1";
    el.textContent = buildCSS();
    document.head.appendChild(el);
    styleRef.current = el;
    return () => { styleRef.current?.remove(); styleRef.current = null; };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 3,
        overflow: "hidden",
      }}
    >
      {NOTES.map((n) => (
        <div
          key={n.id}
          style={{
            position: "absolute",
            left: `${n.left}%`,
            bottom: 0,
            fontSize: n.size,
            color: `rgba(193,127,42,${n.op})`,
            fontFamily: "system-ui, 'Segoe UI Symbol', sans-serif",
            lineHeight: 1,
            animation: `fn_${n.id} ${n.dur}s ${n.delay}s linear infinite`,
            willChange: "transform, opacity",
            userSelect: "none",
          }}
        >
          {n.sym}
        </div>
      ))}
    </div>
  );
}
