import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const notes = ['\u266A', '\u266B', '\u266C', '\u266D', '\u266E', '\u266F'];

interface FloatingNotesProps {
  className?: string;
}

export function FloatingNotes({ className = "" }: FloatingNotesProps) {
  const [mounted, setMounted] = useState(false);
  const items = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    note: notes[i % notes.length],
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 15,
    size: 24 + Math.random() * 32,
  }));

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute text-white/20"
          style={{ left: item.left, fontSize: item.size }}
          initial={{ y: "100vh", opacity: 0, rotate: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 1, 0],
            rotate: 360,
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {item.note}
        </motion.div>
      ))}
    </div>
  );
}
