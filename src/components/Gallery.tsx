import { useState } from "react";
import { motion } from "framer-motion";
import { FiZoomIn } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import Lightbox from "./ui/Lightbox";
import { IMAGES, GALLERY_CAPTIONS } from "../data/content";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const nav = (dir: 1 | -1) => {
    setActive((prev) => {
      if (prev === null) return prev;
      const len = IMAGES.gallery.length;
      return (prev + dir + len) % len;
    });
  };

  return (
    <section id="gallery" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Project Gallery"
          title="Real Roofs. Real Craftsmanship."
          subtitle="A curated look into our clay roofs, factory, and installations — every photograph is authentic, no illustrations, no renders."
        />

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-4 [column-fill:_balance]">
          {IMAGES.gallery.map((src, i) => (
            <motion.button
              key={src + i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="group relative mb-5 block w-full overflow-hidden rounded-2xl shadow-md"
            >
              <img src={src} alt={GALLERY_CAPTIONS[i]} loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/80 via-charcoal/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex w-full items-center justify-between p-4">
                  <span className="text-left text-sm font-semibold text-white">{GALLERY_CAPTIONS[i]}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-terracotta text-white">
                    <FiZoomIn />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox images={IMAGES.gallery} captions={GALLERY_CAPTIONS} index={active} onClose={() => setActive(null)} onNav={nav} />
    </section>
  );
}
