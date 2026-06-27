import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    quote: "Outstanding instructors and a deeply supportive learning environment. My daughter started from absolute zero and now plays beautifully at family gatherings. The small batch size made all the difference.",
    name: "Priya M.",
    role: "Parent",
    initials: "PM",
    gradient: "from-indigo-400 to-purple-600",
  },
  {
    quote: "Learning piano here has completely transformed the way I understand and experience music. The teachers are incredibly patient, knowledgeable, and genuinely care about your progress.",
    name: "Rahul K.",
    role: "Student",
    initials: "RK",
    gradient: "from-purple-400 to-violet-600",
  },
  {
    quote: "Patient teachers and an excellent methodology. The small batch size means my child actually gets real, individual attention — not just a number in a crowded class.",
    name: "Sunita R.",
    role: "Parent",
    initials: "SR",
    gradient: "from-blue-400 to-indigo-600",
  },
  {
    quote: "Best music academy in Chennai, hands down. The performance opportunities my son received gave him real-world confidence that goes far beyond just music.",
    name: "Anand V.",
    role: "Parent",
    initials: "AV",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    quote: "I joined as a complete adult beginner and was nervous about it. There was absolutely zero judgment — just encouragement, good humor, and excellent teaching. Loving every class!",
    name: "Kavitha S.",
    role: "Adult Student",
    initials: "KS",
    gradient: "from-rose-400 to-pink-600",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-background to-muted/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Student Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Students Say
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real voices from real musicians — parents and students who found their musical home at Sforzando.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            className="pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={t.name}>
                <div
                  data-testid={`card-testimonial-${i}`}
                  className="h-full bg-white/90 backdrop-blur-sm border border-white/60 rounded-2xl p-6 shadow-md flex flex-col"
                >
                  <Stars />
                  <p className="text-foreground/80 text-sm leading-relaxed italic flex-1 mb-6">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground text-sm">{t.name}</div>
                      <div className="text-muted-foreground text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
