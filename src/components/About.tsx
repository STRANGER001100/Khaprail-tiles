import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import Reveal from "./ui/Reveal";
import { IMAGES } from "../data/content";
import CountUp from "./ui/CountUp";

const POINTS = [
  "Premium hand-selected clay material",
  "Skilled, generations-experienced workers",
  "Strong multi-stage quality control",
  "Professional in-house installation team",
  "Durable, long-lasting tile construction",
  "Weather resistant against harsh seasons",
  "Authentic traditional appearance",
  "Long-lasting performance, decade after decade",
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Images */}
          <Reveal direction="left" className="relative">
            <div className="perspective relative mx-auto max-w-lg">
              <motion.div
                whileHover={{ rotateY: -6, rotateX: 3 }}
                className="preserve-3d relative overflow-hidden rounded-[2rem] shadow-2xl"
              >
                <img src={IMAGES.aboutMain} alt="Panjtan Khaprail clay roof tiles close-up" className="h-[420px] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="glass absolute -bottom-10 -right-8 w-56 overflow-hidden rounded-2xl shadow-2xl sm:-right-12"
              >
                <img src={IMAGES.aboutSecondary} alt="Skilled workers manufacturing clay tiles" className="h-32 w-full object-cover" />
                <div className="p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-terracotta">Est. Craftsmanship</p>
                  <p className="font-display text-lg font-bold text-charcoal dark:text-sand">Since Generations</p>
                </div>
              </motion.div>
              <div className="glass absolute -left-6 -top-6 flex h-24 w-24 flex-col items-center justify-center rounded-full text-center shadow-xl">
                <span className="font-display text-2xl font-bold text-terracotta">
                  <CountUp end={18} suffix="+" />
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-wide text-charcoal/70 dark:text-sand/70">Years</span>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div>
            <Reveal direction="right">
              <div className="inline-flex items-center gap-2 rounded-full bg-terracotta/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-terracotta-dark dark:bg-terracotta/15 dark:text-terracotta-light">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                About Us
              </div>
              <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-charcoal dark:text-sand sm:text-5xl">
                Crafting Roofs That Stand the Test of Time
              </h2>
              <p className="mt-6 text-base leading-relaxed text-charcoal/70 dark:text-sand/70">
                <strong className="text-terracotta-dark dark:text-terracotta-light">Panjtan Khaprail Tile</strong>, led by owner{" "}
                <strong>Kashif Saeed</strong>, is one of the most trusted manufacturers of traditional
                khaprail clay roof tiles in <strong>District Narowal</strong>. For nearly two decades we
                have combined time-honored craftsmanship with modern manufacturing discipline to produce
                roof tiles that are strong, beautiful, and built to endure Pakistan&apos;s toughest seasons.
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal/70 dark:text-sand/70">
                From premium clay sourcing to professional on-site installation, every tile that leaves
                our kilns carries our promise of durability and authenticity.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {POINTS.map((point, i) => (
                <Reveal key={point} delay={i * 0.05}>
                  <div className="flex items-start gap-2.5 rounded-xl border border-terracotta/10 bg-white/60 p-3 shadow-sm dark:border-white/5 dark:bg-white/5">
                    <FiCheckCircle className="mt-0.5 shrink-0 text-terracotta" />
                    <span className="text-sm font-medium text-charcoal/80 dark:text-sand/80">{point}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
