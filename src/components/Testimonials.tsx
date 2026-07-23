import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import SectionHeading from "./ui/SectionHeading";

const REVIEWS = [
  {
    name: "Muhammad Adeel",
    location: "Narowal",
    text: "Panjtan Khaprail Tile installed our farmhouse roof and the quality is outstanding. Two years later, still looks brand new. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sana Fatima",
    location: "Sialkot",
    text: "Kashif Saeed and his team were professional from start to finish. The tiles are beautiful and the installation crew was very skilled.",
    rating: 5,
  },
  {
    name: "Imran Butt",
    location: "Zafarwal",
    text: "Best khaprail tile manufacturer in the area. Affordable pricing and the roof has handled monsoon season perfectly without a single leak.",
    rating: 5,
  },
  {
    name: "Hafiz Usman",
    location: "Shakargarh",
    text: "We ordered custom tiles for our mosque renovation. The craftsmanship and attention to detail exceeded our expectations completely.",
    rating: 5,
  },
  {
    name: "Rashid Mehmood",
    location: "Lahore",
    text: "Delivered our bulk order right on time despite the distance. Roof tiles are strong, consistent in color, and beautifully finished.",
    rating: 4,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  const goto = (dir: 1 | -1) => setIndex((i) => (i + dir + REVIEWS.length) % REVIEWS.length);

  return (
    <section id="testimonials" className="relative bg-sand/40 py-28 dark:bg-charcoal-light/40">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          subtitle="Genuine feedback from homeowners, builders, and businesses we've served across Pakistan."
        />

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 60, rotateY: 15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -60, rotateY: -15 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="perspective glass mx-auto max-w-2xl rounded-3xl p-9 text-center shadow-2xl"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md">
                  <FcGoogle size={24} />
                </div>
                <div className="mb-4 flex justify-center gap-1 text-terracotta">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className={i < REVIEWS[index].rating ? "fill-terracotta" : "text-charcoal/20"} />
                  ))}
                </div>
                <p className="font-display text-lg italic leading-relaxed text-charcoal dark:text-sand">
                  &ldquo;{REVIEWS[index].text}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-bold text-charcoal dark:text-sand">{REVIEWS[index].name}</p>
                  <p className="text-xs uppercase tracking-wide text-terracotta">{REVIEWS[index].location}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => goto(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-terracotta/30 text-terracotta transition hover:bg-terracotta hover:text-white"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${i === index ? "w-7 bg-terracotta" : "w-2 bg-terracotta/30"}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => goto(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-terracotta/30 text-terracotta transition hover:bg-terracotta hover:text-white"
              aria-label="Next testimonial"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
