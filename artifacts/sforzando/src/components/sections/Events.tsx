import { motion } from "framer-motion";
import { Calendar, Music, GraduationCap, Sun } from "lucide-react";

const events = [
  {
    icon: Sun,
    title: "Summer Workshop",
    month: "JUN",
    year: "2025",
    tag: "Workshop",
    desc: "Intensive 2-week music camp for children — instruments, theory, performance, and fun.",
    from: "#D97706", to: "#F59E0B",
    textTag: "bg-white/20 text-white",
    rotate: -2,
  },
  {
    icon: Music,
    title: "Piano Masterclass",
    month: "AUG",
    year: "2025",
    tag: "Masterclass",
    desc: "A special workshop with a guest instructor from Berklee Online — open to all levels.",
    from: "#4F46E5", to: "#7C3AED",
    textTag: "bg-white/20 text-white",
    rotate: 1.5,
  },
  {
    icon: GraduationCap,
    title: "Grade Examinations",
    month: "SEP",
    year: "2025",
    tag: "Exams",
    desc: "Trinity College London & ABRSM grade examinations — our students are prepared and confident.",
    from: "#0891B2", to: "#2563EB",
    textTag: "bg-white/20 text-white",
    rotate: -1,
  },
  {
    icon: Calendar,
    title: "Annual Day Concert",
    month: "DEC",
    year: "2025",
    tag: "Concert",
    desc: "A grand evening celebrating our students' musical journeys — family, friends, and live performances.",
    from: "#BE185D", to: "#E11D48",
    textTag: "bg-white/20 text-white",
    rotate: 2,
  },
];

function EventPoster({ ev, index }: { ev: typeof events[0]; index: number }) {
  const Icon = ev.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: ev.rotate }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: "easeOut" }}
      whileHover={{ rotate: 0, y: -12, scale: 1.04, transition: { duration: 0.3 } }}
      className="relative rounded-3xl overflow-hidden cursor-pointer group shadow-2xl"
      style={{ minHeight: 420 }}
    >
      {/* Full gradient background */}
      <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${ev.from}, ${ev.to})` }} />

      {/* Large decorative month */}
      <div className="absolute top-6 right-6 font-black text-white/10 leading-none pointer-events-none select-none"
        style={{ fontSize: 96, lineHeight: 1 }}>
        {ev.month}
      </div>

      {/* Large icon center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] text-white/15 pointer-events-none">
        <Icon style={{ width: 120, height: 120 }} />
      </div>

      {/* Spotlight effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.12), transparent 60%)" }} />

      {/* Content overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 p-7"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)" }}>
        <div className="flex items-center gap-3 mb-3">
          <span className={`text-xs font-bold rounded-full px-3 py-1 backdrop-blur-sm ${ev.textTag}`}
            style={{ background: "rgba(255,255,255,0.2)" }}>
            {ev.tag}
          </span>
          <span className="text-white/70 text-xs font-semibold flex items-center gap-1.5">
            <Calendar className="w-3 h-3" />
            {ev.month} {ev.year}
          </span>
        </div>
        <h3 className="text-2xl font-extrabold text-white mb-2 leading-tight">{ev.title}</h3>
        <p className="text-white/75 text-sm leading-relaxed mb-5">{ev.desc}</p>
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-semibold text-sm px-5 py-2.5 rounded-full border border-white/30 hover:bg-white/30 transition-colors"
        >
          Register Interest →
        </motion.button>
      </div>
    </motion.div>
  );
}

export function Events() {
  return (
    <section id="events" className="py-32 relative overflow-hidden" style={{ background: "#FFF8EE" }}>
      {/* Ambient glow blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(193,127,42,0.1) 0%, transparent 70%)" }} />
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(193,127,42,0.07) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-5"
            style={{ background: "rgba(193,127,42,0.15)", color: "#E8A845", border: "1px solid rgba(193,127,42,0.28)" }}>
            <Calendar className="w-4 h-4" />
            Upcoming Events
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-5 leading-tight" style={{ color: "#2C1A0E" }}>
            Mark Your{" "}
            <span style={{
              background: "linear-gradient(135deg,#C17F2A,#E8A845,#D4AF37)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
            }}>
              Calendar
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#7A4E2D" }}>
            From intimate workshops to grand concerts — music is always in the air at Sforzando.
          </p>
        </motion.div>

        {/* Concert poster grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {events.map((ev, i) => (
            <EventPoster key={ev.title} ev={ev} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
