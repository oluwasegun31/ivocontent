import React from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowRight, Video, Play, ExternalLink } from "lucide-react";

interface HomeSectionProps {
  onNavigate: (section: string) => void;
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  // Hardcoded or dynamically configured asset path from our generated image:
  const avatarPath = "/src/assets/images/creator_avatar_1780564977097.png";

  const stats = [
    { value: "4.8M+", label: "Subscribers & Followers" },
    { value: "185M+", label: "Total Lifetime Views" },
    { value: "12+", label: "International Awards" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen pt-32 pb-20 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Absolute Decorative Geometric Ambient Gradients */}
      <div className="absolute top-1/4 right-[-10%] w-[350px] h-[350px] bg-copper-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[-15%] w-[400px] h-[400px] bg-terracotta/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Intro Block (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-warm-sand border border-copper-gold/15 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-terracotta" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-charcoal-dark">
              Available for Selected Formats & Directing
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-charcoal-dark tracking-tight leading-none uppercase mb-6"
          >
            CREATING <br />
            <span className="font-semibold text-terracotta italic">CINEMATIC</span> <br />
            PERSPECTIVES.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-sm md:text-md text-charcoal-dark/70 leading-relaxed tracking-wide max-w-xl mb-8"
          >
            Hi, I’m <strong className="font-medium text-charcoal-dark">Aris Grey</strong>. I’m a premium digital storyteller, filmmaker, and graphic essayist. I build narrative loops, award-winning documentaries, and design layouts that transform standard concepts into highly aesthetic human-centered visual stories.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => onNavigate("portfolio")}
              className="px-6 py-3.5 bg-charcoal-dark text-warm-cream font-display text-xs tracking-widest uppercase hover:bg-terracotta rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer group shadow-sm"
            >
              Explore Creative Folio
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate("services")}
              className="px-6 py-3.5 border border-copper-gold/35 text-charcoal-dark font-display text-xs tracking-widest uppercase hover:bg-warm-sand rounded-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Creative Services
            </button>
          </motion.div>

          {/* Core Stats in Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-copper-gold/15 w-full max-w-lg"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-display text-2xl md:text-3xl font-bold text-charcoal-dark">
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-charcoal-dark/55 mt-1 leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Immersive Photo Frame (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          <div className="relative w-full max-w-xs md:max-w-md aspect-square rounded-2xl overflow-hidden p-[10px] bg-warm-sand border border-copper-gold/15 shadow-xl group">
            <div className="absolute inset-0 bg-gradient-to-tr from-terracotta/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Profile image with custom crosshairs/corners as marker of precision creative layout */}
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-warm-cream">
              <img
                src={avatarPath}
                alt="Aris Grey Portrait"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Grid overlay for aesthetic design feel */}
              <div className="absolute inset-0 pointer-events-none border border-warm-cream/15 m-4 rounded flex items-center justify-center">
                {/* Visual Frame Corners */}
                <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-warm-cream/50" />
                <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-warm-cream/50" />
                <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-warm-cream/50" />
                <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-warm-cream/50" />

                {/* Director viewfinder center mark */}
                <div className="w-1.5 h-1.5 rounded-full bg-terracotta opacity-85" />
              </div>
            </div>

            {/* Interactive Badge on Profile */}
            <div className="absolute -bottom-4 -right-4 bg-charcoal-dark border border-copper-gold/25 text-warm-cream font-mono text-[9px] tracking-widest uppercase p-3 rounded shadow-lg flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Directing in London & NYC
            </div>
          </div>
        </motion.div>
      </div>

      {/* Downward Scrolling Cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-60">
        <span className="font-mono text-[8px] tracking-widest uppercase text-charcoal-dark/50">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1.5px] h-8 bg-copper-gold/50 rounded"
        />
      </div>
    </section>
  );
}
