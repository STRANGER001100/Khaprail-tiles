import { FiHome, FiSun, FiBriefcase, FiTool, FiRefreshCw, FiLayers } from "react-icons/fi";
import { FaMosque } from "react-icons/fa";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import BeforeAfterSlider from "./ui/BeforeAfterSlider";
import { IMAGES } from "../data/content";

const SERVICES = [
  { icon: FiHome, title: "Residential Roof Installation", desc: "Complete khaprail roofing for family homes with expert finishing." },
  { icon: FiSun, title: "Farmhouses", desc: "Weather-ready clay roofing built for open, rural farmhouse structures." },
  { icon: FaMosque, title: "Mosques", desc: "Elegant, traditional tile work suited for sacred and heritage architecture." },
  { icon: FiBriefcase, title: "Commercial Buildings", desc: "Large-scale tile installation for resorts, offices and commercial projects." },
  { icon: FiTool, title: "Roof Repairs", desc: "Fast, reliable repair of damaged, cracked or leaking khaprail roofs." },
  { icon: FiRefreshCw, title: "Roof Replacement", desc: "Full removal and replacement of old roofing with premium new tiles." },
];

export default function Installation() {
  return (
    <section id="installation" className="relative overflow-hidden py-28">
      <div className="clay-texture absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Installation Services"
          title="Expert Hands. Flawless Installation."
          subtitle="Our skilled installation crew brings the same craftsmanship from our factory to your rooftop — precise, durable, and beautiful."
        />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img src={IMAGES.installation.main} alt="Workers installing khaprail clay roof tiles" className="h-[420px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-terracotta/10 bg-white/70 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-white/5 dark:bg-white/5">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta/10 text-xl text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-white">
                    <s.icon />
                  </div>
                  <h3 className="font-display text-lg font-bold text-charcoal dark:text-sand">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/60 dark:text-sand/60">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Before / After */}
        <div className="mt-24">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <div className="mx-auto mb-3 flex items-center justify-center gap-2 text-terracotta">
              <FiLayers />
              <span className="text-xs font-bold uppercase tracking-[0.25em]">Real Transformation</span>
            </div>
            <h3 className="font-display text-3xl font-bold text-charcoal dark:text-sand">Drag to See the Difference</h3>
            <p className="mt-2 text-sm text-charcoal/60 dark:text-sand/60">Slide to compare a worn-out roof before restoration versus a freshly installed khaprail roof.</p>
          </Reveal>
          <Reveal delay={0.15} className="mx-auto max-w-3xl">
            <BeforeAfterSlider before={IMAGES.installation.before} after={IMAGES.installation.after} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
