import { FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FiPhone, FiMapPin, FiMail } from "react-icons/fi";
import { BUSINESS } from "../data/content";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "installation", label: "Installation" },
  { id: "gallery", label: "Gallery" },
  { id: "why-us", label: "Why Choose Us" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden bg-charcoal pt-20 text-sand">
      <div className="clay-texture absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Panjtan Khaprail Tile" className="h-12 w-12 object-contain" />
              <div>
                <p className="font-display text-lg font-bold text-sand">Panjtan Khaprail</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-light">Tile Manufacturer</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-sand/60">
              Premium traditional khaprail clay roof tiles — manufactured and installed with
              generations of craftsmanship in District Narowal, Pakistan.
            </p>
            <div className="mt-6 flex gap-3">
              {[FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp].map((Icon, i) => (
                <a
                  key={i}
                  href={i === 3 ? BUSINESS.whatsapp : "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-sand/15 text-sand/70 transition hover:-translate-y-1 hover:border-terracotta hover:bg-terracotta hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-base font-bold text-sand">Quick Links</h4>
            <ul className="mt-5 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button onClick={() => scrollTo(l.id)} className="text-sm text-sand/60 transition hover:pl-1.5 hover:text-terracotta-light">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-bold text-sand">Contact Details</h4>
            <ul className="mt-5 space-y-4 text-sm text-sand/60">
              <li className="flex items-start gap-3">
                <FiPhone className="mt-0.5 shrink-0 text-terracotta-light" />
                <span>{BUSINESS.phone}<br />Owner: {BUSINESS.owner}</span>
              </li>
              <li className="flex items-start gap-3">
                <FiMail className="mt-0.5 shrink-0 text-terracotta-light" />
                <span>{BUSINESS.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 shrink-0 text-terracotta-light" />
                <span>{BUSINESS.addressLines.join(", ")}</span>
              </li>
            </ul>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-green-600/30 transition hover:bg-green-700"
            >
              <FaWhatsapp /> WhatsApp Us
            </a>
          </div>

          {/* Map */}
          <div>
            <h4 className="font-display text-base font-bold text-sand">Find Us</h4>
            <div className="mt-5 overflow-hidden rounded-2xl border border-sand/10">
              <iframe
                title="Panjtan Khaprail Tile Map"
                src={`https://www.google.com/maps?q=${BUSINESS.lat},${BUSINESS.lng}&z=13&output=embed`}
                width="100%"
                height="160"
                style={{ border: 0, filter: "grayscale(0.3)" }}
                loading="lazy"
              />
            </div>
            <h4 className="mt-5 font-display text-sm font-bold text-sand">Business Hours</h4>
            {BUSINESS.hours.map((h) => (
              <div key={h.day} className="mt-1.5 flex justify-between text-xs text-sand/60">
                <span>{h.day}</span>
                <span className="font-semibold text-sand/80">{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-sand/10 py-6 text-center text-xs text-sand/50 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Panjtan Khaprail Tile. All rights reserved.</p>
          <p>Owned & operated by {BUSINESS.owner} — District Narowal, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
