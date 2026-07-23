import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FiPhone, FiMapPin, FiClock, FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { BUSINESS, EMAILJS } from "../data/content";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    emailjs
      .sendForm(EMAILJS.serviceId, EMAILJS.templateId, formRef.current, EMAILJS.publicKey)
      .then(() => {
        setStatus("success");
        formRef.current?.reset();
        setTimeout(() => setStatus("idle"), 5000);
      })
      .catch(() => {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div className="clay-texture absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Let's Build Your Perfect Roof"
          subtitle="Reach out for a free consultation and quote. We respond quickly on call and WhatsApp."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Info cards */}
          <div className="space-y-5 lg:col-span-2">
            <Reveal direction="left">
              <div className="rounded-2xl border border-terracotta/10 bg-white/70 p-6 shadow-sm dark:border-white/5 dark:bg-white/5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta/10 text-lg text-terracotta">
                  <FiPhone />
                </div>
                <p className="text-xs font-bold uppercase tracking-wide text-terracotta">Call / WhatsApp</p>
                <a href={`tel:${BUSINESS.phoneIntl}`} className="mt-1 block font-display text-lg font-bold text-charcoal dark:text-sand">
                  {BUSINESS.phone}
                </a>
                <p className="text-sm text-charcoal/60 dark:text-sand/60">Owner: {BUSINESS.owner}</p>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.1}>
              <div className="rounded-2xl border border-terracotta/10 bg-white/70 p-6 shadow-sm dark:border-white/5 dark:bg-white/5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta/10 text-lg text-terracotta">
                  <FiMapPin />
                </div>
                <p className="text-xs font-bold uppercase tracking-wide text-terracotta">Our Location</p>
                <p className="mt-1 font-display text-lg font-bold text-charcoal dark:text-sand">
                  {BUSINESS.addressLines.join(", ")}
                </p>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.2}>
              <div className="rounded-2xl border border-terracotta/10 bg-white/70 p-6 shadow-sm dark:border-white/5 dark:bg-white/5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta/10 text-lg text-terracotta">
                  <FiClock />
                </div>
                <p className="text-xs font-bold uppercase tracking-wide text-terracotta">Business Hours</p>
                {BUSINESS.hours.map((h) => (
                  <div key={h.day} className="mt-1 flex justify-between text-sm text-charcoal/70 dark:text-sand/70">
                    <span>{h.day}</span>
                    <span className="font-semibold">{h.time}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.3}>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 rounded-2xl bg-green-600 px-6 py-4 font-bold text-white shadow-lg shadow-green-600/30 transition hover:-translate-y-0.5 hover:bg-green-700"
              >
                <FaWhatsapp size={20} /> Chat with us on WhatsApp
              </a>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal direction="right" className="lg:col-span-3">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass space-y-5 rounded-3xl p-8 shadow-2xl"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-charcoal/70 dark:text-sand/70">Full Name</label>
                  <input
                    required
                    name="user_name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-terracotta/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/30 dark:bg-charcoal-light dark:text-sand"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-charcoal/70 dark:text-sand/70">Phone Number</label>
                  <input
                    required
                    name="user_phone"
                    type="tel"
                    placeholder="03XX-XXXXXXX"
                    className="w-full rounded-xl border border-terracotta/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/30 dark:bg-charcoal-light dark:text-sand"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-charcoal/70 dark:text-sand/70">Email Address</label>
                <input
                  required
                  name="user_email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-terracotta/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/30 dark:bg-charcoal-light dark:text-sand"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-charcoal/70 dark:text-sand/70">Project Type</label>
                <select
                  name="project_type"
                  className="w-full rounded-xl border border-terracotta/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/30 dark:bg-charcoal-light dark:text-sand"
                >
                  <option>Residential Roof</option>
                  <option>Farmhouse</option>
                  <option>Mosque</option>
                  <option>Commercial Building</option>
                  <option>Roof Repair / Replacement</option>
                  <option>Bulk Order</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-charcoal/70 dark:text-sand/70">Message</label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Tell us about your roofing project..."
                  className="w-full resize-none rounded-xl border border-terracotta/20 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/30 dark:bg-charcoal-light dark:text-sand"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta py-4 font-bold uppercase tracking-wide text-white shadow-lg shadow-terracotta/30 transition hover:bg-terracotta-dark disabled:opacity-60"
              >
                {status === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </motion.button>

              {status === "success" && (
                <p className="flex items-center gap-2 rounded-xl bg-green-100 px-4 py-3 text-sm font-semibold text-green-700">
                  <FiCheckCircle /> Message sent successfully! We&apos;ll contact you shortly.
                </p>
              )}
              {status === "error" && (
                <p className="flex items-center gap-2 rounded-xl bg-red-100 px-4 py-3 text-sm font-semibold text-red-700">
                  <FiAlertCircle /> Something went wrong. Please call us directly at {BUSINESS.phone}.
                </p>
              )}
            </form>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal delay={0.2} className="mt-16">
          <div className="overflow-hidden rounded-3xl border border-terracotta/10 shadow-xl">
            <iframe
              title="Panjtan Khaprail Tile Location"
              src={`https://www.google.com/maps?q=${BUSINESS.lat},${BUSINESS.lng}&z=14&output=embed`}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
