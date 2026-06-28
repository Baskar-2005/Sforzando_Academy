import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play, Target, BookOpen, TrendingUp, Award, Mic, Star } from "lucide-react";

const steps = [
  { icon: Play,        num: "01", title: "Free Trial",         desc: "Experience our teaching style with a complimentary class — no commitment needed.", from: "#C17F2A", to: "#E8A845", note: "♪" },
  { icon: Target,      num: "02", title: "Assessment",         desc: "A gentle evaluation to understand your current level and musical goals.",          from: "#7C3AED", to: "#A855F7", note: "♫" },
  { icon: BookOpen,    num: "03", title: "Beginner",           desc: "Build your foundation — notes, rhythm, posture, and the joy of your first song.",   from: "#2563EB", to: "#6366F1", note: "♩" },
  { icon: TrendingUp,  num: "04", title: "Intermediate",       desc: "Deepen your technique, expand your repertoire, and explore music theory.",          from: "#059669", to: "#10B981", note: "♬" },
  { icon: Star,        num: "05", title: "Advanced",           desc: "Master complex pieces, composition, and develop your personal musical voice.",       from: "#0891B2", to: "#06B6D4", note: "♭" },
  { icon: Mic,         num: "06", title: "Live Performances",  desc: "Take the stage — concerts, recitals, and community events build real confidence.",   from: "#DB2777", to: "#F43F5E", note: "♮" },
  { icon: Award,       num: "07", title: "Certification",      desc: "Earn recognized certifications (Trinity/ABRSM) that validate your musical journey.",  from: "#D4AF37", to: "#F59E0B", note: "★" },
];

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = step.icon;
  const isRight = index % 2 === 1;

  return (
    <div ref={ref} className={`flex items-center gap-6 lg:gap-12 ${isRight ? "flex-row-reverse" : "flex-row"}`}>
      {/* Step content card */}
      <motion.div
        initial={{ opacity: 0, x: isRight ? 50 : -50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex-1 group relative rounded-2xl p-6 lg:p-8 overflow-hidden cursor-default"
        style={{ background: "rgba(255,248,238,0.06)", border: "1px solid rgba(193,127,42,0.14)" }}
      >
        {/* Hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `radial-gradient(ellipse at ${isRight ? "80%" : "20%"} 50%, rgba(193,127,42,0.1), transparent 70%)` }} />

        {/* Large step number watermark */}
        <div className="absolute right-4 top-2 font-black pointer-events-none select-none leading-none"
          style={{ fontSize: 80, color: "rgba(193,127,42,0.06)" }}>
          {step.num}
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
              style={{ background: `linear-gradient(135deg, ${step.from}, ${step.to})` }}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-black tracking-widest uppercase" style={{ color: step.from }}>
              Step {step.num}
            </span>
          </div>
          <h3 className="text-xl font-extrabold mb-2" style={{ color: "#2C1A0E" }}>{step.title}</h3>
          <p className="text-sm leading-relaxed" style={{ color: "#7A4E2D" }}>{step.desc}</p>
        </div>
      </motion.div>

      {/* Center node */}
      <div className="relative flex-shrink-0 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
          className="relative z-10 w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center shadow-2xl"
          style={{ background: `linear-gradient(135deg, ${step.from}, ${step.to})` }}
        >
          {/* Pulse ring */}
          {inView && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: `2px solid ${step.from}` }}
              animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
            />
          )}
          <span className="text-white font-black text-xl lg:text-2xl">{step.num}</span>
        </motion.div>
      </div>

      {/* Spacer for opposite side on mobile */}
      <div className="hidden lg:block flex-1" />
    </div>
  );
}

export function LearningPath() {
  return (
    <section id="journey" className="py-32 relative overflow-hidden" style={{ background: "#FFF8EE" }}>
      {/* Decorative staff lines */}
      {[15, 28, 42, 56, 70, 84].map((pct, i) => (
        <div key={i} className="absolute left-0 right-0 pointer-events-none"
          style={{ top: `${pct}%`, height: 1, background: "rgba(193,127,42,0.07)" }} />
      ))}

      {/* Huge watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-black" style={{ fontSize: "clamp(100px,25vw,220px)", color: "rgba(193,127,42,0.04)", lineHeight: 1 }}>
          JOURNEY
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-5"
            style={{ background: "rgba(193,127,42,0.1)", color: "#C17F2A", border: "1px solid rgba(193,127,42,0.2)" }}>
            Your Journey
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-5 leading-tight" style={{ color: "#2C1A0E" }}>
            The Path to{" "}
            <span style={{
              background: "linear-gradient(135deg,#C17F2A,#E8A845)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
            }}>
              Mastery
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#7A4E2D" }}>
            Every great musician follows a journey. Here's yours, step by step.
          </p>
        </motion.div>

        {/* Zigzag timeline */}
        <div className="relative">
          {/* Vertical center line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: "linear-gradient(to bottom, rgba(193,127,42,0.08), rgba(193,127,42,0.25) 20%, rgba(193,127,42,0.25) 80%, rgba(193,127,42,0.08))" }} />

          <div className="space-y-8 lg:space-y-12">
            {steps.map((step, i) => (
              <StepCard key={step.title} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
