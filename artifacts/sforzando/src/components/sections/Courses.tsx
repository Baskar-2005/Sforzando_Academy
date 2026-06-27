import { motion } from "framer-motion";
import {
  Music, Guitar, BookOpen, Ear, Eye, Mic, Baby, User, Zap, FileText,
  Piano, Keyboard
} from "lucide-react";

const courses = [
  { icon: Piano, title: "Piano", desc: "Classical to contemporary, building strong foundations from day one.", span: "col-span-1" },
  { icon: Keyboard, title: "Keyboard", desc: "Modern keyboard techniques for beginners and intermediates.", span: "col-span-1" },
  { icon: Guitar, title: "Acoustic Guitar", desc: "Fingerpicking, strumming, and classical guitar styles.", span: "col-span-1 lg:col-span-2" },
  { icon: Zap, title: "Electric Guitar", desc: "Rock, blues, jazz — express yourself through the electric guitar.", span: "col-span-1" },
  { icon: BookOpen, title: "Music Theory", desc: "Scales, harmony, composition — understand the language of music.", span: "col-span-1" },
  { icon: Ear, title: "Ear Training", desc: "Develop a musician's ear — identify intervals, chords, and melodies by sound.", span: "col-span-1" },
  { icon: Eye, title: "Sight Reading", desc: "Read and perform music fluently from sheet notation.", span: "col-span-1" },
  { icon: Mic, title: "Performance Training", desc: "Stage presence, confidence, and the art of live performance.", span: "col-span-1 lg:col-span-2" },
  { icon: Baby, title: "Children's Program", desc: "Playful, age-appropriate music education for young learners (4-10 years).", span: "col-span-1" },
  { icon: User, title: "Adult Beginners", desc: "It's never too late — structured beginner courses for adults.", span: "col-span-1" },
  { icon: Zap, title: "Advanced Coaching", desc: "Intensive coaching for serious musicians seeking mastery.", span: "col-span-1" },
  { icon: FileText, title: "Exam Preparation", desc: "Trinity College London & ABRSM grade examination preparation.", span: "col-span-1" },
];

const gradients = [
  "from-indigo-500 to-purple-600",
  "from-purple-500 to-pink-600",
  "from-blue-500 to-indigo-600",
  "from-violet-500 to-purple-600",
  "from-indigo-400 to-cyan-500",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-cyan-500 to-blue-600",
  "from-purple-400 to-indigo-600",
  "from-orange-400 to-amber-600",
  "from-teal-500 to-emerald-600",
];

export function Courses() {
  return (
    <section id="courses" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Music className="w-4 h-4" />
            Our Programs
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
            Find Your{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Perfect Course
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From complete beginners to advanced performers — we have a program crafted just for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course, i) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.title}
                data-testid={`card-course-${i}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative bg-white/3 backdrop-blur-xl border border-white/8 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:shadow-primary/20 hover:bg-white/6 hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/3 group-hover:to-accent/5 transition-all duration-300" />
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{course.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{course.desc}</p>
                <button
                  data-testid={`button-enroll-${i}`}
                  className="text-primary font-semibold text-sm hover:text-accent transition-colors group/btn flex items-center gap-1"
                >
                  Enroll Now
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
