import { motion } from "framer-motion";
import { FiPhoneCall, FiMapPin, FiFileText, FiSettings, FiTruck, FiHome } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const STEPS = [
  { icon: FiPhoneCall, title: "Contact Us", desc: "Reach out via call or WhatsApp to discuss your roofing needs." },
  { icon: FiMapPin, title: "Site Visit", desc: "Our team visits your site to assess requirements and measurements." },
  { icon: FiFileText, title: "Free Estimate", desc: "Receive a transparent, no-obligation quote for your project." },
  { icon: FiSettings, title: "Manufacturing", desc: "Your tiles are crafted fresh in our factory to exact specification." },
  { icon: FiTruck, title: "Delivery", desc: "Tiles are safely packed and delivered directly to your site." },
  { icon: FiHome, title: "Installation", desc: "Our expert crew installs your new khaprail roof to perfection." },
];

export default function ProcessSection() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="Simple Steps to Your New Roof"
          subtitle="A streamlined, transparent process from first phone call to finished, flawless installation."
        />

        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6">
          <div className="absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-transparent via-terracotta/50 to-transparent lg:block" />
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1} direction="scale">
              <div className="relative flex flex-col items-center text-center">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 6 }}
                  className="relative z-10 mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-terracotta to-terracotta-dark text-3xl text-white shadow-xl shadow-terracotta/30"
                >
                  <step.icon />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-charcoal text-xs font-bold text-white dark:bg-sand dark:text-charcoal">
                    {i + 1}
                  </span>
                </motion.div>
                <h3 className="font-display text-base font-bold text-charcoal dark:text-sand">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal/60 dark:text-sand/60">{step.desc}</p>
                {i < STEPS.length - 1 && (
                  <div className="mt-4 text-terracotta/60 lg:hidden">↓</div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
