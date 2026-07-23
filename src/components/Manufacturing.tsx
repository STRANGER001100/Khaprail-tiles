import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { IMAGES } from "../data/content";

const STEPS = [
  { title: "Premium Clay Selection", desc: "We hand-select the finest natural clay, tested for purity and consistency before entering production.", img: IMAGES.manufacturing.clay },
  { title: "Mixing", desc: "Clay is thoroughly mixed and conditioned to achieve the ideal texture and strength for molding.", img: IMAGES.manufacturing.mixing },
  { title: "Shaping", desc: "Skilled artisans shape every tile with precision using traditional techniques refined over generations.", img: IMAGES.manufacturing.shaping },
  { title: "Drying", desc: "Shaped tiles are naturally air-dried under controlled conditions to prevent cracking and warping.", img: IMAGES.manufacturing.drying },
  { title: "Kiln Firing", desc: "Tiles are fired at high temperatures in traditional kilns, giving them their signature strength and terracotta tone.", img: IMAGES.manufacturing.kiln },
  { title: "Quality Inspection", desc: "Every batch passes a strict multi-point inspection for strength, shape and finish before approval.", img: IMAGES.manufacturing.inspection },
  { title: "Delivery", desc: "Approved tiles are carefully packed and delivered safely to your site anywhere in Pakistan.", img: IMAGES.manufacturing.delivery },
];

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Manufacturing Process"
          title="From Raw Clay to Roof-Ready Tiles"
          subtitle="A meticulous seven-stage process ensures every khaprail tile that leaves our factory meets the highest standard of strength and beauty."
        />

        <div className="relative">
          {/* center line */}
          <div className="absolute left-6 top-0 hidden h-full w-0.5 bg-gradient-to-b from-terracotta via-terracotta/40 to-transparent md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="space-y-14 md:space-y-0">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative md:grid md:grid-cols-2 md:items-center md:gap-12 md:py-10">
                <div className={`${i % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
                  <Reveal direction={i % 2 === 0 ? "left" : "right"}>
                    <div className="group relative overflow-hidden rounded-3xl shadow-xl">
                      <img src={step.img} alt={step.title} className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                    </div>
                  </Reveal>
                </div>

                <div className={`${i % 2 === 0 ? "md:order-2" : "md:order-1"} relative mt-6 md:mt-0`}>
                  <Reveal direction={i % 2 === 0 ? "right" : "left"} delay={0.1}>
                    <div className="relative pl-16 md:pl-0">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.15 }}
                        className="absolute -left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-terracotta font-display text-lg font-bold text-white shadow-lg shadow-terracotta/40 md:static md:mb-4"
                      >
                        {i + 1}
                      </motion.div>
                      <h3 className="font-display text-2xl font-bold text-charcoal dark:text-sand">{step.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/65 dark:text-sand/65">{step.desc}</p>
                    </div>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
