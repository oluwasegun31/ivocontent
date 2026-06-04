import React from "react";
import { motion } from "motion/react";
import SectionHeader from "./SectionHeader";
import { Film, Compass, Feather, Award, Eye, Calendar, Sparkles } from "lucide-react";

export default function AboutSection() {
  const philosophies = [
    {
      icon: Film,
      title: "Cinematic Rigor",
      desc: "Every frame must support the narrative. I treat pacing, sound design, and color-grading as vital structural parameters, not decorative filters.",
    },
    {
      icon: Feather,
      title: "Graphic Essayist",
      desc: "Stories deserve depth. I pair high-end videography with deeply researched narratives, combining analytical writing with visual elegance.",
    },
    {
      icon: Compass,
      title: "True Audiences",
      desc: "Building communities over counting raw view-counts. Every project is crafted to foster true cultural appreciation and intellectual engagement.",
    },
  ];

  const milestones = [
    {
      year: "2024",
      title: "Winner: Best Visual Essay",
      institution: "International Digital Media Awards",
      description: "Recognized for 'The Geometry of Space', a full-scale digital philosophy documentary.",
    },
    {
      year: "2022",
      title: "Independent Studio Launch",
      institution: "Aris Grey Media House",
      description: "Bootstrapped a self-sustaining creative agency, securing direct sponsorship for cinematic releases.",
    },
    {
      year: "2020",
      title: "Director of Photography",
      institution: "Lumina Studios",
      description: "Directed high-end commercial campaigns and brand storytelling structures across Europe.",
    },
    {
      year: "2018",
      title: "Visual Journalism degree",
      institution: "Royal College of Art",
      description: "Published thesis on the cognitive impact of rapid visual edits vs. slow cinematic pacing.",
    },
  ];

  const gearList = [
    { category: "Capturing", items: ["ARRI Alexa Mini LF", "RED V-Raptor 8K", "Leica Summilux-C Primes"] },
    { category: "Editing & Grades", items: ["DaVinci Resolve Studio", "Dehancer Pro Film Emulation", "Premiere Pro"] },
    { category: "Sound Design", items: ["Sennheiser MKH416", "Universal Audio Apollo", "Abbey Road Suites"] },
  ];

  return (
    <section id="about" className="py-24 border-t border-copper-gold/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          index="01"
          title="Creative Philosophy & Story"
          subtitle="Combining mathematical design grids with cinematic pacing to engineer visual narratives that command absolute focus."
        />

        {/* Philosophy Cards Grid */}
        <div id="philosophies-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {philosophies.map((phil, idx) => (
            <div
              key={idx}
              className="p-8 rounded-lg bg-warm-sand/30 border border-copper-gold/10 hover:border-copper-gold/30 hover:bg-warm-sand/50 transition-all duration-300 flex flex-col items-start text-left group"
            >
              <div className="p-3 bg-charcoal-dark text-warm-cream rounded mb-6 group-hover:bg-terracotta transition-colors">
                <phil.icon className="w-5 h-5 text-copper-gold" />
              </div>
              <h3 className="font-display font-medium text-lg uppercase text-charcoal-dark mb-3">
                {phil.title}
              </h3>
              <p className="font-sans text-xs text-charcoal-dark/65 leading-relaxed">
                {phil.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Detailed Chronicle & Gear Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          {/* Timeline Chronicle (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <h4 className="font-display font-semibold tracking-wider text-xs uppercase text-copper-gold mb-8 flex items-center gap-2">
              <Award className="w-4 h-4 text-terracotta" />
              Milestones & Achievements
            </h4>

            <div className="relative border-l border-copper-gold/15 pl-6 ml-3 space-y-12">
              {milestones.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline bullet handle */}
                  <div className="absolute -left-9.5 top-1.5 w-7 h-7 rounded-full bg-warm-cream border border-copper-gold/40 flex items-center justify-center group-hover:bg-terracotta group-hover:border-terracotta transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-charcoal-dark group-hover:bg-warm-cream" />
                  </div>

                  <span className="font-mono text-xs font-semibold text-terracotta">
                    {item.year}
                  </span>
                  <h5 className="font-display font-medium text-md text-charcoal-dark uppercase mt-1">
                    {item.title}
                  </h5>
                  <h6 className="font-mono text-[9px] uppercase tracking-wider text-charcoal-dark/50 mb-2">
                    {item.institution}
                  </h6>
                  <p className="font-sans text-xs text-charcoal-dark/60 leading-relaxed max-w-lg">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Gear / Studio Rig (5 Cols) */}
          <div className="lg:col-span-5 p-8 rounded-xl bg-charcoal-dark text-warm-cream border border-copper-gold/10 relative overflow-hidden flex flex-col text-left">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Film className="w-32 h-32 text-copper-gold" />
            </div>

            <h4 className="font-display font-semibold tracking-wider text-xs uppercase text-copper-gold mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-terracotta animate-pulse" />
              THE CRUCIBLE Studio Setup
            </h4>

            <p className="font-sans text-xs text-warm-cream/70 leading-relaxed mb-6">
              Production value matters. Here is the highly calibrated physical & digital setup used to master documentaries and architectural layout postproduction.
            </p>

            <div className="space-y-6">
              {gearList.map((g, idx) => (
                <div key={idx} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-copper-gold block mb-2 font-semibold">
                    // {g.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((item, itemIdx) => (
                      <span
                        key={itemIdx}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] rounded-xs font-mono text-warm-cream/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick quotation block */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="font-display italic text-xs text-copper-gold tracking-wide leading-relaxed">
                "Our eye matches the spatial alignment. Beautiful storytelling happens when absolute visual discipline captures real human friction."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
