import React, { useState, useEffect, forwardRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  Sparkles,
  Instagram,
  Youtube,
  Twitter,
  Radio,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import logo from "../assets/images/IMG_0027.PNG";

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "portfolio", label: "Portfolio" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 pad-safe ${
          scrolled
            ? "py-3 bg-warm-cream/85 backdrop-blur-md shadow-xs border-b border-copper-gold/10"
            : "py-6 bg-transparent"
        }`}
      >
        <div
          id="nav-container"
          className="max-w-[1440px] mx-auto px-6 flex items-center justify-between"
        >
          {/* Logo / Brand Mark */}
          <button
            id="brand-logo"
            onClick={() => handleItemClick("home")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div
              id="logo-icon-container"
              className="relative flex items-center justify-center w-9 h-9 rounded-full text-warm-cream overflow-hidden"
            >
              <motion.div
                animate={{ rotate: scrolled ? 360 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <img
                  src={logo}
                  alt="Ibeawuchi Oluchi"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
            <div id="logo-text-wrapper" className="flex flex-col text-left">
              <span
                id="logo-title"
                className="font-display font-semibold tracking-wider text-xs uppercase text-charcoal-dark"
              >
                IBEAWUCHI OLUCHI
              </span>
              <span
                id="logo-subtitle"
                className="font-mono text-[9px] tracking-widest text-copper-gold uppercase leading-none"
              >
                Digital Strategist & Creator
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div
            id="desktop-nav"
            className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-warm-sand/50 border border-copper-gold/5"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleItemClick(item.id)}
                  className={`relative px-4 py-1.5 rounded-full font-display text-xs tracking-wider uppercase transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "text-warm-cream font-medium"
                      : "text-charcoal-dark/70 hover:text-charcoal-dark hover:bg-warm-sand"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-bg"
                      id="active-nav-indicator"
                      className="absolute inset-0 bg-charcoal-dark rounded-full -z-1"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Socials & Action Button */}
          <div
            id="nav-actions-wrapper"
            className="hidden md:flex items-center gap-4"
          >
            <div className="flex items-center gap-3 text-charcoal-dark/60">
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

            <button
              id="cta-nav-button"
              onClick={() => handleItemClick("contact")}
              className="px-5 py-2 font-display text-[10px] tracking-widest uppercase bg-charcoal-dark text-warm-cream hover:bg-terracotta rounded-xs transition-colors cursor-pointer"
            >
              Collaborate
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xs hover:bg-warm-sand text-charcoal-dark cursor-pointer transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-x-0 top-[60px] z-45 md:hidden bg-warm-cream border-b border-copper-gold/15 py-6 px-6 shadow-xl flex flex-col gap-6"
          >
            <div id="mobile-links-container" className="flex flex-col gap-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleItemClick(item.id)}
                    className={`py-2 text-left font-display text-sm tracking-widest uppercase transition-all flex items-center justify-between border-b border-copper-gold/5 ${
                      isActive
                        ? "text-terracotta font-medium translate-x-1"
                        : "text-charcoal-dark/70"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[9px] text-copper-gold/50">
                      0{navItems.indexOf(item) + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id="mobile-nav-footer"
              className="flex items-center justify-between pt-4 border-t border-copper-gold/10"
            >
              <div className="flex gap-4 text-charcoal-dark/60">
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
              <button
                id="cta-mobile-nav"
                onClick={() => handleItemClick("contact")}
                className="px-5 py-2.5 font-display text-[11px] tracking-widest uppercase bg-charcoal-dark text-warm-cream rounded-xs"
              >
                Collaborate
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export const TikTok = forwardRef<
  SVGSVGElement,
  React.ComponentPropsWithoutRef<"svg">
>(({ className, ...props }, ref) => {
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className={`lucide lucide-tiktok ${className || ""}`}
      {...props}
    >
      <path d="M9 12a4 4 0 1 0 4 4V2a5 5 0 0 0 5 5" />
    </svg>
  );
});

TikTok.displayName = "TikTok";
