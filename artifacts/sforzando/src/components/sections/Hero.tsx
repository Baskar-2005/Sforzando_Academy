import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ChevronDown, Star, Users } from "lucide-react";
import { useRef } from "react";
import { useAppReady } from "@/contexts/AppReadyContext";

function WarmNotes() {
  const notes = ["♩", "♪", "♫", "♬", "♭"];
  // Fewer notes, no rotation, simpler opacity — far less GPU cost
  const items = Array.from({ length: 7 }, (_, i) => ({
    id: i,
    note: notes[i % notes.length],
    left: `${10 + i * 13}%`,
    delay: i * 1.4,
    duration: 18 + i * 2,
    size: 20 + (i % 3) * 8,
    opacity: 0.1 + (i % 2) * 0.05,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ willChange: "auto" }}>
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute select-none"
          style={{
            left: item.left,
            fontSize: item.size,
            color: `rgba(193,127,42,${item.opacity})`,
            willChange: "transform, opacity",
          }}
          initial={{ y: "105vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, item.opacity, item.opacity, 0] }}
          transition={{ duration: item.duration, delay: item.delay, repeat: Infinity, ease: "linear" }}
        >
          {item.note}
        </motion.div>
      ))}
    </div>
  );
}

/* Staggered word-by-word headline reveal */
function AnimatedHeadline({ ready }: { ready: boolean }) {
  const lines = [
    { words: ["Where", " "], highlight: false },
  ];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0 } },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 32 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" as const },
    },
  };

  const words = [
    { text: "Where", gold: false },
    { text: "Music", gold: true },
    { text: "Finds", gold: false },
    { text: "Its", gold: false },
    { text: "Voice.", gold: false, serif: true },
  ];

  return (
    <motion.h1
      variants={containerVariants}
      initial="hidden"
      animate={ready ? "show" : "hidden"}
      className="font-black leading-[1.05] mb-5 flex flex-wrap gap-x-4 gap-y-1"
      style={{ fontSize: "clamp(2.6rem, 5.5vw, 5rem)", color: "#2C1A0E" }}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          className="inline-block"
          style={
            w.gold
              ? {
                  background: "linear-gradient(135deg, #C17F2A 0%, #E8A845 55%, #C17F2A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }
              : w.serif
              ? {
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: "italic",
                  color: "#8B5E3C",
                  fontWeight: 700,
                }
              : {}
          }
        >
          {w.text}
          {w.gold && (
            <motion.span
              className="block h-1 rounded-full mt-0.5"
              style={{ background: "linear-gradient(90deg, #C17F2A, #E8A845)" }}
              initial={{ scaleX: 0, transformOrigin: "left" }}
              animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease: "easeOut" as const }}
            />
          )}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export function Hero() {
  const { ready } = useAppReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // No y-parallax on content — only opacity fade to prevent layout thrashing on scroll
  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  /* Reusable fade-up variant — no blur filter (GPU-expensive on scroll) */
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #FFF8EE 0%, #FDF0D5 45%, #FCEBD0 70%, #FFF4E0 100%)" }}
    >
      {/* Background warm glow orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-25%] right-[-10%] w-[65vw] h-[65vw] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,200,80,0.22) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] left-[-15%] w-[60vw] h-[60vw] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(220,140,60,0.18) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[40%] left-[35%] w-[30vw] h-[30vw] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,220,120,0.14) 0%, transparent 70%)" }}
        />
      </div>

      {/* Warm dot texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(193,127,42,0.12) 1.2px, transparent 1.2px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Staff lines */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-center gap-3 opacity-[0.045] px-12 overflow-hidden">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="w-full h-px" style={{ background: "#C17F2A" }} />
        ))}
      </div>

      <WarmNotes />

      {/* Main content — opacity fade on scroll only (no y-parallax to prevent jank) */}
      <motion.div style={{ opacity: opacityContent }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* ── Left: Text ── */}
            <div>
              {/* Eyebrow badge */}
              <motion.div
                {...fadeUp(0.05)}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-7"
                style={{ background: "rgba(193,127,42,0.1)", border: "1px solid rgba(193,127,42,0.22)" }}
              >
                <Star className="w-3.5 h-3.5 fill-[#C17F2A] text-[#C17F2A]" />
                <span className="text-sm font-semibold tracking-wide" style={{ color: "#C17F2A" }}>
                  Chennai's #1 Music Academy
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C17F2A] animate-pulse" />
              </motion.div>

              {/* Word-by-word animated headline */}
              <AnimatedHeadline ready={ready} />

              {/* Sub-copy */}
              <motion.p
                {...fadeUp(0.38)}
                className="text-lg leading-relaxed mb-9 max-w-lg"
                style={{ color: "#7A4E2D", fontWeight: 400 }}
              >
                Learn piano, guitar, keyboard & music theory from passionate masters in a warm,
                nurturing space — crafted for every age and every dream.
              </motion.p>

              {/* CTAs */}
              <motion.div {...fadeUp(0.52)} className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, #C17F2A 0%, #E8A845 100%)",
                    boxShadow: "0 8px 32px rgba(193,127,42,0.38), 0 2px 8px rgba(0,0,0,0.08)",
                  }}
                >
                  Book Free Trial Class
                </a>
                <a
                  href="#courses"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                  style={{
                    background: "rgba(193,127,42,0.08)",
                    border: "1.5px solid rgba(193,127,42,0.3)",
                    color: "#7A4E2D",
                  }}
                >
                  Explore Courses
                </a>
              </motion.div>

              {/* Social proof row */}
              <motion.div {...fadeUp(0.66)} className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {(["#E8A845", "#C17F2A", "#D4724A", "#9B7FBD"] as string[]).map((c, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-[#FFF8EE] flex items-center justify-center text-[10px] font-bold text-white"
                        style={{ background: c }}
                      >
                        {(["PS", "AR", "DK", "MV"] as string[])[i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-xs font-semibold" style={{ color: "#2C1A0E" }}>1,000+ students</div>
                    <div className="flex gap-0.5 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#E8A845] text-[#E8A845]" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="w-px h-10 bg-amber-200" />
                <div>
                  <div className="text-xs font-semibold" style={{ color: "#2C1A0E" }}>15+ Years</div>
                  <div className="text-xs" style={{ color: "#9B7055" }}>of excellence</div>
                </div>
              </motion.div>
            </div>

            {/* ── Right: Visual card ── */}
            <motion.div
              initial={{ opacity: 0, x: 48, scale: 0.95 }}
              animate={ready ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 48, scale: 0.95 }}
              transition={{ duration: 1, delay: 0.25, ease: "easeOut" as const }}
              className="hidden lg:block relative"
            >
              {/* Main card */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, rgba(255,252,247,0.95) 0%, rgba(255,245,220,0.9) 100%)",
                  border: "1px solid rgba(193,127,42,0.18)",
                  boxShadow: "0 32px 80px rgba(193,127,42,0.18), 0 8px 24px rgba(0,0,0,0.06)",
                  padding: "2.5rem",
                  backdropFilter: "blur(12px)",
                }}
              >
                {/* Sheet music */}
                <div className="mb-6">
                  <div className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#C17F2A" }}>
                    ♩ Today's Lesson
                  </div>
                  <div
                    className="relative h-24 mb-2 overflow-hidden rounded-xl"
                    style={{ background: "rgba(193,127,42,0.05)", border: "1px solid rgba(193,127,42,0.1)" }}
                  >
                    <div className="absolute inset-0 flex flex-col justify-center gap-3 px-4">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-full h-px" style={{ background: "rgba(193,127,42,0.2)" }} />
                      ))}
                    </div>
                    {[
                      { left: "15%", bottom: "38%", delay: 0 },
                      { left: "28%", bottom: "52%", delay: 0.12 },
                      { left: "41%", bottom: "44%", delay: 0.24 },
                      { left: "55%", bottom: "58%", delay: 0.36 },
                      { left: "68%", bottom: "34%", delay: 0.48 },
                      { left: "81%", bottom: "48%", delay: 0.6 },
                    ].map((note, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-lg font-bold"
                        style={{ left: note.left, bottom: note.bottom, color: "#C17F2A" }}
                        initial={{ opacity: 0, scale: 0.2, y: 12 }}
                        animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.2, y: 12 }}
                        transition={{ delay: 0.55 + note.delay, duration: 0.45, type: "spring", bounce: 0.4 }}
                      >
                        ♩
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Mini piano */}
                <div className="mb-6">
                  <div className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C17F2A" }}>
                    ♪ Practice Piano
                  </div>
                  <div className="relative flex gap-[2px]" style={{ height: 56 }}>
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                      <motion.div
                        key={i}
                        whileHover={{ background: "linear-gradient(180deg, #FFF8EE, #FFE49A)" }}
                        className="flex-1 rounded-b-md cursor-pointer"
                        style={{
                          background: "linear-gradient(180deg, #FFFDF8 0%, #FFF0D0 100%)",
                          border: "1px solid rgba(193,127,42,0.15)",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                          transition: "background 0.2s",
                        }}
                      />
                    ))}
                    {[0.6, 1.6, 3.6, 4.6, 5.6].map((pos, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ background: "linear-gradient(180deg, #5C3A1E, #8B5E3C)" }}
                        className="absolute top-0 cursor-pointer rounded-b-sm z-10"
                        style={{
                          left: `calc(${(pos / 8) * 100}% + ${pos * 0.5}px)`,
                          width: "10%",
                          height: "65%",
                          background: "linear-gradient(180deg, #3D2B0E, #6B4A1E)",
                          boxShadow: "inset 0 -2px 4px rgba(255,200,100,0.1), 2px 2px 6px rgba(0,0,0,0.25)",
                          transition: "background 0.2s",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { val: "1K+", label: "Students" },
                    { val: "5.0★", label: "Rating" },
                    { val: "15+", label: "Years" },
                  ].map((s) => (
                    <div
                      key={s.val}
                      className="text-center py-3 rounded-xl"
                      style={{ background: "rgba(193,127,42,0.07)", border: "1px solid rgba(193,127,42,0.12)" }}
                    >
                      <div className="text-lg font-black" style={{ color: "#C17F2A" }}>{s.val}</div>
                      <div className="text-[10px] font-medium mt-0.5" style={{ color: "#9B7055" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badge: Watch tour */}
              <motion.button
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="absolute -bottom-6 -left-8 flex items-center gap-3 rounded-2xl px-5 py-3.5 cursor-pointer"
                style={{
                  background: "rgba(255,252,247,0.97)",
                  border: "1px solid rgba(193,127,42,0.2)",
                  boxShadow: "0 12px 36px rgba(193,127,42,0.18)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #C17F2A, #E8A845)" }}
                >
                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                </div>
                <div>
                  <div className="text-xs font-bold" style={{ color: "#2C1A0E" }}>Watch Academy Tour</div>
                  <div className="text-[10px]" style={{ color: "#9B7055" }}>2 min · Inspiring</div>
                </div>
              </motion.button>

              {/* Badge: Enrolling */}
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
                transition={{ delay: 0.85, duration: 0.6 }}
                className="absolute -top-6 -right-4 rounded-2xl px-4 py-3"
                style={{
                  background: "rgba(255,252,247,0.97)",
                  border: "1px solid rgba(193,127,42,0.2)",
                  boxShadow: "0 8px 24px rgba(193,127,42,0.15)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" style={{ color: "#C17F2A" }} />
                  <div>
                    <div className="text-xs font-bold" style={{ color: "#2C1A0E" }}>Now Enrolling</div>
                    <div className="text-[10px]" style={{ color: "#9B7055" }}>Piano · Guitar · Vocals</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        style={{ color: "rgba(193,127,42,0.45)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.22em] font-semibold">Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
