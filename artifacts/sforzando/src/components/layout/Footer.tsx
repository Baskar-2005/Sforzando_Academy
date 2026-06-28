import { Music, Instagram, Youtube, Facebook, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";

const links = {
  Academy: [
    { name: "About Us", href: "#about" },
    { name: "Our Courses", href: "#courses" },
    { name: "Meet Teachers", href: "#teachers" },
    { name: "Gallery", href: "#gallery" },
  ],
  Students: [
    { name: "Learning Journey", href: "#journey" },
    { name: "Events", href: "#events" },
    { name: "FAQ", href: "#faq" },
    { name: "Book Trial", href: "#contact" },
  ],
  Contact: [
    { name: "1, Balakrishnan Road", href: "#contact" },
    { name: "Thiruvanmiyur, Chennai", href: "#contact" },
    { name: "+91 98848 28646", href: "tel:+919884828646" },
    { name: "info@sforzando.in", href: "mailto:info@sforzando.in" },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer style={{ background: "#2C1A0E", color: "#FDF0D5" }}>
      {/* Top amber accent line */}
      <div style={{ height: 3, background: "linear-gradient(90deg,#C17F2A,#E8A845,#D4AF37,#C17F2A)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "rgba(232,168,69,0.2)", border: "1px solid rgba(232,168,69,0.3)" }}>
                <Music className="w-5 h-5" style={{ color: "#E8A845" }} />
              </div>
              <span className="font-bold text-xl tracking-tight" style={{ color: "#FDF0D5" }}>Sforzando</span>
            </a>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "rgba(253,240,213,0.55)" }}>
              Where music comes alive. Nurturing musicians of every age through personalized instruction and passionate teaching.
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-3" style={{ color: "rgba(253,240,213,0.7)" }}>
                Subscribe to our newsletter
              </p>
              {subscribed ? (
                <p className="text-sm" style={{ color: "#E8A845" }}>Thank you for subscribing! ♪</p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    data-testid="input-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{
                      background: "rgba(253,240,213,0.08)",
                      border: "1px solid rgba(232,168,69,0.25)",
                      color: "#FDF0D5",
                    }}
                    required
                  />
                  <button
                    data-testid="button-newsletter-subscribe"
                    type="submit"
                    className="px-3 py-2 rounded-lg transition-opacity hover:opacity-90"
                    style={{ background: "linear-gradient(135deg,#C17F2A,#E8A845)" }}
                  >
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </form>
              )}
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { id: "link-instagram", Icon: Instagram, label: "Instagram" },
                { id: "link-youtube",   Icon: Youtube,   label: "YouTube" },
                { id: "link-facebook",  Icon: Facebook,  label: "Facebook" },
                { id: "link-email-footer", Icon: Mail,   label: "Email",  href: "mailto:info@sforzando.in" },
              ].map(({ id, Icon, label, href }) => (
                <a
                  key={id}
                  data-testid={id}
                  href={href ?? "#"}
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(253,240,213,0.08)", border: "1px solid rgba(232,168,69,0.2)", color: "rgba(253,240,213,0.7)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(193,127,42,0.35)"; (e.currentTarget as HTMLElement).style.color = "#FDF0D5"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(253,240,213,0.08)"; (e.currentTarget as HTMLElement).style.color = "rgba(253,240,213,0.7)"; }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "#E8A845" }}>
                {category}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-sm transition-colors duration-150"
                      style={{ color: "rgba(253,240,213,0.5)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#FDF0D5")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(253,240,213,0.5)")}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: "1px solid rgba(232,168,69,0.15)" }}>
          <p className="text-sm" style={{ color: "rgba(253,240,213,0.35)" }}>
            © 2025 Sforzando Music Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-sm" style={{ color: "rgba(253,240,213,0.35)" }}>
            <Music className="w-3.5 h-3.5" style={{ color: "#E8A845" }} />
            <span>Where every note matters</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
