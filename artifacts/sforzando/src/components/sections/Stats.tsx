import { motion } from "framer-motion";
import CountUp from "react-countup";

const stats = [
  { value: 1000, suffix: "+", label: "Students Trained", desc: "Lives touched through music" },
  { value: 67, suffix: "+", label: "Google Reviews", desc: "★★★★★ 5.0 rated academy" },
  { value: 15, suffix: "+", label: "Years of Excellence", desc: "A legacy of musical mastery" },
  { value: 100, suffix: "%", label: "Passionate Learning", desc: "Heart in every single lesson" },
];

export function Stats() {
  return (
    <section id="stats" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative group"
            >
              <div className="bg-white/3 backdrop-blur-xl border border-white/8 border-t-4 border-t-[#D4AF37] rounded-2xl p-6 text-center shadow-lg shadow-black/40 hover:shadow-xl hover:shadow-primary/20 hover:bg-white/6 transition-all duration-300 hover:-translate-y-2">
                <div className="text-4xl md:text-5xl font-extrabold text-primary mb-1">
                  <CountUp
                    end={stat.value}
                    suffix={stat.suffix}
                    duration={2.5}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </div>
                <div className="font-semibold text-foreground text-sm md:text-base mb-1">{stat.label}</div>
                <div className="text-muted-foreground text-xs md:text-sm">{stat.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
