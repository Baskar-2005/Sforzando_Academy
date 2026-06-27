import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { LogoMark } from "@/components/ui/LoadingScreen";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { name: "Home",     href: "#home" },
    { name: "About",    href: "#about" },
    { name: "Courses",  href: "#courses" },
    { name: "Teachers", href: "#teachers" },
    { name: "Events",   href: "#events" },
    { name: "Contact",  href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Full-width transparent bar ── */
  const fullBar = (
    <motion.div
      key="full"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">
          <Logo />
          <DesktopLinks links={links} />
          <MobileToggle isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
      </div>
      <MobileMenu isOpen={isOpen} links={links} setIsOpen={setIsOpen} floating={false} />
    </motion.div>
  );

  /* ── Floating pill ── */
  const pillBar = (
    <motion.div
      key="pill"
      initial={{ opacity: 0, y: -28, scale: 0.95 }}
      animate={{ opacity: 1, y: 0,   scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex justify-center px-4 relative"
    >
      <div
        className="w-full max-w-3xl rounded-2xl px-5 py-2.5 flex items-center justify-between"
        style={{
          background: "rgba(255,252,247,0.88)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: "0 8px 40px rgba(193,127,42,0.14), 0 2px 12px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
          border: "1px solid rgba(193,127,42,0.18)",
        }}
      >
        <Logo small />
        <DesktopLinks links={links} small />
        <MobileToggle isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>
      <MobileMenu isOpen={isOpen} links={links} setIsOpen={setIsOpen} floating />
    </motion.div>
  );

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pt-3">
      <AnimatePresence mode="wait">
        {scrolled ? pillBar : fullBar}
      </AnimatePresence>
    </div>
  );
}

/* ─── Logo ─── */
function Logo({ small }: { small?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5 group flex-shrink-0">
      <motion.div whileHover={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 0.5 }}>
        <LogoMark size={small ? 34 : 40} />
      </motion.div>
      <div className="flex flex-col leading-none">
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: small ? "1.1rem" : "1.25rem",
            color: "#2C1A0E",
            letterSpacing: "-0.01em",
          }}
        >
          Sforzando
        </span>
        <span
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: "0.55rem",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#C17F2A",
            marginTop: 1,
          }}
        >
          Music Academy
        </span>
      </div>
    </a>
  );
}

/* ─── Desktop links ─── */
function DesktopLinks({ links, small }: { links: { name: string; href: string }[]; small?: boolean }) {
  return (
    <ul className="hidden md:flex items-center gap-5 mx-4">
      {links.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            className="relative font-medium transition-colors group"
            style={{ fontSize: small ? "0.8rem" : "0.875rem", color: "#5C3A1E" }}
          >
            <span className="group-hover:text-[#C17F2A] transition-colors duration-200">{link.name}</span>
            <span
              className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300 rounded-full"
              style={{ background: "linear-gradient(90deg, #C17F2A, #E8A845)" }}
            />
          </a>
        </li>
      ))}
      <li>
        <a
          href="#contact"
          className="inline-flex items-center font-semibold rounded-full transition-all duration-300 hover:scale-105 active:scale-95 text-white"
          style={{
            fontSize: small ? "0.78rem" : "0.875rem",
            padding: small ? "7px 18px" : "9px 22px",
            background: "linear-gradient(135deg, #C17F2A 0%, #E8A845 100%)",
            boxShadow: "0 4px 16px rgba(193,127,42,0.3)",
          }}
        >
          Book Trial
        </a>
      </li>
    </ul>
  );
}

/* ─── Mobile toggle ─── */
function MobileToggle({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (v: boolean) => void }) {
  return (
    <button
      className="md:hidden p-2 rounded-xl hover:bg-amber-50 transition-colors"
      onClick={() => setIsOpen(!isOpen)}
      aria-label="Toggle menu"
      style={{ color: "#2C1A0E" }}
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
            <X className="w-5 h-5" />
          </motion.div>
        ) : (
          <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
            <Menu className="w-5 h-5" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

/* ─── Mobile menu ─── */
function MobileMenu({
  isOpen, links, setIsOpen, floating,
}: {
  isOpen: boolean;
  links: { name: string; href: string }[];
  setIsOpen: (v: boolean) => void;
  floating: boolean;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden overflow-hidden"
          style={
            floating
              ? {
                  position: "absolute",
                  top: "calc(100% + 8px)",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "min(calc(100vw - 2rem), 48rem)",
                  background: "rgba(255,252,247,0.97)",
                  backdropFilter: "blur(20px)",
                  borderRadius: 20,
                  border: "1px solid rgba(193,127,42,0.18)",
                  boxShadow: "0 16px 48px rgba(193,127,42,0.14)",
                }
              : {
                  background: "rgba(255,252,247,0.97)",
                  backdropFilter: "blur(20px)",
                  borderTop: "1px solid rgba(193,127,42,0.12)",
                }
          }
        >
          <ul className="flex flex-col gap-1 px-6 py-5">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block text-base font-medium py-2.5 px-3 rounded-xl hover:bg-amber-50 transition-colors"
                  style={{ color: "#2C1A0E" }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                className="block w-full text-center py-3 rounded-full font-semibold text-white"
                style={{ background: "linear-gradient(135deg, #C17F2A, #E8A845)" }}
                onClick={() => setIsOpen(false)}
              >
                Book Free Trial
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
