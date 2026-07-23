import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiSun, FiMoon, FiPhoneCall } from "react-icons/fi";
import { BUSINESS } from "../data/content";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "installation", label: "Installation" },
  { id: "gallery", label: "Gallery" },
  { id: "why-us", label: "Why Us" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ dark, toggleTheme }: { dark: boolean; toggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "glass shadow-lg shadow-black/5" : "bg-transparent"
          }`}
        >
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Panjtan Khaprail Tile logo" className="h-11 w-11 object-contain drop-shadow-md" />
            <div className="text-left leading-tight">
              <p className="font-display text-lg font-bold text-charcoal dark:text-sand">Panjtan Khaprail</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">Tile Manufacturer</p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 xl:flex">
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active === link.id
                    ? "text-terracotta"
                    : "text-charcoal/70 hover:text-terracotta dark:text-sand/70 dark:hover:text-terracotta-light"
                }`}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-terracotta"
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="grid h-10 w-10 place-items-center rounded-full border border-terracotta/20 bg-white/60 text-terracotta transition hover:scale-105 hover:bg-terracotta hover:text-white dark:bg-charcoal-light dark:text-terracotta-light"
            >
              {dark ? <FiSun /> : <FiMoon />}
            </button>
            <a
              href={`tel:${BUSINESS.phoneIntl}`}
              className="hidden items-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-terracotta/30 transition hover:bg-terracotta-dark sm:flex"
            >
              <FiPhoneCall /> {BUSINESS.phone}
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="grid h-10 w-10 place-items-center rounded-full border border-terracotta/20 text-terracotta xl:hidden"
              aria-label="Toggle menu"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="glass mt-2 overflow-hidden rounded-2xl xl:hidden"
            >
              <div className="flex flex-col gap-1 p-4">
                {LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`rounded-xl px-4 py-3 text-left text-sm font-semibold ${
                      active === link.id ? "bg-terracotta/10 text-terracotta" : "text-charcoal dark:text-sand"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
