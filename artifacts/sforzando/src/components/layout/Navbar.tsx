import { motion, AnimatePresence } from "framer-motion";
import { Music2, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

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

  /* ── Full-width bar (hero top) ── */
  const fullBar = (
    <motion.div
      key="full"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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

  /* ── Floating pill (scrolled) ── */
  const pillBar = (
    <motion.div
      key="pill"
      initial={{ opacity: 0, y: -32, scale: 0.96 }}
      animate={{ opacity: 1, y: 0,   scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex justify-center px-4"
    >
      <div
        className="w-full max-w-3xl rounded-2xl px-6 py-3 flex items-center justify-between"
        style={{
          background: "rgba(255,252,247,0.88)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 8px 40px rgba(193,127,42,0.14), 0 2px 12px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
          border: "1px solid rgba(193,127,42,0.18)",
        }}
      >
        <Logo small />
        <DesktopLinks links={links} small />
        <MobileToggle isOpen={isOpen} setIsOpen={setIsOpen} dark />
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

/* ─── Sub-components ─── */

function Logo({ small }: { small?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5 group flex-shrink-0">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 blur-sm opacity-60 group-hover:opacity-90 transition-opacity" />
        <div
          className="relative flex items-center justify-center rounded-full"
          style={{
            width: small ? 34 : 38,
            height: small ? 34 : 38,
            background: "linear-gradient(135deg, #C17F2A 0%, #E8A845 100%)",
          }}
        >
          <Music2 className="text-white" style={{ width: small ? 16 : 18, height: small ? 16 : 18 }} />
        </div>
      </div>
      <span
        className="font-extrabold tracking-tight"
        style={{
          fontSize: small ? "1.05rem" : "1.2rem",
          color: "#2C1A0E",
        }}
      >
        Sforzando
      </span>
    </a>
  );
}

function DesktopLinks({ links, small }: { links: { name: string; href: string }[]; small?: boolean }) {
  return (
    <ul className="hidden md:flex items-center gap-6 mx-4">
      {links.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            className="relative font-medium transition-colors group"
            style={{
              fontSize: small ? "0.82rem" : "0.875rem",
              color: "#5C3A1E",
            }}
          >
            <span className="group-hover:text-[#C17F2A] transition-colors">{link.name}</span>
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
          className="relative inline-flex items-center font-semibold rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95"
          style={{
            fontSize: small ? "0.8rem" : "0.875rem",
            padding: small ? "7px 20px" : "9px 24px",
            background: "linear-gradient(135deg, #C17F2A 0%, #E8A845 100%)",
            color: "#fff",
            boxShadow: "0 4px 20px rgba(193,127,42,0.35)",
          }}
        >
          Book Trial
        </a>
      </li>
    </ul>
  );
}

function MobileToggle({
  isOpen,
  setIsOpen,
  dark,
}: {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  dark?: boolean;
}) {
  return (
    <button
      className="md:hidden p-2 rounded-xl transition-colors hover:bg-amber-50"
      onClick={() => setIsOpen(!isOpen)}
      aria-label="Toggle menu"
      style={{ color: dark ? "#2C1A0E" : "#2C1A0E" }}
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
            <X className="w-5 h-5" />
          </motion.div>
        ) : (
          <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
            <Menu className="w-5 h-5" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

function MobileMenu({
  isOpen,
  links,
  setIsOpen,
  floating,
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
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden overflow-hidden"
          style={
            floating
              ? {
                  position: "absolute",
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "min(calc(100vw - 2rem), 48rem)",
                  marginTop: 8,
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
                className="block w-full text-center py-3 rounded-full font-semibold text-white transition-transform hover:scale-[1.02]"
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
