import { motion } from "framer-motion";
import { Music, Guitar, BookOpen, Ear, Eye, Mic, Baby, User, Zap, FileText, Piano, Keyboard } from "lucide-react";

const WATERMARK: Record<string, string> = {
  "Piano": "🎹", "Keyboard": "🎵", "Acoustic Guitar": "🎸",
  "Electric Guitar": "⚡", "Music Theory": "♬", "Ear Training": "♫",
  "Sight Reading": "🎼", "Performance Training": "🎤",
  "Children's Program": "⭐", "Adult Beginners": "♪",
  "Advanced Coaching": "🏆", "Exam Preparation": "📜",
};

const courses = [
  { icon: Piano,    title: "Piano",               desc: "Classical to contemporary — strong foundations from day one.", featured: true,  gradient: "linear-gradient(135deg,#C17F2A,#E8A845,#D4AF37)", sym: "🎹" },
  { icon: Keyboard, title: "Keyboard",             desc: "Modern keyboard techniques for beginners and intermediates.", featured: false, gradient: "linear-gradient(135deg,#7C3AED,#A855F7)" },
  { icon: Guitar,   title: "Acoustic Guitar",      desc: "Fingerpicking, strumming, and classical guitar styles.",     featured: false, gradient: "linear-gradient(135deg,#059669,#10B981)" },
  { icon: Zap,      title: "Electric Guitar",      desc: "Rock, blues, jazz — express yourself through the electric.", featured: false, gradient: "linear-gradient(135deg,#E11D48,#F43F5E)" },
  { icon: BookOpen, title: "Music Theory",         desc: "Scales, harmony, composition — the language of music.",     featured: false, gradient: "linear-gradient(135deg,#2563EB,#6366F1)" },
  { icon: Ear,      title: "Ear Training",         desc: "Identify intervals, chords, and melodies by sound.",        featured: false, gradient: "linear-gradient(135deg,#0891B2,#06B6D4)" },
  { icon: Eye,      title: "Sight Reading",        desc: "Read and perform music fluently from sheet notation.",      featured: false, gradient: "linear-gradient(135deg,#0D9488,#14B8A6)" },
  { icon: Mic,      title: "Performance Training", desc: "Stage presence, confidence, and the art of live performance.", featured: true, gradient: "linear-gradient(135deg,#8B5E3C,#C17F2A,#E8A845)", sym: "🎤" },
  { icon: Baby,     title: "Children's Program",   desc: "Playful, age-appropriate music for young learners (4-10 yrs).", featured: false, gradient: "linear-gradient(135deg,#DB2777,#EC4899)" },
  { icon: User,     title: "Adult Beginners",      desc: "It's never too late — structured beginner courses for adults.", featured: false, gradient: "linear-gradient(135deg,#D97706,#F59E0B)" },
  { icon: Zap,      title: "Advanced Coaching",    desc: "Intensive coaching for musicians seeking mastery.",         featured: false, gradient: "linear-gradient(135deg,#4F46E5,#7C3AED)" },
  { icon: FileText, title: "Exam Preparation",     desc: "Trinity College London & ABRSM grade exam preparation.",   featured: false, gradient: "linear-gradient(135deg,#B45309,#D97706)" },
];

function FeaturedCard({ course, flip }: { course: typeof courses[0]; flip: boolean }) {
  const Icon = course.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.85, ease: "easeOut" }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className="col-span-1 md:col-span-2 lg:col-span-3 relative rounded-3xl overflow-hidden cursor-pointer group"
      style={{ minHeight: 240 }}
    >
      <div className="absolute inset-0" style={{ background: course.gradient }} />
      <div
        className={`absolute ${flip ? "left-6" : "right-6"} top-1/2 -translate-y-1/2 pointer-events-none select-none`}
        style={{ fontSize: 180, lineHeight: 1, opacity: 0.15 }}
      >
        {course.sym}
      </div>
      <div className={`relative z-10 p-10 flex flex-col justify-center h-full ${flip ? "items-end text-right" : "items-start"}`} style={{ minHeight: 240 }}>
        <div className="inline-flex items-center gap-2 bg-white/20 text-white rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
          <Icon className="w-4 h-4" />
          Featured Program
        </div>
        <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-3 leading-tight">{course.title}</h3>
        <p className="text-white/80 text-lg max-w-md leading-relaxed mb-7">{course.desc}</p>
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 bg-white font-bold px-7 py-3.5 rounded-full shadow-xl text-base"
          style={{ color: "#2C1A0E" }}
        >
          Enroll Now <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
        </motion.button>
      </div>
    </motion.div>
  );
}

function CourseCard({ course, i }: { course: typeof courses[0]; i: number }) {
  const Icon = course.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.06, ease: "easeOut" }}
      whileHover={{ y: -10, scale: 1.03, transition: { duration: 0.22 } }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{ background: "rgba(255,248,238,0.04)", border: "1px solid rgba(193,127,42,0.16)" }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(193,127,42,0.14), transparent 70%)" }} />
      <div className="h-1.5 w-full" style={{ background: course.gradient }} />
      <div className="p-6 relative z-10">
        <div className="absolute right-4 top-4 pointer-events-none select-none font-black"
          style={{ fontSize: 56, lineHeight: 1, opacity: 0.06, color: "#FDF0D5" }}>
          {WATERMARK[course.title]}
        </div>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300"
          style={{ background: course.gradient }}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="font-bold text-lg mb-2 leading-tight" style={{ color: "#FDF0D5" }}>{course.title}</h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#8B6A52" }}>{course.desc}</p>
        <button className="text-sm font-semibold flex items-center gap-1 transition-all group-hover:gap-2"
          style={{ color: "#E8A845" }}>
          Enroll Now <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </motion.div>
  );
}

export function Courses() {
  const featured = courses.filter((c) => c.featured);
  const regular = courses.filter((c) => !c.featured);

  return (
    <section id="courses" className="py-32 relative overflow-hidden" style={{ background: "#140A01" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 90% 50% at 50% 20%, rgba(193,127,42,0.13) 0%, transparent 70%)" }} />
      {[18, 30, 42, 56, 70].map((pct, i) => (
        <div key={i} className="absolute left-0 right-0 pointer-events-none"
          style={{ top: `${pct}%`, height: 1, background: "rgba(193,127,42,0.05)" }} />
      ))}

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
            <Music className="w-4 h-4" />
            Our Programs
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-5 leading-tight" style={{ color: "#FDF0D5" }}>
            Find Your{" "}
            <span style={{
              background: "linear-gradient(135deg,#C17F2A,#E8A845,#D4AF37)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
            }}>
              Perfect Course
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#8B6A52" }}>
            From complete beginners to advanced performers — we have a program crafted just for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {featured.map((c, i) => <FeaturedCard key={c.title} course={c} flip={i % 2 === 1} />)}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {regular.map((c, i) => <CourseCard key={c.title} course={c} i={i} />)}
        </div>
      </div>
    </section>
  );
}
