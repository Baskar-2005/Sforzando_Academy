import { motion } from "framer-motion";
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
    <footer className="bg-[#0F0C29] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Music className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-xl tracking-tight">Sforzando</span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Where music comes alive. Nurturing musicians of every age through personalized instruction and passionate teaching.
            </p>

            <div className="mb-6">
              <p className="text-white/70 text-sm font-semibold mb-3">Subscribe to our newsletter</p>
              {subscribed ? (
                <p className="text-green-400 text-sm">Thank you for subscribing!</p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    data-testid="input-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary"
                    required
                  />
                  <button
                    data-testid="button-newsletter-subscribe"
                    type="submit"
                    className="bg-primary hover:bg-accent transition-colors px-3 py-2 rounded-lg"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="flex gap-3">
              <a
                data-testid="link-instagram"
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/40 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                data-testid="link-youtube"
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/40 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                data-testid="link-facebook"
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/40 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                data-testid="link-email-footer"
                href="mailto:info@sforzando.in"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/40 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-semibold text-white/90 mb-4 text-sm uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-white/50 hover:text-white text-sm transition-colors"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2025 Sforzando Music Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/30 text-sm">
            <Music className="w-3.5 h-3.5" />
            <span>Where every note matters</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
