import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ChevronDown, Star, Users } from "lucide-react";
import { useRef } from "react";

function WarmNotes() {
  const notes = ["♩", "♪", "♫", "♬", "♭", "♮", "♯"];
  const items = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    note: notes[i % notes.length],
    left: `${8 + (i / 14) * 84}%`,
    delay: i * 0.7,
    duration: 14 + (i % 5) * 3,
    size: 18 + (i % 4) * 10,
    opacity: 0.12 + (i % 3) * 0.06,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute select-none"
          style={{ left: item.left, fontSize: item.size, color: `rgba(193,127,42,${item.opacity})` }}
          initial={{ y: "110vh", rotate: -15, opacity: 0 }}
          animate={{ y: "-15vh", rotate: 15, opacity: [0, item.opacity, item.opacity, 0] }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {item.note}
        </motion.div>
      ))}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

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
          animate={{ scale: [1, 1.18, 1], opacity: [1, 1, 1] }}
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

      {/* Floating music notes */}
      <WarmNotes />

      {/* Decorative staff lines */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-center gap-3 opacity-[0.045] px-12 overflow-hidden">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="w-full h-px" style={{ background: "#C17F2A" }} />
        ))}
      </div>

      {/* Main content */}
      <motion.div style={{ y: yContent, opacity: opacityContent }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* ─── Left: Text ─── */}
            <div>
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-7"
                style={{
                  background: "rgba(193,127,42,0.1)",
                  border: "1px solid rgba(193,127,42,0.22)",
                }}
              >
                <Star className="w-3.5 h-3.5 fill-[#C17F2A] text-[#C17F2A]" />
                <span className="text-sm font-semibold tracking-wide" style={{ color: "#C17F2A" }}>
                  Chennai's #1 Music Academy
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C17F2A] animate-pulse" />
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-black leading-[1.02] mb-5"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5.2rem)", color: "#2C1A0E" }}
              >
                Where{" "}
                <span className="relative inline-block">
                  <span
                    className="relative z-10"
                    style={{
                      background: "linear-gradient(135deg, #C17F2A 0%, #E8A845 55%, #C17F2A 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Music
                  </span>
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-1 rounded-full"
                    style={{ background: "linear-gradient(90deg, #C17F2A, #E8A845)" }}
                    initial={{ scaleX: 0, transformOrigin: "left" }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </span>
                <br />
                Finds Its{" "}
                <em
                  className="not-italic"
                  style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#8B5E3C" }}
                >
                  Voice.
                </em>
              </motion.h1>

              {/* Sub */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-lg leading-relaxed mb-9 max-w-lg"
                style={{ color: "#7A4E2D", fontWeight: 400 }}
              >
                Learn piano, guitar, keyboard & music theory from passionate masters in a warm, 
                nurturing space — crafted for every age and every dream.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.54 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, #C17F2A 0%, #E8A845 100%)",
                    boxShadow: "0 8px 32px rgba(193,127,42,0.38), 0 2px 8px rgba(0,0,0,0.08)",
                  }}
                >
                  Book Free Trial Class
                </a>
                <a
                  href="#courses"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                  style={{
                    background: "rgba(193,127,42,0.08)",
                    border: "1.5px solid rgba(193,127,42,0.3)",
                    color: "#7A4E2D",
                  }}
                >
                  Explore Courses
                </a>
              </motion.div>

              {/* Social proof */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex items-center gap-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {["#E8A845","#C17F2A","#D4724A","#9B7FBD"].map((c, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-[#FFF8EE] flex items-center justify-center text-[10px] font-bold text-white"
                        style={{ background: c }}
                      >
                        {["PS","AR","DK","MV"][i]}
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

            {/* ─── Right: Visual card ─── */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block relative"
            >
              {/* Main visual card */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, rgba(255,252,247,0.9) 0%, rgba(255,245,220,0.85) 100%)",
                  border: "1px solid rgba(193,127,42,0.18)",
                  boxShadow: "0 32px 80px rgba(193,127,42,0.18), 0 8px 24px rgba(0,0,0,0.06)",
                  padding: "2.5rem",
                  backdropFilter: "blur(12px)",
                }}
              >
                {/* Sheet music visual */}
                <div className="mb-6">
                  <div className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#C17F2A" }}>
                    ♩ Today's Lesson
                  </div>
                  <div className="relative h-24 mb-2 overflow-hidden rounded-xl" style={{ background: "rgba(193,127,42,0.05)", border: "1px solid rgba(193,127,42,0.1)" }}>
                    <div className="absolute inset-0 flex flex-col justify-center gap-3 px-4">
                      {[0,1,2,3,4].map(i => (
                        <div key={i} className="w-full h-px" style={{ background: "rgba(193,127,42,0.2)" }} />
                      ))}
                    </div>
                    {/* Animated notes on staff */}
                    {[
                      { left: "15%", bottom: "38%", delay: 0 },
                      { left: "28%", bottom: "52%", delay: 0.15 },
                      { left: "41%", bottom: "44%", delay: 0.3 },
                      { left: "55%", bottom: "58%", delay: 0.45 },
                      { left: "68%", bottom: "34%", delay: 0.6 },
                      { left: "81%", bottom: "48%", delay: 0.75 },
                    ].map((note, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-lg font-bold"
                        style={{ left: note.left, bottom: note.bottom, color: "#C17F2A" }}
                        initial={{ opacity: 0, scale: 0.3 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.2 + note.delay, duration: 0.4, type: "spring" }}
                      >
                        ♩
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Mini piano */}
                <div className="mb-6">
                  <div className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#C17F2A" }}>♪ Practice Piano</div>
                  <div className="relative flex gap-[2px]" style={{ height: 56 }}>
                    {[0,1,2,3,4,5,6,7].map(i => (
                      <motion.div
                        key={i}
                        whileHover={{ background: "linear-gradient(180deg, #FFF8EE, #FFE49A)" }}
                        className="flex-1 rounded-b-md cursor-pointer transition-colors"
                        style={{
                          background: "linear-gradient(180deg, #FFFDF8 0%, #FFF0D0 100%)",
                          border: "1px solid rgba(193,127,42,0.15)",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                        }}
                      />
                    ))}
                    {[0.6,1.6,3.6,4.6,5.6].map((pos, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ background: "linear-gradient(180deg, #5C3A1E, #8B5E3C)" }}
                        className="absolute top-0 cursor-pointer rounded-b-sm transition-colors z-10"
                        style={{
                          left: `calc(${pos / 8 * 100}% + ${pos * 0.5}px)`,
                          width: "10%",
                          height: "65%",
                          background: "linear-gradient(180deg, #3D2B0E, #6B4A1E)",
                          boxShadow: "inset 0 -2px 4px rgba(255,200,100,0.1), 2px 2px 6px rgba(0,0,0,0.25)",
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

              {/* Floating badge: Watch tour */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-6 -left-8 flex items-center gap-3 rounded-2xl px-5 py-3.5 cursor-pointer"
                style={{
                  background: "rgba(255,252,247,0.95)",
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

              {/* Floating badge: Next batch */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 }}
                animate-second={{ y: [0, -8, 0] }}
                className="absolute -top-6 -right-4 rounded-2xl px-4 py-3"
                style={{
                  background: "rgba(255,252,247,0.95)",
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
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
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
