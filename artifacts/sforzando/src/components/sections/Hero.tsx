import { FloatingNotes } from "../ui/FloatingNotes";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ChevronDown, Sparkles } from "lucide-react";
import { useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" as const } },
  };

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050310]"
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-10%] right-[-15%] w-[60vw] h-[60vw] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(79,70,229,0.4) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-[30%] left-[40%] w-[40vw] h-[40vw] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Diagonal lines accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, rgba(212,175,55,0.8) 0px, rgba(212,175,55,0.8) 1px, transparent 1px, transparent 60px)",
        }}
      />

      {/* Floating music notes */}
      <FloatingNotes />

      {/* Parallax content */}
      <motion.div style={{ y, opacity }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-24">

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/15 backdrop-blur-sm rounded-full px-5 py-2 mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm text-white/80 font-medium tracking-wide">Chennai's Premier Music Academy</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate="show">
            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl lg:text-[6.5rem] font-black text-white leading-[0.95] tracking-tight mb-8"
            >
              <span className="block">Every Great</span>
              <span className="block relative">
                <span
                  className="relative inline-block bg-gradient-to-r from-[#D4AF37] via-[#f0d070] to-[#D4AF37] bg-clip-text text-transparent"
                  style={{ WebkitBackgroundClip: "text" }}
                >
                  Musician
                </span>
              </span>
              <span className="block text-white/90">Starts With</span>
              <span className="block">
                <span className="italic font-light text-white/60">One</span>{" "}
                <span className="relative">
                  Note.
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#7C3AED] to-[#D4AF37] rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left" }}
                  />
                </span>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-white/50 mb-12 max-w-xl mx-auto leading-relaxed font-light"
            >
              Learn piano, guitar, keyboard & music theory from passionate masters — for every age, every dream.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-[#0a0820] overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-2xl shadow-[#D4AF37]/30"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-[#f0d070] to-[#D4AF37] bg-[length:200%] animate-[shimmer_3s_ease-in-out_infinite]" />
                <span className="relative font-extrabold tracking-wide">Book Free Trial Class</span>
              </a>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105"
              >
                Explore Courses
              </a>

              <button className="flex items-center gap-3 text-white/70 hover:text-white font-medium transition-colors group mt-2 sm:mt-0">
                <span className="relative w-12 h-12 rounded-full flex items-center justify-center border border-white/20 bg-white/5 backdrop-blur-sm group-hover:bg-white/10 transition-colors overflow-hidden">
                  <motion.span
                    className="absolute inset-0 rounded-full bg-white/10"
                    animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  />
                  <Play className="w-5 h-5 fill-current ml-0.5 relative z-10" />
                </span>
                <span>Watch Academy Tour</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-20 flex flex-wrap items-center justify-center gap-8"
          >
            {[
              { value: "1000+", label: "Students" },
              { value: "5.0 ★", label: "Google Rating" },
              { value: "15+", label: "Years" },
              { value: "12", label: "Courses" },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-black text-white">{s.value}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">{s.label}</div>
                </div>
                {i < 3 && <div className="w-px h-10 bg-white/10" />}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Floating accent badges */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-6 hidden xl:flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3 text-white"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#f0d070] flex items-center justify-center text-xs font-black text-[#0a0820]">5.0</div>
        <div>
          <div className="text-xs text-white/50 leading-none mb-1">Google Rating</div>
          <div className="text-yellow-400 text-sm">★★★★★</div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 right-6 hidden xl:block bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3"
      >
        <div className="text-xs text-white/50 mb-1">Now enrolling</div>
        <div className="text-white font-bold">Piano Masterclasses</div>
        <div className="flex items-center gap-1 mt-2">
          {[1,2,3,4].map(n => (
            <div key={n} className="w-5 h-5 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] border-2 border-[#050310] -ml-1 first:ml-0" />
          ))}
          <span className="text-white/50 text-xs ml-2">+18 enrolled</span>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
