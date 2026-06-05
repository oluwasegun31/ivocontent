import React, { useState } from "react";
import { motion } from "motion/react";
import SectionHeader from "./SectionHeader";
import { ServicePackage } from "../types";
import {
  Video,
  Edit3,
  Speech,
  Play,
  ArrowUpRight,
  Check,
  DollarSign,
  Calculator,
  HelpCircle,
} from "lucide-react";

export default function ServicesSection() {
  const customOptions = [
    {
      id: "directing",
      label: "Directing & Cine Shooting (ARRI Setup)",
      price: 4500,
      desc: "Ultra high-end production, pro light design, audio rigs.",
    },
    {
      id: "writing",
      label: "Creative Writing, Structure & Scripting",
      price: 1500,
      desc: "Aesthetic formatting, hooks optimization, literary essay structures.",
    },
    {
      id: "color",
      label: "DaVinci Resolve Color Grade & Film Emulation",
      price: 1200,
      desc: "Photochemical looks, Dehancer film profiles, color cohesion maps.",
    },
    {
      id: "sound",
      label: "Custom Sound Design & Acoustic Loops",
      price: 1000,
      desc: "Binaural soundscapes, customized scoring, Foley design, audio mastering.",
    },
    {
      id: "socials",
      label: "Multi-Platform Social Distribution Cuts",
      price: 800,
      desc: "Optimized aspect ratios (9:16, 4:5), pacing loops for TikTok/YT Shorts.",
    },
  ];

  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "directing",
    "writing",
    "color",
  ]);

  const toggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const calculatedTotal = customOptions
    .filter((opt) => selectedAddons.includes(opt.id))
    .reduce((sum, opt) => sum + opt.price, 0);

  const packages: ServicePackage[] = [
    {
      id: "narrative-spot",
      title: "Cinematic Narrative Spot",
      price: 8500,
      description:
        "Full production suite to translate your brand purpose into a breathtaking cinematic short documentary.",
      deliverables: [
        "1x 3-Minute Narrative Film",
        "2x 30s High-Performance Cutdowns",
        "Full Scripting & Production Sourcing",
        "Professional Sound & Resolve Grading",
      ],
      turnaround: "4 - 6 Weeks",
    },
    {
      id: "visual-philosophy",
      title: "Philosophy Essay & Research",
      price: 4200,
      description:
        "In-depth literary content creation. Perfect for newsletters or visual channel sponsorship integrations.",
      deliverables: [
        "Complete 3,000 Word Essay/Script",
        "Graphic & Typography Design System",
        "Storyboard Compilation",
        "1-on-1 Creative Direction Review",
      ],
      turnaround: "2 - 3 Weeks",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 border-t border-copper-gold/10 relative hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6">
        <SectionHeader
          index="03"
          title="Creative Packages & Consulting"
          subtitle="Engineered systems for luxury brands, independent platforms, and cinematic essay production campaigns."
        />

        {/* Standard Packages Row */}
        <div
          id="packages-container"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
        >
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              id={`pkg-box-${pkg.id}`}
              className="p-8 rounded-xl bg-warm-sand/40 border border-copper-gold/10 flex flex-col items-start justify-between text-left group hover:border-copper-gold/30 hover:bg-warm-sand/60 transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner decor indicating high class details */}
              <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-30">
                <div className="absolute top-0 right-0 w-4 h-[1px] bg-copper-gold" />
                <div className="absolute top-0 right-0 w-[1px] h-4 bg-copper-gold" />
              </div>

              <div className="w-full">
                <div className="flex justify-between items-start w-full mb-6">
                  <div>
                    <h4 className="font-display font-semibold text-lg text-charcoal-dark uppercase tracking-wide">
                      {pkg.title}
                    </h4>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-charcoal-dark/50 mt-1 block">
                      Estimated Turnaround: {pkg.turnaround}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-2xl font-bold text-terracotta leading-none">
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-charcoal-dark/50 block">
                      Starting Rate
                    </span>
                  </div>
                </div>

                <p className="font-sans text-xs text-charcoal-dark/65 leading-relaxed mb-8 border-b border-copper-gold/10 pb-6">
                  {pkg.description}
                </p>

                {/* Deliverables List */}
                <span className="font-mono text-[9px] uppercase tracking-widest text-copper-gold font-bold block mb-4">
                  // Package Deliverables
                </span>
                <ul className="space-y-3 w-full mb-8">
                  {pkg.deliverables.map((del, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2.5 font-sans text-xs text-charcoal-dark/75"
                    >
                      <div className="p-0.5 bg-charcoal-dark text-warm-cream rounded-xs flex items-center justify-center">
                        <Check className="w-3 h-3 text-copper-gold" />
                      </div>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="w-full py-3 border border-charcoal-dark text-charcoal-dark hover:bg-charcoal-dark hover:text-warm-cream rounded-xs font-display text-[10px] tracking-widest uppercase transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                Inquire For This Package
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Dynamic Estimated Cost Calculator */}
        <div
          id="quote-calculator"
          className="p-8 rounded-xl bg-charcoal-dark text-warm-cream border border-copper-gold/15 relative overflow-hidden"
        >
          {/* Decorative scanner lines for cinematic theme */}
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
            <Calculator className="w-32 h-32 text-copper-gold" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* LHS Choices (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col text-left">
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="w-4 h-4 text-terracotta" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-copper-gold font-semibold">
                  Aesthetic Fee Simulator
                </span>
              </div>
              <h4 className="font-display text-xl sm:text-2xl font-light tracking-tight uppercase text-white mb-4">
                Tailor Your Storytelling Suite
              </h4>
              <p className="font-sans text-xs text-warm-cream/70 leading-relaxed mb-8">
                Select custom artistic procedures below to dynamically calibrate
                a project scope quote matching Aris Grey's technical standards.
              </p>

              {/* Checkbox Matrix */}
              <div className="space-y-3">
                {customOptions.map((opt) => {
                  const isChecked = selectedAddons.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleAddon(opt.id)}
                      className={`w-full p-4 rounded-lg bg-white/5 border text-left flex gap-4 items-start cursor-pointer transition-all duration-300 ${
                        isChecked
                          ? "border-terracotta bg-white/10 shadow-xs"
                          : "border-white/10 hover:border-white/20 hover:bg-white/8"
                      }`}
                    >
                      {/* Check square */}
                      <div
                        className={`mt-0.5 p-0.5 rounded-xs flex items-center justify-center border w-4 h-4 transition-all duration-300 ${
                          isChecked
                            ? "bg-terracotta border-terracotta text-white"
                            : "border-white/25 text-transparent"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 static-color" />
                      </div>

                      <div className="flex-1 flex justify-between gap-4">
                        <div>
                          <span className="font-display text-xs font-semibold text-white block uppercase tracking-wide">
                            {opt.label}
                          </span>
                          <span className="font-sans text-[10px] text-warm-cream/60 leading-tight block mt-1">
                            {opt.desc}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-bold text-copper-gold whitespace-nowrap">
                          +${opt.price.toLocaleString()}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RHS Summary Box (5 Cols) */}
            <div className="lg:col-span-5 p-8 rounded-lg bg-white/5 border border-white/10 relative flex flex-col items-center justify-center text-center">
              <span className="font-mono text-[10px] uppercase tracking-widest text-copper-gold font-bold mb-2">
                ESTIMATED CREATIVE BUDGET
              </span>

              {/* Animated/Formatted Counter Display */}
              <div className="flex items-start justify-center gap-1 my-4">
                <DollarSign className="w-5 h-5 text-terracotta mt-2" />
                <span className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white leading-none">
                  {calculatedTotal.toLocaleString()}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-copper-gold/70 mt-4 uppercase">
                  USD
                </span>
              </div>

              {/* Meta indicators */}
              <div className="space-y-2 mb-8 bg-charcoal-soft/80 p-4 border border-white/5 rounded w-full flex flex-col items-start text-left">
                <div className="flex justify-between w-full font-mono text-[9px] text-warm-cream/55">
                  <span>Selected artistic items:</span>
                  <span className="text-white font-bold">
                    {selectedAddons.length} Components
                  </span>
                </div>
                <div className="flex justify-between w-full font-mono text-[9px] text-warm-cream/55">
                  <span>Project Level Grade:</span>
                  <span className="text-terracotta font-bold uppercase">
                    {calculatedTotal > 8000
                      ? "Cinematic Grand"
                      : calculatedTotal > 4000
                        ? "Studio Premium"
                        : "Aesthetic Basic"}
                  </span>
                </div>
              </div>

              <a
                href="#contact"
                className="w-full py-4 bg-terracotta hover:bg-white hover:text-charcoal-dark text-warm-cream uppercase font-display text-[11px] tracking-widest text-center rounded-xs transition-colors cursor-pointer block font-semibold"
              >
                Lock Budget & Request Pitch
              </a>

              <span className="font-sans text-[9px] text-warm-cream/45 mt-4 leading-normal max-w-xs block text-center">
                *Quotes represent initial setup rates. Distribution channels and
                licensing metrics are assessed during direct consultation.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
