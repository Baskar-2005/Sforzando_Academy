import { motion, useScroll, useTransform } from "framer-motion";
import { Music2, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Teachers", href: "#teachers" },
    { name: "Events", href: "#events" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0820]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#7C3AED] opacity-80 group-hover:opacity-100 transition-opacity blur-sm" />
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#7C3AED] flex items-center justify-center">
                <Music2 className="w-5 h-5 text-white" />
              </div>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white drop-shadow-md">
              Sforzando
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#D4AF37] to-[#7C3AED] group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="relative px-6 py-2.5 font-semibold text-sm text-white rounded-full overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] transition-all duration-300 group-hover:from-[#C5A028] group-hover:to-[#D4AF37]" />
              <span className="absolute inset-0 rounded-full ring-1 ring-[#D4AF37]/50" />
              <span className="relative">Book Trial</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#0a0820]/95 backdrop-blur-xl border-t border-white/10 px-6 py-6"
        >
          <ul className="flex flex-col gap-5">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block text-lg font-medium text-white/80 hover:text-white transition-colors py-1"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="block w-full text-center px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white font-semibold rounded-full"
                onClick={() => setIsOpen(false)}
              >
                Book Free Trial
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}
