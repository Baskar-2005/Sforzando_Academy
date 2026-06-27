import { motion } from "framer-motion";
import { MapPin, Phone, Star } from "lucide-react";

function MusicVisual() {
  return (
    <div className="relative w-full h-80 md:h-96 flex items-center justify-center">
      <div className="absolute inset-0 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-[#D4AF37]/20" />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border border-primary/20"
            style={{
              margin: `${i * 40}px`,
            }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360, scale: [1, 1.02, 1] }}
            transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
          />
        ))}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl font-black text-primary/10"
          animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ♪
        </motion.div>
        <motion.div
          className="absolute top-1/4 right-1/4 text-4xl font-bold text-[#D4AF37]/30"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ♬
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 left-1/4 text-4xl font-bold text-accent/30"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          ♩
        </motion.div>
      </div>
      <div className="relative z-10 text-center p-8">
        <div className="text-6xl font-black bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
          Sforzando
        </div>
        <div className="mt-2 text-[#D4AF37] font-semibold tracking-widest text-sm uppercase">
          Music Academy
        </div>
        <div className="mt-4 flex gap-1 justify-center">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
          ))}
        </div>
        <div className="mt-1 text-sm text-foreground/60">5.0 · 67+ Google Reviews</div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              About Sforzando
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight">
              Music{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Beyond
              </span>{" "}
              Notes.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Sforzando Music Academy nurtures musicians of every age through personalized instruction,
              practical performance, music theory, and an inspiring learning environment where passion
              becomes skill. We believe every individual carries music within them — we simply help it emerge.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Founded with a commitment to excellence, our academy has guided over 1,000 students on their
              musical journeys — from curious beginners to accomplished performers. Our approach blends
              classical foundations with contemporary techniques, creating well-rounded musicians ready
              for any stage.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Our Location</div>
                  <div className="text-muted-foreground text-sm">
                    1, Balakrishnan Road, Valmiki Nagar, Thiruvanmiyur,<br />
                    Chennai, Tamil Nadu 600041
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Get in Touch</div>
                  <a href="tel:+919884828646" className="text-primary font-medium hover:underline">
                    +91 98848 28646
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <MusicVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
