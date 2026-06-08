import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar, { TikTok } from "./components/Navbar";
import HomeSection from "./components/HomeSection";
import AboutSection from "./components/AboutSection";
import PortfolioSection from "./components/PortfolioSection";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import {
  Sparkles,
  ArrowRight,
  Instagram,
  Youtube,
  Twitter,
  Film,
  Radio,
  Layers,
  Volume2,
  ArrowUp,
  MessageCircle,
  Linkedin,
  Mail,
} from "lucide-react";
import logo from "./assets/images/IMG_0027.PNG";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Auto-detection of scrolling bounds to highlight current Nav link
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "portfolio", "services", "contact"];
      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }

      setShowScrollTop(window.scrollY > 800);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Set timeout for elegant cinematic loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      id="app-root"
      className="min-h-screen bg-warm-cream text-charcoal-dark font-sans relative antialiased selection:bg-terracotta selection:text-white"
    >
      {/* Dynamic Splash Cinematic Intro Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            id="cinematic-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-charcoal-dark z-100 flex flex-col items-center justify-center text-center px-6"
          >
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 rounded-full overflow-hidden border border-copper-gold/30 flex items-center justify-center mb-6"
              >
                <img
                  src={logo}
                  alt="Ibeawuchi Oluchi"
                  className="w-full h-full object-cover animate-pulse"
                />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, letterSpacing: "0.1em" }}
                animate={{ opacity: 1, letterSpacing: "0.15em" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-display font-light text-sm uppercase text-white tracking-widest"
              >
                IBEAWUCHI OLUCHI
              </motion.h2>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 64 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="h-[1px] bg-copper-gold/40 my-3"
              />

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="font-mono text-[9px] tracking-wider text-warm-cream uppercase"
              >
                Storytelling & Cinema
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Hub */}
      {!loading && (
        <motion.div
          id="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Global Sticky Capsule Navbar */}
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

          {/* Home Section */}
          <HomeSection onNavigate={handleNavigate} />

          {/* About Section */}
          <AboutSection />

          {/* Portfolio Section */}
          <PortfolioSection />

          {/* Services Section */}
          <ServicesSection />

          {/* Contact Section */}
          <ContactSection />

          {/* Dynamic Footer */}
          <footer
            id="main-footer"
            className="bg-charcoal-dark text-warm-cream border-t border-white/5 py-16"
          >
            <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 text-left">
              {/* Brand Col */}
              <div className="md:col-span-5 flex flex-col items-start">
                <div className="flex items-center gap-2 mb-4">
                  <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white text-charcoal-dark overflow-hidden">
                    <Sparkles className="w-4 h-4 text-terracotta" />
                  </div>
                  <span className="font-display font-semibold tracking-wider text-xs uppercase text-white">
                    IBEAWUCHI OLUCHI
                  </span>
                </div>
                <p className="font-sans text-xs text-warm-cream/60 leading-relaxed max-w-sm mb-6">
                  Digital Marketer, corporate storyteller, and content
                  strategist engineering high-performance brand narratives and
                  multi-channel digital ecosystems. Based in Abuja.
                </p>
                <div className="flex gap-4 text-warm-cream/65">
                  {/* WhatsApp */}
                  <a
                    href="http://wa.me/+2348145337672"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-terracotta transition-colors"
                    title="WhatsApp Chat"
                  >
                    <MessageCircle className="w-4 h-4" />{" "}
                    {/* Swap with MessageCircle if your icon pack doesn't have branded WhatsApp */}
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/ibeawuchi-oluchi-11a9a6309?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-terracotta transition-colors"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>

                  {/* TikTok */}
                  <a
                    href="https://tiktok.com/@iam_ivo0"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-terracotta transition-colors"
                    title="TikTok Feed"
                  >
                    <TikTok className="w-4 h-4" />
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:ibeawuchioluchi96@gmail.com"
                    className="hover:text-terracotta transition-colors"
                    title="Send an Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Navigation Cols */}
              <div className="md:col-span-3 flex flex-col items-start">
                <h5 className="font-mono text-[9px] uppercase tracking-widest text-copper-gold font-bold mb-4">
                  // Navigation Directory
                </h5>
                <ul className="space-y-2.5 font-display text-xs tracking-wider uppercase">
                  {["home", "about", "portfolio", "services", "contact"].map(
                    (sec) => (
                      <li key={sec}>
                        <button
                          onClick={() => handleNavigate(sec)}
                          className={`hover:text-terracotta transition-colors cursor-pointer ${
                            activeSection === sec
                              ? "text-terracotta font-medium"
                              : "text-warm-cream/70"
                          }`}
                        >
                          {sec}
                        </button>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              {/* Brand Statement / Manifesto */}
              <div className="md:col-span-4 flex flex-col items-start justify-between">
                <div>
                  <h5 className="font-mono text-[9px] uppercase tracking-widest text-copper-gold font-bold mb-4">
                    // Core Philosophy
                  </h5>
                  <p className="text-warm-cream/75 font-sans text-xs leading-relaxed max-w-sm">
                    Intersecting rigorous technical execution with fluid visual
                    aesthetics. Building digital spaces that are intentionally
                    structured, tactile, and engineered to endure.
                  </p>
                </div>

                <div className="pt-6 text-[9px] font-mono text-warm-cream/40 w-full border-t border-white/5 mt-6 flex justify-between items-center">
                  <div className="uppercase tracking-wider">
                    Available for Global Commissions
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </motion.div>
      )}

      {/* Floating Scroll Top Pin */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-charcoal-dark border border-copper-gold/25 hover:bg-terracotta text-warm-cream transition-all hover:-translate-y-1 shadow-xl cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
