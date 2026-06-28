import { motion } from "framer-motion";
import { useState } from "react";

const teachers = [
  {
    name: "Priya Sundaram", initials: "PS", instrument: "Piano & Keyboard", years: 12, students: 200,
    quote: "Music is the language of the soul — every student speaks it differently.",
    from: "#4F46E5", to: "#7C3AED", symbol: "🎹",
  },
  {
    name: "Arjun Mehta", initials: "AM", instrument: "Acoustic & Electric Guitar", years: 8, students: 150,
    quote: "Every chord tells a story. I help my students find their story.",
    from: "#059669", to: "#0D9488", symbol: "🎸",
  },
  {
    name: "Divya Krishnan", initials: "DK", instrument: "Music Theory & Ear Training", years: 10, students: 180,
    quote: "Understanding music transforms the way you hear the entire world.",
    from: "#2563EB", to: "#0891B2", symbol: "♬",
  },
  {
    name: "Ravi Kumar", initials: "RK", instrument: "Performance & Vocals", years: 15, students: 120,
    quote: "True confidence on stage comes from knowing your craft to the bone.",
    from: "#C17F2A", to: "#D97706", symbol: "🎤",
  },
  {
    name: "Meera Anand", initials: "MA", instrument: "Children's Music Program", years: 7, students: 160,
    quote: "Every child is a natural musician — my job is to set that music free.",
    from: "#DB2777", to: "#E11D48", symbol: "⭐",
  },
];

function TeacherCard({ teacher, index }: { teacher: typeof teachers[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ rotateY: -6, rotateX: 3, scale: 1.03, transition: { duration: 0.3 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-3xl overflow-hidden cursor-pointer group"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      {/* Top poster area */}
      <div
        className="relative flex flex-col items-center justify-center pt-10 pb-8 overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${teacher.from}, ${teacher.to})`, minHeight: 220 }}
      >
        {/* Background symbol watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{ fontSize: 160, opacity: 0.12, lineHeight: 1 }}>
          {teacher.symbol}
        </div>

        {/* Pulsing ring on hover */}
        {hovered && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0.4 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="absolute w-32 h-32 rounded-full border-2 border-white/40"
          />
        )}

        {/* Initials avatar */}
        <motion.div
          animate={hovered ? { scale: 1.08 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center mb-3 shadow-2xl"
          style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
        >
          <span className="text-white font-black text-3xl">{teacher.initials}</span>
        </motion.div>

        <div className="relative z-10 text-center px-4">
          <div className="text-white/70 text-xs font-semibold tracking-widest uppercase mb-1">{teacher.instrument}</div>
        </div>

        {/* "Now Playing" badge on hover */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
          transition={{ duration: 0.25 }}
          className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1"
        >
          <motion.div
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-white"
          />
          <span className="text-white text-xs font-semibold">Teaching</span>
        </motion.div>
      </div>

      {/* Bottom content area */}
      <div className="p-6" style={{ background: "#1A0E04" }}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-extrabold text-lg leading-tight" style={{ color: "#FDF0D5" }}>{teacher.name}</h3>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-bold rounded-full px-2.5 py-1"
              style={{ background: "rgba(193,127,42,0.2)", color: "#E8A845" }}>
              {teacher.years} yrs exp
            </span>
            <span className="text-xs" style={{ color: "#7A4E2D" }}>{teacher.students}+ students</span>
          </div>
        </div>

        <div className="relative pl-4 border-l-2 mb-4" style={{ borderColor: `${teacher.from}80` }}>
          <p className="text-sm italic leading-relaxed" style={{ color: "#8B6A52" }}>
            "{teacher.quote}"
          </p>
        </div>

        <motion.button
          whileHover={{ x: 4 }}
          className="text-sm font-semibold flex items-center gap-1.5 transition-colors"
          style={{ color: "#E8A845" }}
        >
          View Profile <span>→</span>
        </motion.button>
      </div>
    </motion.div>
  );
}

export function Teachers() {
  return (
    <section id="teachers" className="py-32 relative overflow-hidden" style={{ background: "#FFF8EE" }}>
      {/* Ambient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(193,127,42,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(193,127,42,0.07) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-5"
            style={{ background: "rgba(193,127,42,0.15)", color: "#E8A845", border: "1px solid rgba(193,127,42,0.28)" }}>
            Our Instructors
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-5 leading-tight" style={{ color: "#2C1A0E" }}>
            Meet the{" "}
            <span style={{
              background: "linear-gradient(135deg,#C17F2A,#E8A845,#D4AF37)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
            }}>
              Maestros
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#7A4E2D" }}>
            Passionate instructors who don't just teach music — they ignite a lifelong love for it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {teachers.map((t, i) => (
            <TeacherCard key={t.name} teacher={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
