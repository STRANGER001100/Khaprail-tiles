import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { IMAGES } from "../data/content";

const PRODUCTS = [
  {
    title: "Traditional Khaprail Roof Tiles",
    desc: "Our signature hand-finished clay roof tiles — the timeless choice for homes, farmhouses and heritage buildings across Pakistan.",
    img: IMAGES.products.traditional,
  },
  {
    title: "Clay Ridge Tiles",
    desc: "Precision-shaped ridge capping tiles that seal your roofline against wind and rain while completing the classic khaprail silhouette.",
    img: IMAGES.products.ridge,
  },
  {
    title: "Roof Edge Tiles",
    desc: "Durable border and edge tiles engineered for clean finishing lines and extra protection at roof perimeters.",
    img: IMAGES.products.edge,
  },
  {
    title: "Custom Clay Roof Solutions",
    desc: "Bespoke tile shapes, colors and finishes manufactured to match mosques, resorts and large-scale commercial projects.",
    img: IMAGES.products.custom,
  },
];

function ProductCard({ p, index }: { p: (typeof PRODUCTS)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px, y: py });
  };

  return (
    <Reveal delay={index * 0.1} direction="scale">
      <div className="perspective">
        <motion.div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          animate={{ rotateY: tilt.x * 18, rotateX: -tilt.y * 18, scale: tilt.x || tilt.y ? 1.02 : 1 }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
          className="preserve-3d group relative h-[420px] overflow-hidden rounded-3xl shadow-xl shadow-charcoal/10"
        >
          <img src={p.img} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7" style={{ transform: "translateZ(40px)" }}>
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-terracotta text-white shadow-lg transition-transform group-hover:rotate-45">
              <FiArrowUpRight />
            </div>
            <h3 className="font-display text-2xl font-bold text-white">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-sand/75 opacity-0 max-h-0 transition-all duration-500 group-hover:mt-3 group-hover:max-h-40 group-hover:opacity-100">
              {p.desc}
            </p>
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}

export default function Products() {
  return (
    <section id="products" className="relative bg-sand/40 py-28 dark:bg-charcoal-light/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Products"
          title="Handcrafted Clay Roof Tile Collection"
          subtitle="Every product is manufactured with premium clay and finished to the highest quality standards — designed to bring authentic khaprail character to any structure."
        />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
