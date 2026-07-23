import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { BUSINESS } from "../data/content";

const FAQS = [
  {
    q: "What are Khaprail Tiles?",
    a: "Khaprail tiles are traditional handcrafted clay roof tiles widely used across South Asia. Made from natural clay and fired at high temperatures, they offer a classic terracotta appearance while providing excellent insulation and durability.",
  },
  {
    q: "How long do Khaprail tiles last?",
    a: "With proper manufacturing and installation, our premium khaprail tiles typically last 25-50 years or more, easily withstanding harsh sun, monsoon rains, and temperature changes.",
  },
  {
    q: "Do you provide installation services?",
    a: "Yes. Panjtan Khaprail Tile offers complete professional installation for residential homes, farmhouses, mosques, and commercial buildings, along with roof repair and replacement services.",
  },
  {
    q: "Can I order tiles in bulk?",
    a: "Absolutely. We manufacture and supply khaprail tiles in bulk for large residential, commercial, and institutional projects at competitive wholesale pricing.",
  },
  {
    q: "Do you deliver across Pakistan?",
    a: "Yes, we deliver our khaprail roof tiles and related products to customers across Pakistan. Contact us with your location for a delivery estimate.",
  },
  {
    q: "What colors and finishes are available?",
    a: "Our tiles are available in classic natural terracotta tones, and we also offer custom colors and finishes for special architectural projects upon request.",
  },
  {
    q: "How do I get a price quote?",
    a: `Simply contact us via phone or WhatsApp at ${BUSINESS.phone}, or fill out our contact form, and our team will provide a free, no-obligation estimate.`,
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our khaprail tiles and services."
        />

        <div className="space-y-4">
          {FAQS.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.05}>
              <div className={`overflow-hidden rounded-2xl border transition-colors ${open === i ? "border-terracotta/40 bg-terracotta/5" : "border-terracotta/10 bg-white/60 dark:bg-white/5"}`}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-charcoal dark:text-sand sm:text-lg">{item.q}</span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta text-white"
                  >
                    <FiPlus />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-charcoal/65 dark:text-sand/65">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
