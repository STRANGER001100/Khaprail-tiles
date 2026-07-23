import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-charcoal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <div className="perspective flex gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="loader-tile h-8 w-14 rounded-t-full bg-gradient-to-b from-terracotta-light to-terracotta-dark shadow-lg"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <motion.p
            className="mt-6 font-display text-xl tracking-widest text-sand"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            PANJTAN KHAPRAIL TILE
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
