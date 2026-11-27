import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import AboutMe from "./sections/AboutMe";
import Experience from "./sections/Experience";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { profile } from "./data/portfolioData";

function WhatsAppFAB() {
  return (
    <a
      id="whatsapp-fab"
      href={`https://wa.me/${profile.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 min-h-[48px] min-w-[48px] px-4 py-3 rounded-full bg-lena-emerald text-white font-semibold text-xs shadow-lg hover:brightness-105 active:scale-95 transition-all inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lena-cobalt focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5" strokeWidth={1.75} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

export default function App() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal-up, .reveal"));
    if (elements.length === 0) return undefined;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        el.classList.add("visible");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-lena-bg text-lena-ink">
      <Navbar />
      <main>
        <Hero />
        <ShowcaseSection />
        <AboutMe />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
