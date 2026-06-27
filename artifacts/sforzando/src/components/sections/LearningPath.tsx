import { motion } from "framer-motion";
import { Play, Target, BookOpen, TrendingUp, Award, Mic, Star } from "lucide-react";

const steps = [
  { icon: Play, title: "Free Trial", desc: "Experience our teaching style with a complimentary class — no commitment needed.", color: "from-indigo-400 to-purple-500" },
  { icon: Target, title: "Assessment", desc: "A gentle evaluation to understand your current level and musical goals.", color: "from-purple-400 to-violet-500" },
  { icon: BookOpen, title: "Beginner", desc: "Build your foundation — notes, rhythm, posture, and the joy of your first song.", color: "from-violet-400 to-indigo-500" },
  { icon: TrendingUp, title: "Intermediate", desc: "Deepen your technique, expand your repertoire, and explore music theory.", color: "from-blue-400 to-indigo-500" },
  { icon: Star, title: "Advanced", desc: "Master complex pieces, composition, and develop your personal musical voice.", color: "from-cyan-400 to-blue-500" },
  { icon: Mic, title: "Live Performances", desc: "Take the stage — concerts, recitals, and community events build real confidence.", color: "from-amber-400 to-orange-500" },
  { icon: Award, title: "Certification", desc: "Earn recognized certifications (Trinity/ABRSM) that validate your musical journey.", color: "from-[#D4AF37] to-amber-500" },
];

export function LearningPath() {
  return (
    <section id="journey" className="py-24 bg-gradient-to-b from-muted/20 to-background overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Your Journey
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
            The Path to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Mastery
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every great musician follows a journey. Here's yours, step by step.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-[#D4AF37] hidden sm:block" />

          <div className="space-y-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex gap-6 items-start group"
                >
                  <div className="relative shrink-0">
                    <motion.div
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center text-xs font-bold text-primary">
                      {i + 1}
                    </div>
                  </div>
                  <div className="flex-1 bg-white/3 backdrop-blur-xl border border-white/8 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:shadow-primary/20 hover:bg-white/6 transition-all duration-300">
                    <h3 className="font-bold text-foreground text-lg mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
