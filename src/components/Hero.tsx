import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import { BUSINESS, IMAGES } from "../data/content";
import CountUp from "./ui/CountUp";

const STATS = [
  { label: "Years Experience", value: 18, suffix: "+" },
  { label: "Projects Completed", value: 650, suffix: "+" },
  { label: "Happy Customers", value: 900, suffix: "+" },
  { label: "Roof Tiles Manufactured", value: 4, suffix: "M+" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background image with ken-burns */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
      >
        <img src={IMAGES.heroBg} alt="Terracotta khaprail clay roof tiles" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/70 to-charcoal/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-transparent to-charcoal/30" />
      </motion.div>

      <div className="clay-texture absolute inset-0 -z-10 opacity-40" />

      {/* Floating ambience */}
      <div className="animate-float-slow absolute -left-20 top-24 -z-10 h-64 w-64 rounded-full bg-terracotta/20 blur-3xl" />
      <div className="animate-float-slow absolute -right-10 bottom-10 -z-10 h-72 w-72 rounded-full bg-clay/20 blur-3xl" style={{ animationDelay: "1.5s" }} />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-terracotta-light"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terracotta-light" />
            District Narowal&apos;s Trusted Khaprail Manufacturer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Premium <span className="text-gradient">Khaprail Roof Tiles</span> Built to Last
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-sand/80"
          >
            Traditional craftsmanship combined with modern quality for homes, farmhouses,
            mosques, resorts, and commercial projects — handcrafted by Panjtan Khaprail Tile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-terracotta/40 transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              Get Free Quote
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/15"
            >
              <FaWhatsapp className="text-lg text-green-400" />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label} className="border-l-2 border-terracotta/50 pl-4">
                <div className="font-display text-3xl font-bold text-white">
                  <CountUp end={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-sand/60">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D rotating roof */}
        <div className="perspective relative mx-auto hidden h-[460px] w-full max-w-md lg:block">
          <motion.div
            className="preserve-3d animate-roof-rotate relative h-full w-full"
            style={{
              transform: `rotateY(${mouse.x * 16}deg) rotateX(${-mouse.y * 12}deg)`,
            }}
            transition={{ type: "spring", stiffness: 60, damping: 15 }}
          >
            <div className="absolute inset-6 overflow-hidden rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
              <img src={IMAGES.heroTileClose} alt="Rotating khaprail clay tile showcase" className="h-full w-full object-cover" />
              <div className="animate-shimmer absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
            </div>
            {/* Floating badge cards */}
            <motion.div
              className="glass animate-float-slow absolute -left-10 top-6 rounded-2xl px-4 py-3 shadow-xl"
              style={{ transform: "translateZ(60px)" }}
            >
              <p className="font-display text-2xl font-bold text-terracotta-light">100%</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-sand/70">Pure Clay</p>
            </motion.div>
            <motion.div
              className="glass animate-float-slow absolute -right-8 bottom-10 rounded-2xl px-4 py-3 shadow-xl"
              style={{ transform: "translateZ(80px)", animationDelay: "1s" }}
            >
              <p className="font-display text-2xl font-bold text-terracotta-light">25+ Yrs</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-sand/70">Tile Lifespan</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sand/60 sm:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <FiChevronDown />
      </motion.button>
    </section>
  );
}
