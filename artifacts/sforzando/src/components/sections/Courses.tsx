import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ── Course data ──────────────────────────────────────────────────────────────
const COURSES = [
  {
    title: "Piano",
    subtitle: "Classical · Jazz · Contemporary",
    level: "All Levels", duration: "12 months",
    desc: "Build an unshakeable foundation — from your first scales to complex concertos, under expert guidance.",
    bg: "linear-gradient(160deg,#1C0A00 0%,#3A1800 100%)",
    accent: "#E8A845", accentDim: "rgba(232,168,69,0.18)",
    tagBg: "rgba(232,168,69,0.2)", tagColor: "#E8A845",
  },
  {
    title: "Keyboard",
    subtitle: "Pop · Electronic · Modern",
    level: "Beginner+", duration: "8 months",
    desc: "Master modern keyboard technique and create music across pop, electronic, and film score styles.",
    bg: "linear-gradient(160deg,#050A2A 0%,#0D1A4A 100%)",
    accent: "#60A5FA", accentDim: "rgba(96,165,250,0.18)",
    tagBg: "rgba(96,165,250,0.2)", tagColor: "#60A5FA",
  },
  {
    title: "Acoustic Guitar",
    subtitle: "Folk · Classical · Fingerpicking",
    level: "All Levels", duration: "10 months",
    desc: "Discover fingerpicking, strumming patterns, and the timeless art of classical guitar technique.",
    bg: "linear-gradient(160deg,#0A0500 0%,#251200 100%)",
    accent: "#F59E0B", accentDim: "rgba(245,158,11,0.18)",
    tagBg: "rgba(245,158,11,0.2)", tagColor: "#F59E0B",
  },
  {
    title: "Electric Guitar",
    subtitle: "Rock · Blues · Metal",
    level: "Beginner+", duration: "10 months",
    desc: "Express your inner rock hero — power chords, riffs, scales, and stage-ready technique.",
    bg: "linear-gradient(160deg,#0A0010 0%,#1A0030 100%)",
    accent: "#A855F7", accentDim: "rgba(168,85,247,0.18)",
    tagBg: "rgba(168,85,247,0.2)", tagColor: "#A855F7",
  },
  {
    title: "Violin",
    subtitle: "Classical · Western · Carnatic",
    level: "All Levels", duration: "14 months",
    desc: "One of the most expressive instruments in the world — bowing, scales, and beautiful compositions.",
    bg: "linear-gradient(160deg,#020A02 0%,#061A06 100%)",
    accent: "#34D399", accentDim: "rgba(52,211,153,0.18)",
    tagBg: "rgba(52,211,153,0.2)", tagColor: "#34D399",
  },
  {
    title: "Drums",
    subtitle: "Rock · Jazz · Fusion",
    level: "All Levels", duration: "8 months",
    desc: "Feel the beat — learn rudiments, fills, grooves, and complex time signatures from scratch.",
    bg: "linear-gradient(160deg,#180000 0%,#3A0000 100%)",
    accent: "#F87171", accentDim: "rgba(248,113,113,0.18)",
    tagBg: "rgba(248,113,113,0.2)", tagColor: "#F87171",
  },
  {
    title: "Vocals",
    subtitle: "Hindustani · Western · Carnatic",
    level: "All Levels", duration: "Ongoing",
    desc: "Unlock your true voice — breath control, pitch, range expansion, and stage performance.",
    bg: "linear-gradient(160deg,#0A0018 0%,#1A0038 100%)",
    accent: "#F472B6", accentDim: "rgba(244,114,182,0.18)",
    tagBg: "rgba(244,114,182,0.2)", tagColor: "#F472B6",
  },
  {
    title: "Music Theory",
    subtitle: "Foundation · Harmony · Composition",
    level: "All Levels", duration: "6 months",
    desc: "Understand the language of music — scales, chords, harmony, rhythm, and how it all fits together.",
    bg: "linear-gradient(160deg,#001210 0%,#002520 100%)",
    accent: "#2DD4BF", accentDim: "rgba(45,212,191,0.18)",
    tagBg: "rgba(45,212,191,0.2)", tagColor: "#2DD4BF",
  },
];

// ── Piano keyboard animation ─────────────────────────────────────────────────
const PIANO_SEQ = [0, 2, 4, 3, 5, 4, 2, 0, 6, 4, 1, 3];
const BLACK_KEY_X = [23, 59, 131, 167, 203]; // pixel positions of black keys

type FloatNote = { id: number; x: number };

function PianoAnim({ isActive }: { isActive: boolean }) {
  const [pressed, setPressed] = useState<number | null>(null);
  const [floatNotes, setFloatNotes] = useState<FloatNote[]>([]);
  const seqRef = useRef(0);
  const noteIdRef = useRef(0);

  useEffect(() => {
    if (!isActive) { setPressed(null); return; }
    const t = setInterval(() => {
      const key = PIANO_SEQ[seqRef.current % PIANO_SEQ.length];
      seqRef.current++;
      setPressed(key);
      const id = noteIdRef.current++;
      setFloatNotes(prev => [...prev.slice(-5), { id, x: key * 36 + 8 }]);
      const off = setTimeout(() => setPressed(null), 290);
      return () => clearTimeout(off);
    }, 520);
    return () => clearInterval(t);
  }, [isActive]);

  return (
    <div className="relative select-none" style={{ width: 256 }}>
      {/* Floating notes */}
      <AnimatePresence>
        {floatNotes.map(n => (
          <motion.div key={n.id}
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -72 }}
            exit={{}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{
              position: "absolute", bottom: 175, left: n.x,
              fontSize: 18, color: "#E8A845",
              fontFamily: "system-ui,'Segoe UI Symbol',sans-serif",
              pointerEvents: "none",
            }}
          >♪</motion.div>
        ))}
      </AnimatePresence>

      {/* Keys */}
      <div className="relative flex" style={{ height: 160 }}>
        {[0,1,2,3,4,5,6].map(i => {
          const on = pressed === i;
          return (
            <div key={i} style={{
              width: 36, height: 160, flexShrink: 0,
              background: on ? "linear-gradient(180deg,#E8A845,#FCD34D)" : "rgba(255,255,255,0.93)",
              borderRight: "1px solid rgba(0,0,0,0.12)",
              borderRadius: "0 0 6px 6px",
              transition: "all 0.09s ease",
              transform: on ? "scaleY(0.97) translateY(3px)" : "none",
              transformOrigin: "top",
              boxShadow: on ? "0 0 28px rgba(232,168,69,0.9),inset 0 -3px 0 rgba(0,0,0,0.15)" : "inset 0 -3px 0 rgba(0,0,0,0.1)",
            }}/>
          );
        })}
        {/* Black keys */}
        {BLACK_KEY_X.map((lx, i) => (
          <div key={i} style={{
            position: "absolute", top: 0, left: lx,
            width: 22, height: 96, borderRadius: "0 0 4px 4px", zIndex: 10,
            background: "#1A0A02",
            boxShadow: "2px 5px 0 rgba(0,0,0,0.6)",
            transition: "all 0.09s ease",
          }}/>
        ))}
      </div>
      <div style={{ height: 10, background: "rgba(0,0,0,0.45)", borderRadius: "0 0 8px 8px" }}/>
    </div>
  );
}

// ── Guitar strings (div-based — avoids SVG path-morphing issues) ─────────────
const GUITAR_STRING_DEFS = [
  { h: 3.0, dur: 0.36, amp: 1.8, delay: 0.00, op: 1.00 },
  { h: 2.5, dur: 0.41, amp: 1.6, delay: 0.06, op: 0.92 },
  { h: 2.0, dur: 0.46, amp: 1.4, delay: 0.12, op: 0.84 },
  { h: 1.6, dur: 0.50, amp: 1.2, delay: 0.18, op: 0.76 },
  { h: 1.3, dur: 0.54, amp: 1.1, delay: 0.24, op: 0.68 },
  { h: 1.0, dur: 0.58, amp: 1.0, delay: 0.30, op: 0.60 },
];

function GuitarAnim({ isActive, accent }: { isActive: boolean; accent: string }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        animate={isActive ? { rotate: [-1, 1, -1, 0] } : {}}
        transition={{ duration: 0.28, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 72, lineHeight: 1 }}
      >
        🎸
      </motion.div>
      <div className="flex flex-col gap-2" style={{ width: 230 }}>
        {GUITAR_STRING_DEFS.map((s, i) => (
          <motion.div
            key={i}
            style={{ height: s.h, borderRadius: 999,
              background: isActive ? accent : "rgba(255,255,255,0.18)",
              opacity: isActive ? s.op : 0.22,
            }}
            animate={isActive ? { scaleY: [1, s.amp, 0.6, 1.3, 1] } : { scaleY: 1 }}
            transition={{ duration: s.dur, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Drum ripples ───────────────────────────────────────────────────────────────
function DrumAnim({ isActive, accent }: { isActive: boolean; accent: string }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
      <div style={{
        width: 190, height: 190, borderRadius: "50%",
        border: `6px solid ${accent}30`,
        background: `radial-gradient(circle at 42% 38%,${accent}1A,transparent 70%)`,
        position: "absolute",
      }}/>
      <div style={{
        width: 140, height: 140, borderRadius: "50%",
        border: `3px solid ${accent}60`,
        background: `radial-gradient(circle at 42% 38%,${accent}22,transparent)`,
        position: "absolute",
      }}/>
      {isActive && [0, 1, 2].map(i => (
        <motion.div key={i}
          style={{
            position: "absolute",
            width: 140, height: 140, borderRadius: "50%",
            border: `2px solid ${accent}`,
          }}
          animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.47, ease: "easeOut" }}
        />
      ))}
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: accent, position: "absolute" }}/>
      <div style={{ fontSize: 48, position: "relative" }}>🥁</div>
    </div>
  );
}

// ── Vocals equalizer ──────────────────────────────────────────────────────────
const EQ_H = [14, 42, 28, 55, 32, 50, 20, 58, 38, 46, 24, 52];
function VocalsAnim({ isActive, accent }: { isActive: boolean; accent: string }) {
  return (
    <div className="flex flex-col items-center gap-5">
      <div style={{ fontSize: 70 }}>🎤</div>
      <div className="flex items-end gap-1" style={{ height: 64 }}>
        {EQ_H.map((h, i) => (
          <motion.div key={i}
            style={{ width: 12, borderRadius: 4, background: `linear-gradient(to top,${accent},${accent}80)` }}
            animate={isActive ? { height: [8, h, 8] } : { height: 8 }}
            transition={{ duration: 0.35 + (i % 4) * 0.08, repeat: Infinity, ease: "easeInOut", delay: (i % 6) * 0.06 }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Generic animated emoji ─────────────────────────────────────────────────────
const EMOJIS: Record<string, string> = {
  Violin: "🎻", "Music Theory": "🎼", Keyboard: "🎹",
  "Electric Guitar": "🎸",
};
function GenericAnim({ title, isActive, accent }: { title: string; isActive: boolean; accent: string }) {
  const em = EMOJIS[title] ?? "🎵";
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        animate={isActive ? { scale: [1, 1.06, 1], rotate: [-2, 2, -2, 0] } : {}}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: 90, lineHeight: 1 }}
      >
        {em}
      </motion.div>
      {isActive && (
        <div className="flex gap-3">
          {["♪","♫","♬"].map((n, i) => (
            <motion.div key={i}
              style={{ fontSize: 22, color: accent, fontFamily: "system-ui,'Segoe UI Symbol',sans-serif" }}
              animate={{ y: [0, -14, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
            >
              {n}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function InstrumentVisual({ title, isActive, accent }: { title: string; isActive: boolean; accent: string }) {
  if (title === "Piano") return <PianoAnim isActive={isActive} />;
  if (title === "Acoustic Guitar" || title === "Electric Guitar") return <GuitarAnim isActive={isActive} accent={accent} />;
  if (title === "Drums") return <DrumAnim isActive={isActive} accent={accent} />;
  if (title === "Vocals") return <VocalsAnim isActive={isActive} accent={accent} />;
  return <GenericAnim title={title} isActive={isActive} accent={accent} />;
}

// ── Card ───────────────────────────────────────────────────────────────────────
const CARD_W = 420;
const CARD_H = 560;
const CARD_GAP = 450;

function getOffset(idx: number, active: number, total: number): number {
  let off = ((idx - active) % total + total) % total;
  if (off > total / 2) off -= total;
  return off;
}

function CourseCard({ course, isActive }: { course: typeof COURSES[0]; isActive: boolean }) {
  return (
    <div className="rounded-3xl overflow-hidden h-full flex flex-col shadow-2xl"
      style={{ background: course.bg, border: `1px solid ${isActive ? course.accent + "55" : "rgba(255,255,255,0.06)"}` }}>

      {/* Active glow ring */}
      {isActive && (
        <div className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{ boxShadow: `0 0 60px ${course.accent}30, inset 0 0 30px ${course.accent}08` }}/>
      )}

      {/* ── Instrument visual area ── */}
      <div className="relative flex-1 flex items-center justify-center py-8 overflow-hidden">
        {/* Background radial glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${course.accentDim}, transparent)` }}/>

        {/* Ambient floating notes (when active) */}
        {isActive && ["♩","♬","♭"].map((n, i) => (
          <motion.div key={i}
            className="absolute pointer-events-none select-none"
            style={{
              fontSize: 14, color: course.accent + "70",
              fontFamily: "system-ui,'Segoe UI Symbol',sans-serif",
              left: `${20 + i * 30}%`, top: `${15 + i * 15}%`,
            }}
            animate={{ y: [0, -22, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2.5 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
          >{n}</motion.div>
        ))}

        <InstrumentVisual title={course.title} isActive={isActive} accent={course.accent} />
      </div>

      {/* ── Info area ── */}
      <div className="px-7 pb-7 pt-5" style={{ borderTop: `1px solid ${course.accent}1A` }}>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold rounded-full px-3 py-1"
            style={{ background: course.tagBg, color: course.tagColor }}>
            {course.level}
          </span>
          <span className="text-xs font-medium" style={{ color: course.accent + "99" }}>
            {course.duration}
          </span>
        </div>

        <h3 className="font-extrabold text-2xl mb-1" style={{ color: "#FDF0D5" }}>{course.title}</h3>
        <div className="text-xs font-semibold mb-3 tracking-wider" style={{ color: course.accent + "CC" }}>
          {course.subtitle}
        </div>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#8B6A52" }}>{course.desc}</p>

        <motion.button
          whileHover={isActive ? { scale: 1.04, y: -2 } : {}}
          whileTap={isActive ? { scale: 0.97 } : {}}
          className="w-full font-bold py-3.5 rounded-xl text-sm transition-opacity"
          style={{
            background: isActive ? `linear-gradient(135deg,${course.accent},${course.accent}CC)` : "rgba(255,255,255,0.06)",
            color: isActive ? "#1A0A02" : course.accent + "66",
            boxShadow: isActive ? `0 6px 24px ${course.accent}40` : "none",
          }}
        >
          {isActive ? "Enroll Now →" : course.title}
        </motion.button>
      </div>
    </div>
  );
}

// ── Main Courses section ───────────────────────────────────────────────────────
export function Courses() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = COURSES.length;

  const prev = useCallback(() => setActive(a => (a - 1 + total) % total), [total]);
  const next = useCallback(() => setActive(a => (a + 1) % total), [total]);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [paused, next]);

  // Keyboard navigation
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [prev, next]);

  return (
    <section id="courses" className="py-28 relative overflow-hidden" style={{ background: "#FFF8EE" }}>
      {/* Section ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 40% at 50% 20%, rgba(193,127,42,0.08), transparent 70%)" }}/>

      {/* Staff lines decoration */}
      {[15, 26, 37, 48, 59].map((pct, i) => (
        <div key={i} className="absolute left-0 right-0 pointer-events-none"
          style={{ top: `${pct}%`, height: 1, background: "rgba(193,127,42,0.08)" }}/>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-5"
            style={{ background: "rgba(193,127,42,0.15)", color: "#E8A845", border: "1px solid rgba(193,127,42,0.28)" }}>
            ♪ Our Programs
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-5 leading-tight" style={{ color: "#2C1A0E" }}>
            Choose Your{" "}
            <span style={{
              background: "linear-gradient(135deg,#C17F2A,#E8A845,#D4AF37)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              Musical Journey
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#7A4E2D" }}>
            Eight world-class programs. One extraordinary academy. Choose yours.
          </p>
        </motion.div>

        {/* ── Carousel ── */}
        <div
          className="relative"
          style={{ height: CARD_H + 16 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Centring anchor */}
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0 }}>
            {COURSES.map((course, i) => {
              const off = getOffset(i, active, total);
              if (Math.abs(off) > 2) return null;
              const isAct = off === 0;
              const scale = 1 - Math.abs(off) * 0.175;
              const opacity = 1 - Math.abs(off) * 0.28;
              const x = off * CARD_GAP - CARD_W / 2;
              const filterVal = Math.abs(off) === 0
                ? "none"
                : Math.abs(off) === 1
                  ? "brightness(0.55) blur(1px)"
                  : "brightness(0.3) blur(2.5px)";

              return (
                <motion.div
                  key={course.title}
                  animate={{ x, scale, opacity }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => !isAct && setActive(i)}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: 0,
                    marginTop: -(CARD_H / 2),
                    width: CARD_W,
                    height: CARD_H,
                    zIndex: 10 - Math.abs(off) * 3,
                    cursor: isAct ? "default" : "pointer",
                    filter: filterVal,
                    transition: "filter 0.45s ease",
                  }}
                >
                  <CourseCard course={course} isActive={isAct} />
                </motion.div>
              );
            })}
          </div>

          {/* ── Arrow buttons ── */}
          {[
            { fn: prev, side: "left-4 md:left-8", icon: <ChevronLeft className="w-6 h-6" /> },
            { fn: next, side: "right-4 md:right-8", icon: <ChevronRight className="w-6 h-6" /> },
          ].map(({ fn, side, icon }) => (
            <motion.button key={side} onClick={fn}
              whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.93 }}
              className={`absolute top-1/2 -translate-y-1/2 ${side} z-30 w-12 h-12 rounded-full flex items-center justify-center`}
              style={{
                background: "rgba(193,127,42,0.15)",
                border: "1px solid rgba(193,127,42,0.35)",
                color: "#E8A845",
                backdropFilter: "blur(8px)",
              }}
            >{icon}</motion.button>
          ))}
        </div>

        {/* ── Dots navigation ── */}
        <div className="flex justify-center gap-2.5 mt-10">
          {COURSES.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              animate={{ width: i === active ? 28 : 8, opacity: i === active ? 1 : 0.35 }}
              transition={{ duration: 0.35 }}
              className="rounded-full"
              style={{ height: 8, background: "#E8A845" }}
            />
          ))}
        </div>

        {/* ── Active course label below ── */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mt-5"
          style={{ color: COURSES[active].accent, fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "1.1rem" }}
        >
          {COURSES[active].subtitle}
        </motion.div>
      </div>
    </section>
  );
}
