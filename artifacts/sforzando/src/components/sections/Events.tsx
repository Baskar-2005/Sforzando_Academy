import { motion } from "framer-motion";
import { Calendar, Music, GraduationCap, Sun } from "lucide-react";

const events = [
  {
    icon: Sun,
    title: "Summer Workshop",
    date: "June 2025",
    tag: "Workshop",
    desc: "Intensive 2-week music camp for children — instruments, theory, performance, and fun.",
    color: "from-amber-400 to-orange-500",
    tagColor: "bg-amber-100 text-amber-700",
  },
  {
    icon: Music,
    title: "Piano Masterclass",
    date: "August 2025",
    tag: "Masterclass",
    desc: "A special workshop with a guest instructor from Berklee Online — open to all levels.",
    color: "from-indigo-400 to-purple-500",
    tagColor: "bg-indigo-100 text-indigo-700",
  },
  {
    icon: GraduationCap,
    title: "Grade Examinations",
    date: "September 2025",
    tag: "Exams",
    desc: "Trinity College London & ABRSM grade examinations — our students are prepared and confident.",
    color: "from-blue-400 to-indigo-500",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    icon: Calendar,
    title: "Annual Day Concert",
    date: "December 2025",
    tag: "Concert",
    desc: "A grand evening celebrating our students' musical journeys — family, friends, and live performances.",
    color: "from-rose-400 to-pink-600",
    tagColor: "bg-rose-100 text-rose-700",
  },
];

export function Events() {
  return (
    <section id="events" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Calendar className="w-4 h-4" />
            Upcoming Events
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
            Mark Your{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Calendar
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From intimate workshops to grand concerts — music is always in the air at Sforzando.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, i) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={event.title}
                data-testid={`card-event-${i}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group flex gap-5 bg-white/3 backdrop-blur-xl border border-white/8 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:shadow-primary/20 hover:bg-white/6 hover:border-primary/30 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${event.color} flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-foreground text-lg">{event.title}</h3>
                    <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${event.tagColor}`}>
                      {event.tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#D4AF37] font-semibold text-sm mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    {event.date}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{event.desc}</p>
                  <button
                    data-testid={`button-register-${i}`}
                    className="text-sm font-semibold text-primary hover:text-accent transition-colors"
                  >
                    Register Interest →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
