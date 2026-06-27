import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const teachers = [
  {
    name: "Priya Sundaram",
    initials: "PS",
    instrument: "Piano & Keyboard",
    years: 12,
    quote: "Music is the language of the soul — every student speaks it differently.",
    gradient: "from-indigo-400 to-purple-600",
    students: 200,
  },
  {
    name: "Arjun Mehta",
    initials: "AM",
    instrument: "Acoustic & Electric Guitar",
    years: 8,
    quote: "Every chord tells a story. I help my students find their story.",
    gradient: "from-violet-500 to-indigo-600",
    students: 150,
  },
  {
    name: "Divya Krishnan",
    initials: "DK",
    instrument: "Music Theory & Ear Training",
    years: 10,
    quote: "Understanding music transforms the way you hear the entire world around you.",
    gradient: "from-blue-500 to-cyan-600",
    students: 180,
  },
  {
    name: "Ravi Kumar",
    initials: "RK",
    instrument: "Performance & Vocals",
    years: 15,
    quote: "True confidence on stage comes from knowing your craft down to the bone.",
    gradient: "from-amber-500 to-orange-600",
    students: 120,
  },
  {
    name: "Meera Anand",
    initials: "MA",
    instrument: "Children's Music Program",
    years: 7,
    quote: "Every child is a natural musician — my job is to set that music free.",
    gradient: "from-rose-400 to-pink-600",
    students: 160,
  },
];

export function Teachers() {
  return (
    <section id="teachers" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Our Instructors
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
            Meet the{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Maestros
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate, experienced instructors who don't just teach music — they ignite a lifelong love for it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher, i) => (
            <motion.div
              key={teacher.name}
              data-testid={`card-teacher-${i}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group bg-white/3 backdrop-blur-xl border border-white/8 rounded-2xl p-6 shadow-md hover:shadow-2xl hover:shadow-primary/20 hover:bg-white/6 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${teacher.gradient} flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform`}>
                  {teacher.initials}
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg leading-tight">{teacher.name}</h3>
                  <div className="text-primary text-sm font-medium">{teacher.instrument}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
                      {teacher.years} yrs exp
                    </span>
                    <span className="text-muted-foreground text-xs">{teacher.students}+ students</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Quote className="w-5 h-5 text-primary/30 mb-1" />
                <p className="text-muted-foreground text-sm italic leading-relaxed pl-2">
                  {teacher.quote}
                </p>
              </div>
              <button
                data-testid={`button-profile-${i}`}
                className="mt-4 text-sm font-semibold text-primary hover:text-accent transition-colors"
              >
                View Profile →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
