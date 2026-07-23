import { useEffect, useState } from "react";
import { useTheme } from "./hooks/useTheme";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Manufacturing from "./components/Manufacturing";
import Installation from "./components/Installation";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import ProcessSection from "./components/ProcessSection";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export default function App() {
  const { dark, toggle } = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="clay-texture relative min-h-screen bg-[#fbf6ef] dark:bg-[#16110f]">
      <Loader show={loading} />
      <Navbar dark={dark} toggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Products />
        <Manufacturing />
        <Installation />
        <Gallery />
        <WhyChooseUs />
        <ProcessSection />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
