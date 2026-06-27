import { FloatingNotes } from "../ui/FloatingNotes";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-[#0F0C29] via-[#302B63] to-[#24243e]">
      <FloatingNotes />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
          >
            Every Great Musician Starts With One Note.
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto"
          >
            Learn piano, guitar, keyboard, music theory, and performance from passionate instructors in an inspiring environment designed for students of every age.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-primary text-white font-bold rounded-full hover:scale-105 transition-transform shadow-xl shadow-primary/20 w-full sm:w-auto"
            >
              Book Free Trial Class
            </a>
            <a 
              href="#courses"
              className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              Explore Courses
            </a>
            <button className="flex items-center gap-2 text-white font-medium hover:text-[#D4AF37] transition-colors mt-4 sm:mt-0 sm:ml-4">
              <span className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20">
                <Play className="w-5 h-5 fill-current ml-1" />
              </span>
              Watch Academy Tour
            </button>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Decorative badges */}
      <motion.div 
        animate={{ y: [0, -10, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 hidden lg:flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2 text-white"
      >
        <span className="font-bold">Rating 5.0</span>
        <span className="text-yellow-400">★★★★★</span>
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 15, 0] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-10 hidden lg:block bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3 text-white font-medium"
      >
        Piano Masterclasses
      </motion.div>
    </section>
  );
}
