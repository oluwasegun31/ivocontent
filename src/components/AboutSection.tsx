import React from "react";
import { motion } from "motion/react";
import SectionHeader from "./SectionHeader";
import {
  Film,
  Compass,
  Feather,
  Award,
  Eye,
  Calendar,
  Sparkles,
  Users,
  Target,
  Mail,
  BarChart2,
} from "lucide-react";

export default function AboutSection() {
  const philosophies = [
    {
      icon: Users,
      title: "Social Media Management",
      desc: "Cultivating digital ecosystems through strategic orchestration. I align intentional scheduling with active community management to turn casual viewers into loyal brand advocates.",
    },
    {
      icon: Sparkles,
      title: "Content Creation",
      desc: "Crafting high-retention visual assets. From short-form reels to polished campaign graphics, I engineer multi-format content designed to cut through daily feed noise.",
    },
    {
      icon: Target,
      title: "Digital Marketing",
      desc: "Architecting hyper-targeted cross-channel funnels. I build scalable marketing frameworks engineered to capture market mindshare, generate high-intent leads, and unlock sustainable business growth.",
    },
    {
      icon: Feather,
      title: "SEO Content Writing",
      desc: "Writing at the intersection of algorithmic precision and human interest. I draft high-ranking copy and educational resources optimized for search discovery without sacrificing narrative depth.",
    },
    {
      icon: Mail,
      title: "Email & SMS Marketing",
      desc: "Engineering direct-to-consumer narrative loops. I design deliberate lifecycle workflows, newsletters, and SMS retention hooks that speak with absolute personal relevance.",
    },
    {
      icon: BarChart2,
      title: "Analytics & Reporting",
      desc: "Decoding consumer behavioral data into clear operational vectors. I perform granular campaign analysis and monitor key KPIs to ensure creative execution answers directly to ROI.",
    },
  ];

  const milestones = [
    {
      year: "YYYY",
      title: "Digital Marketer",
      institution: "SOUTECH",
      description:
        "Managed digital marketing activities and content creation across multiple industries. Designed promotional materials using Canva, developed SEO-focused campaigns, and coordinated email, SMS, and social media strategies to drive brand growth.",
    },
    {
      year: "YYYY",
      title: "Content Creator",
      institution: "PROMAD Infotech Foundation",
      description:
        "Created and edited engaging photo and video content showcasing the organization's workspaces. Produced visual promotional materials to enhance brand visibility and attract potential clients.",
    },
    {
      year: "YYYY",
      title: "Content Marketing & SEO Strategy",
      institution: "CLACACHI ENERGY SOLUTIONS",
      description:
        "Developed educational and SEO-focused web and blog content centered on renewable energy, solar technology, technical training, and sustainability awareness initiatives.",
    },
    {
      year: "YYYY",
      title: "Digital Content & Brand Promotion",
      institution: "CLACACHI AGROHUB SERVICES",
      description:
        "Supported online visibility and brand awareness efforts through the creation of educational materials, marketing graphics, and strategic audience engagement campaigns.",
    },
    {
      year: "YYYY",
      title: "Digital Content Strategist & Marketing Support",
      institution: "CIFSAD",
      description:
        "Contributed to digital content and marketing campaigns designed to increase continental awareness of tech empowerment, digital skills development, and youth initiatives across Africa.",
    },
  ];
  const gearList = [
    {
      category: "Content & Design",
      items: [
        "Canva Design",
        "Social Media Graphics",
        "Digital Flyers",
        "Promotional Materials",
        "Brand Visuals",
      ],
    },
    {
      category: "Marketing",
      items: [
        "Social Media Marketing",
        "Content Marketing",
        "Digital Advertising",
        "Email Marketing",
        "SMS Marketing",
      ],
    },
    {
      category: "Content Production",
      items: [
        "Short-form Videos",
        "Reels",
        "Behind-the-Scenes Content",
        "Script Writing",
        "Podcast Promotion",
      ],
    },
    {
      category: "Analytics",
      items: [
        "Campaign Reporting",
        "KPI Tracking",
        "Traffic Analysis",
        "Audience Insights",
        "Performance Optimization",
      ],
    },
  ];

  return (
    <section
      id="about"
      className="py-24 border-t border-copper-gold/10 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6">
        <SectionHeader
          index="01"
          title="Core Services and skills"
          subtitle="Combining mathematical design grids with cinematic pacing to engineer visual narratives that command absolute focus."
        />

        {/* Philosophy Cards Grid */}
        <div
          id="philosophies-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start relative">
          {/* Timeline Chronicle (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <h4 className="font-display font-semibold tracking-wider text-xs uppercase text-copper-gold mb-8 flex items-center gap-2">
              <Award className="w-4 h-4 text-terracotta" />
              Work Experience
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
          <div className="lg:col-span-5 p-8 rounded-xl bg-charcoal-dark text-warm-cream border border-copper-gold/10 overflow-hidden flex flex-col text-left lg:sticky relative lg:top-24 top-auto">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Film className="w-32 h-32 text-copper-gold" />
            </div>

            <h4 className="font-display font-semibold tracking-wider text-xs uppercase text-copper-gold mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-terracotta animate-pulse" />
              PROFESSIONAL SKILLSET
            </h4>

            <p className="font-sans text-xs text-warm-cream/70 leading-relaxed mb-6">
              Results matter. Here is the highly calibrated strategic & creative
              skill set used to master modern marketing, content production, and
              campaign analytics.
            </p>

            <div className="space-y-6">
              {gearList.map((g, idx) => (
                <div
                  key={idx}
                  className="border-b border-white/5 pb-4 last:border-0 last:pb-0"
                >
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
                "Our eye matches the spatial alignment. Beautiful storytelling
                happens when absolute visual discipline captures real human
                friction."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
