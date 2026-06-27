import { motion } from "framer-motion";
import { GraduationCap, Users, Target, Clock, Music, BookOpen, Heart, Award } from "lucide-react";

const reasons = [
  {
    icon: GraduationCap,
    title: "Experienced Teachers",
    desc: "Trained musicians with years of teaching and performance experience.",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    icon: Users,
    title: "Small Batch Learning",
    desc: "Intimate class sizes ensure every student gets the attention they deserve.",
    gradient: "from-purple-500 to-violet-600",
  },
  {
    icon: Target,
    title: "Individual Attention",
    desc: "Customized learning plans tailored to your unique pace and goals.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    desc: "Morning, afternoon, and evening slots to fit your busy schedule.",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: Music,
    title: "Performance Opportunities",
    desc: "Regular concerts and recitals to build stage confidence from early on.",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    icon: BookOpen,
    title: "Music Theory",
    desc: "A strong theoretical foundation that makes you a complete musician.",
    gradient: "from-teal-500 to-emerald-600",
  },
  {
    icon: Heart,
    title: "Friendly Environment",
    desc: "A warm, encouraging space where every student feels welcome and inspired.",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    icon: Award,
    title: "Certified Training",
    desc: "Trinity College London & ABRSM exam prep with proven track record.",
    gradient: "from-[#D4AF37] to-amber-600",
  },
];

export function WhyChoose() {
  return (
    <section id="why" className="py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Why Sforzando
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
            Why Families Choose{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Us
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            More than a music school — a community where musicians are born and flourish.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                data-testid={`card-reason-${i}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                className="group bg-white/3 backdrop-blur-xl border border-white/8 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:shadow-primary/20 hover:bg-white/6 hover:border-primary/30 transition-all duration-300 cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
