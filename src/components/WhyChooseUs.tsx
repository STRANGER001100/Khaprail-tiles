import { motion } from "framer-motion";
import {
  FiAward,
  FiUsers,
  FiTool,
  FiDollarSign,
  FiShield,
  FiCloudRain,
  FiTruck,
  FiSmile,
} from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";

const FEATURES = [
  { icon: FiAward, title: "Premium Quality Clay", desc: "Only the finest, hand-tested clay goes into every tile we manufacture." },
  { icon: FiUsers, title: "Experienced Workers", desc: "Generations of skilled artisans perfecting the khaprail craft." },
  { icon: FiTool, title: "Professional Installation", desc: "A dedicated crew ensuring flawless, long-lasting installation." },
  { icon: FiDollarSign, title: "Affordable Pricing", desc: "Premium quality tiles at fair, transparent, competitive rates." },
  { icon: FiShield, title: "Strong & Durable", desc: "Engineered to withstand decades of sun, rain, and storms." },
  { icon: FiCloudRain, title: "Weather Resistant", desc: "Built specifically for Pakistan's diverse climate conditions." },
  { icon: FiTruck, title: "Reliable Delivery", desc: "On-time, safe delivery of tiles to sites across the country." },
  { icon: FiSmile, title: "Customer Satisfaction", desc: "Hundreds of happy clients trust us for their roofing needs." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-charcoal py-28">
      <div className="clay-texture absolute inset-0 opacity-30" />
      <div className="animate-float-slow absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-terracotta/20 blur-3xl" />
      <div className="animate-float-slow absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-clay/20 blur-3xl" style={{ animationDelay: "2s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Trusted by Homes & Businesses Across Pakistan"
          subtitle="From material sourcing to final installation, everything we do is built around durability, honesty, and craftsmanship."
          light
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8, rotateX: 5, rotateY: -5 }}
              className="perspective glass group relative rounded-2xl p-7 shadow-xl"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-terracotta to-terracotta-dark text-2xl text-white shadow-lg shadow-terracotta/30 transition-transform group-hover:scale-110 group-hover:rotate-6">
                <f.icon />
              </div>
              <h3 className="font-display text-lg font-bold text-sand">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sand/60">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
