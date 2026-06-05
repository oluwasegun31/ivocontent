import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Eye, Heart, ExternalLink, X } from "lucide-react";

// Mock SectionHeader component if not already imported
function SectionHeader({
  index,
  title,
  subtitle,
}: {
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
}) {
  return (
    <div className="mb-16 text-left">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-mono text-xs text-terracotta tracking-widest">
          {index}
          {" //"}
        </span>
        <h2 className="font-display text-2xl md:text-4xl font-bold uppercase tracking-wide text-charcoal-dark">
          {title}
        </h2>
      </div>
      <p className="font-sans text-sm md:text-base text-charcoal-dark/70 max-w-3xl leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  client: string;
  platforms: string[];
  metrics: string;
  description: string;
  fullStory: string;
  roles: string[];
  date: string;
}

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Likes and views trackers saved in localStorage
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [views, setViews] = useState<Record<string, number>>({});
  const [userLiked, setUserLiked] = useState<Record<string, boolean>>({});

  const projects: Project[] = [
    {
      id: "clacachi-energy",
      title: "Content Marketing & SEO Strategy",
      category: "seo-content",
      image: "https://picsum.photos/seed/solar-energy/1200/900",
      client: "Clacachi Energy Solutions",
      platforms: ["SEO Blogs", "Website UI", "Social Channels"],
      metrics: "Ranked Top Keywords for Solar Tech",
      description:
        "Created educational and SEO-focused content architectures centered on renewable energy, solar technology, and sustainability initiatives.",
      fullStory:
        "Led the comprehensive development of multi-channel educational campaigns designed to drive clean energy awareness. Authored search-optimized corporate blog content, structured technical training briefs, and configured social layouts that effectively demystified solar integration frameworks for local consumers.",
      roles: ["SEO Writer", "Content Marketer"],
      date: "2024",
    },
    {
      id: "clacachi-agrohub",
      title: "Digital Content & Brand Promotion",
      category: "social-media",
      image: "https://picsum.photos/seed/agriculture/1200/900",
      client: "Clacachi Agrohub Services",
      platforms: ["Instagram", "Facebook", "Marketing Assets"],
      metrics: "+38% Organic Reach Optimization",
      description:
        "Elevated brand visibility efforts through clear educational agricultural copy, outreach campaigns, and dynamic marketing collaterals.",
      fullStory:
        "Engineered community-first promotion structures to expand Agrohub's digital footprint. Responsibilities covered designing native social calendars, formatting educational pieces around food security, and deploying audience engagement tracks that built long-term brand trust.",
      roles: ["Brand Strategist", "Social Producer"],
      date: "2024",
    },
    {
      id: "cifsad-tech",
      title: "Digital Strategy & Empowering Communities",
      category: "digital-strategy",
      image: "https://picsum.photos/seed/tech-community/1200/900",
      client: "CIFSAD",
      platforms: ["WordPress Blogs", "LinkedIn Ecosystem", "Brand Assets"],
      metrics: "Cross-Platform Narrative Uplift",
      description:
        "Designed comprehensive copy layouts and storytelling systems to amplify youth tech education and digital skills implementation across Africa.",
      fullStory:
        "Contributed high-impact messaging strategies explicitly focused on youth empowerment, digital adaptation pipelines, and technical training accessibility. Authored deep SEO blog content, aligned the website's mission-critical core pillars, and launched strategic outreach tracks detailing regional transformation milestones.\n\nSkills Applied: Copywriting, Audience Engagement, Digital Storytelling, Brand Communication.",
      roles: ["Digital Content Strategist", "Copywriter"],
      date: "2025",
    },
    {
      id: "soutech-marketing",
      title: "Multi-Brand Digital Marketing Operations",
      category: "digital-strategy",
      image: "https://picsum.photos/seed/marketing-crm/1200/900",
      client: "SOUTECH",
      platforms: ["Canva", "CRM Funnels", "Email/SMS", "Meta Ads"],
      metrics: "Optimized Conversion & Traffic Tracking",
      description:
        "Managed complex marketing operations, combining visual asset design in Canva, short-form video creation, social pipeline scheduling, and clear data analytics.",
      fullStory:
        "Oversaw daily execution vectors across fashion, green tech, agritech, and education fields. Designed functional promotional flyers, deployed short-form multimedia, structured strict content schedules, and automated email/SMS outreach funnels. Carefully evaluated live traffic patterns and analytics loops to tune core engagement metrics and maximize ROI.\n\nCore Platforms Used: Canva, WordPress, Excel Analytics, Facebook, Instagram, LinkedIn.",
      roles: ["Digital Marketing Manager", "Graphic Designer"],
      date: "2025",
    },
  ];

  // Initialize and load likes/views from localStorage
  useEffect(() => {
    const storedLikes = localStorage.getItem("portfolio_likes");
    const storedViews = localStorage.getItem("portfolio_views");
    const storedUserLiked = localStorage.getItem("portfolio_user_liked");

    const initialLikes: Record<string, number> = {};
    const initialViews: Record<string, number> = {};

    projects.forEach((p) => {
      const baseLikes =
        p.id === "clacachi-energy"
          ? 412
          : p.id === "clacachi-agrohub"
            ? 285
            : p.id === "cifsad-tech"
              ? 694
              : 820;
      const baseViews =
        p.id === "clacachi-energy"
          ? 3420
          : p.id === "clacachi-agrohub"
            ? 2190
            : p.id === "cifsad-tech"
              ? 5840
              : 7120;

      initialLikes[p.id] = baseLikes;
      initialViews[p.id] = baseViews;
    });

    if (storedLikes) {
      setLikes(JSON.parse(storedLikes));
    } else {
      localStorage.setItem("portfolio_likes", JSON.stringify(initialLikes));
      setLikes(initialLikes);
    }

    if (storedViews) {
      setViews(JSON.parse(storedViews));
    } else {
      localStorage.setItem("portfolio_views", JSON.stringify(initialViews));
      setViews(initialViews);
    }

    if (storedUserLiked) {
      setUserLiked(JSON.parse(storedUserLiked));
    }
  }, []);

  const triggerView = (project: Project) => {
    const projectViews = { ...views };
    projectViews[project.id] = (projectViews[project.id] || 0) + 1;
    setViews(projectViews);
    localStorage.setItem("portfolio_views", JSON.stringify(projectViews));
    setSelectedProject(project);
  };

  const handleLike = (e: React.MouseEvent, projectId: string) => {
    e.stopPropagation();

    const currentLiked = userLiked[projectId] || false;
    const projectLikes = { ...likes };
    const nextUserLiked = { ...userLiked };

    if (currentLiked) {
      projectLikes[projectId] = Math.max(0, (projectLikes[projectId] || 0) - 1);
      nextUserLiked[projectId] = false;
    } else {
      projectLikes[projectId] = (projectLikes[projectId] || 0) + 1;
      nextUserLiked[projectId] = true;
    }

    setLikes(projectLikes);
    setUserLiked(nextUserLiked);
    localStorage.setItem("portfolio_likes", JSON.stringify(projectLikes));
    localStorage.setItem("portfolio_user_liked", JSON.stringify(nextUserLiked));
  };

  const categories = [
    { value: "all", label: "All Projects" },
    { value: "seo-content", label: "SEO & Content Writing" },
    { value: "social-media", label: "Social & Brand Campaigns" },
    { value: "digital-strategy", label: "Digital Strategy & Marketing" },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="py-24 border-t border-copper-gold/10 bg-warm-sand/20 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6">
        <SectionHeader
          index="02"
          title="Featured Projects & Case Studies"
          subtitle="Explore selected works across search optimization, multi-channel performance marketing, corporate content strategy, and multi-sector brand development."
        />

        {/* Category Filters Pill Box */}
        <div
          id="filter-wrapper"
          className="flex flex-wrap items-center gap-2 mb-12 border-b border-copper-gold/10 pb-6"
        >
          <div className="flex items-center gap-2 text-charcoal-dark/50 mr-2 font-mono text-[10px] uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            Filter Discipline:
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                id={`filter-pill-${cat.value}`}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-1.5 rounded-full font-display text-[10px] tracking-widest uppercase transition-all cursor-pointer ${
                  selectedCategory === cat.value
                    ? "bg-charcoal-dark text-warm-cream"
                    : "bg-warm-sand text-charcoal-dark/70 hover:text-charcoal-dark hover:bg-copper-gold/15"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid Layout */}
        <motion.div
          id="portfolio-items-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                onClick={() => triggerView(project)}
                className="group relative cursor-pointer bg-warm-sand/50 border border-copper-gold/10 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300"
              >
                {/* Visual Media Wrapper */}
                <div className="aspect-16/10 overflow-hidden relative bg-warm-cream">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  {/* Gradient bottom fog */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-charcoal-dark/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Top-Right Category Pill */}
                  <div className="absolute top-4 right-4 bg-warm-cream/90 backdrop-blur-xs font-mono text-[8px] font-semibold text-terracotta tracking-widest uppercase px-2 py-1 rounded border border-copper-gold/15">
                    {project.category.replace("-", " ")}
                  </div>

                  {/* Project Summary Slide-Up Overlay on Desktop Hover */}
                  <div className="absolute inset-x-0 bottom-0 p-6 text-warm-cream translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-start text-left">
                    <span className="font-mono text-[9px] text-copper-gold tracking-widest uppercase mb-1 font-semibold">
                      Client: {project.client}
                    </span>
                    <h4 className="font-display font-medium text-lg text-white mb-2 uppercase tracking-wide">
                      {project.title}
                    </h4>
                    <p className="font-sans text-xs text-warm-cream/70 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer details container */}
                <div className="p-5 flex items-center justify-between border-t border-copper-gold/10">
                  <div className="flex flex-col text-left">
                    <span className="font-display font-medium text-xs uppercase text-charcoal-dark tracking-wide group-hover:text-terracotta transition-colors">
                      {project.client}
                    </span>
                    <span className="font-mono text-[9px] text-charcoal-dark/50 uppercase mt-0.5">
                      {project.date} • {project.title}
                    </span>
                  </div>

                  {/* Stats Block (Interactions) */}
                  <div className="flex items-center gap-4 text-charcoal-dark/50">
                    <span className="flex items-center gap-1 font-mono text-[10px]">
                      <Eye className="w-3.5 h-3.5" />
                      {views[project.id]?.toLocaleString() || "—"}
                    </span>
                    <button
                      onClick={(e) => handleLike(e, project.id)}
                      className={`flex items-center gap-1 font-mono text-[10px] hover:text-terracotta cursor-pointer transition-colors ${
                        userLiked[project.id] ? "text-terracotta" : ""
                      }`}
                      title={
                        userLiked[project.id]
                          ? "Unlike Project"
                          : "Like Project"
                      }
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          userLiked[project.id]
                            ? "fill-terracotta stroke-terracotta scale-110"
                            : ""
                        }`}
                      />
                      {likes[project.id]?.toLocaleString() || "—"}
                    </button>
                    <div className="p-1 px-2 rounded-xs bg-warm-sand hover:bg-copper-gold/20 text-charcoal-dark">
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div
              id="project-detail-modal"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-charcoal-dark/70 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-warm-cream max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl relative border border-copper-gold/10 text-charcoal-dark max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Visual Media Header */}
                <div className="aspect-16/9 relative overflow-hidden bg-charcoal-dark">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 bg-charcoal-dark/60 text-white hover:bg-charcoal-dark p-2 rounded-full transition-colors backdrop-blur-xs cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Modal Internal Content Area */}
                <div className="p-6 md:p-8 overflow-y-auto space-y-5 flex-1 text-left">
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-copper-gold/10 pb-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-terracotta tracking-widest block mb-1">
                        Client Case Study // {selectedProject.date}
                      </span>
                      <h3 className="font-display font-bold text-xl md:text-2xl uppercase tracking-wide">
                        {selectedProject.client}
                      </h3>
                    </div>
                    <span className="bg-charcoal-dark text-warm-cream font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-sm">
                      {selectedProject.category.replace("-", " ")}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-charcoal-dark/40 uppercase block">
                      Core Discipline
                    </span>
                    <p className="font-sans text-sm font-medium text-charcoal-dark/90 leading-relaxed">
                      {selectedProject.title}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-display text-xs uppercase tracking-wider font-semibold text-charcoal-dark/70">
                      Overview & Methodology
                    </h5>
                    <p className="font-sans text-xs text-charcoal-dark/70 leading-relaxed whitespace-pre-line">
                      {selectedProject.fullStory}
                    </p>
                  </div>

                  {/* Operational Metrics Block */}
                  <div className="bg-warm-sand/40 p-4 rounded-lg border border-copper-gold/10">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-terracotta block mb-1">
                      Impact Highlight
                    </span>
                    <p className="font-display text-sm font-semibold uppercase tracking-wide text-charcoal-dark">
                      {selectedProject.metrics}
                    </p>
                  </div>

                  {/* Taxonomy Tags Mapping */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <h5 className="font-display text-xs uppercase tracking-wider font-semibold text-charcoal-dark/70 mb-2">
                        Responsibilities
                      </h5>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.roles.map((role) => (
                          <span
                            key={role}
                            className="bg-warm-sand text-charcoal-dark font-sans text-[10px] px-2.5 py-1 rounded-sm border border-copper-gold/5"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="font-display text-xs uppercase tracking-wider font-semibold text-charcoal-dark/70 mb-2">
                        Channels & Core Outputs
                      </h5>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.platforms.map((plat) => (
                          <span
                            key={plat}
                            className="bg-charcoal-dark/5 text-charcoal-dark font-mono text-[9px] px-2.5 py-1 rounded-sm"
                          >
                            {plat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
