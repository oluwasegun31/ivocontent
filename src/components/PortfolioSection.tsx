import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import SectionHeader from "./SectionHeader";
import { Project } from "../types";
import { Heart, Eye, Filter, ExternalLink, X, Film, Sparkles, Trophy } from "lucide-react";

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Likes and views trackers saved in localStorage
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [views, setViews] = useState<Record<string, number>>({});
  const [userLiked, setUserLiked] = useState<Record<string, boolean>>({});

  const projects: Project[] = [
    {
      id: "architecture-silence",
      title: "The Architecture of Silence",
      category: "films",
      image: "/src/assets/images/project_documentary_1780564995025.png",
      client: "Cinema Guild Foundation",
      platforms: ["YouTube Primetime", "Vimeo Staff Picks", "Sundance Digital"],
      metrics: "1.4M Views, 85K Likes",
      description: "A slow-paced, deeply cinematic documentary film examining architectural structures tucked away in misty, quiet environments.",
      fullStory: "This visual essay took three months to shoot in isolated forests and mountain sanctuaries. By prioritizing slow pan shots and pure natural sound design, we challenged the modern digital ecosystem's obsession with 3-second attention structures. The piece went on to be featured by the Vimeo Staff and won 'Indie Essay of the Year'.",
      roles: ["Director of Photography", "Senior Colorist", "Writer"],
      date: "Nov 2024",
    },
    {
      id: "metron-posters",
      title: "Metron Minimalist Layouts",
      category: "design",
      image: "/src/assets/images/project_design_1780565011606.png",
      client: "Swiss Design Council",
      platforms: ["Behance Curated", "Form Magazine", "Physical Exhibition NYC"],
      metrics: "340K Views, 18K Likes",
      description: "A high-contrast graphic design system and theoretical poster series paying tribute to Swiss Grid Design and modern typography scales.",
      fullStory: "A exploration of absolute geometry. Designed entirely in physical format before digital transcription, this series is driven by exact proportions and asymmetric typography balances. Over 1,200 fine-art lithography prints were sold within the original week of launch, funding or prompting local design education scholarships.",
      roles: ["Principal Designer", "Typographer"],
      date: "Aug 2024",
    },
    {
      id: "ambient-loop-podcast",
      title: "The Ambient Loop: Sound Scapes",
      category: "audio",
      image: "/src/assets/images/project_audio_1780565027093.png",
      client: "Spotify Premium Originals",
      platforms: ["Spotify Featured Podcast", "Apple Podcast Chart (Top 10)", "Bandcamp"],
      metrics: "2.8M Listeners, 140K Subscribers",
      description: "An audio-first digital podcast Series synthesizing binaural soundscapes, modern synthesizer loops, and philosophical talks about focus.",
      fullStory: "In an era of hyper-stimulation, 'The Ambient Loop' was designed as acoustic medicine. We blended highly calibrated stereo fields with quiet philosophical essays on attention drift, spatial isolation, and human design. The project reached #3 on the Apple Podcast charts for Design & Creativity in late 2024.",
      roles: ["Host", "Sound Architect", "Producer"],
      date: "May 2024",
    },
    {
      id: "chronicles-glass",
      title: "Chronicles of Glass",
      category: "brands",
      image: "https://picsum.photos/seed/minimal-glass/1200/900",
      client: "Vitreous Optical Framing",
      platforms: ["Commercial Spot", "Instagram Ad Campaign", "Website Splash"],
      metrics: "4.5M Reach, +280% Brand Engagement",
      description: "A gorgeous, high-end commercial design film highlighting luxury lenses through glass reflections and architectural lighting angles.",
      fullStory: "This corporate campaign fused industrial design precision with poetic videography. Every scene leveraged physical glass prisms refraction angles, eliminating CGI entirely. It completely surpassed standard marketing CTR benchmarks and set a new visual standard for luxury eyewear branding.",
      roles: ["Director", "Creative Producer", "Set Designer"],
      date: "Feb 2024",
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
      // Simulate base numbers which look realistic as content creator stats
      const baseLikes = p.id === "architecture-silence" ? 852 : p.id === "metron-posters" ? 412 : p.id === "ambient-loop-podcast" ? 1104 : 673;
      const baseViews = p.id === "architecture-silence" ? 14201 : p.id === "metron-posters" ? 8290 : p.id === "ambient-loop-podcast" ? 28410 : 15720;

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
    { value: "all", label: "All Works" },
    { value: "films", label: "Films & Shorts" },
    { value: "design", label: "Graphic Design" },
    { value: "audio", label: "Audio & Podcasts" },
    { value: "brands", label: "Brand Campaigns" },
  ];

  const filteredProjects = selectedCategory === "all"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 border-t border-copper-gold/10 bg-warm-sand/20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          index="02"
          title="Curated Creative Works"
          subtitle="Explore interactive projects spanning independent visual essays, elite audio, pristine poster layouts, and luxury commercial direction."
        />

        {/* Category Filters Pill Box */}
        <div id="filter-wrapper" className="flex flex-wrap items-center gap-2 mb-12 border-b border-copper-gold/10 pb-6">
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
                    {project.category}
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
                      {project.title}
                    </span>
                    <span className="font-mono text-[9px] text-charcoal-dark/50 uppercase mt-0.5">
                      {project.date} • {project.client}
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
                      title={userLiked[project.id] ? "Unlike Project" : "Like Project"}
                    >
                      <Heart className={`w-3.5 h-3.5 transition-transform duration-300 ${userLiked[project.id] ? "fill-terracotta stroke-terracotta scale-110" : ""}`} />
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
                transition={{ duration: 0.4 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-warm-cream w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-copper-gold/25 relative text-left shadow-2xl"
              >
                {/* Close Button Pin */}
                <button
                  id="close-modal-button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-charcoal-dark hover:bg-terracotta text-warm-cream cursor-pointer border border-copper-gold/20 transition-all shadow-md"
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                {/* Hero Banner Image */}
                <div className="relative aspect-16/8 bg-charcoal-dark overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-cream to-transparent" />
                  <div className="absolute bottom-6 left-6 md:left-10 text-charcoal-dark/90">
                    <span className="font-mono text-[9px] bg-charcoal-dark text-warm-cream px-2 py-0.5 rounded uppercase tracking-widest font-semibold mr-2 border border-copper-gold/15">
                      {selectedProject.category}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-charcoal-dark/70 font-semibold">
                      Released {selectedProject.date}
                    </span>
                  </div>
                </div>

                {/* Detailed Narrative Section */}
                <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* Lefthand side (7 Cols) */}
                  <div className="lg:col-span-8 flex flex-col text-left">
                    <h5 className="font-mono text-[9px] uppercase tracking-widest text-terracotta font-semibold leading-none mb-1">
                      // {selectedProject.client}
                    </h5>
                    <h3 className="font-display font-semibold text-2xl md:text-3xl uppercase tracking-wide text-charcoal-dark mb-4">
                      {selectedProject.title}
                    </h3>
                    <p className="font-sans text-sm text-charcoal-dark/65 leading-relaxed mb-6 italic border-l border-copper-gold/30 pl-4 py-1">
                      {selectedProject.description}
                    </p>

                    <h4 className="font-display font-semibold tracking-wider text-xs uppercase text-charcoal-dark mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-terracotta" />
                      The Design Loop & Full Story
                    </h4>
                    <p className="font-sans text-xs md:text-sm text-charcoal-dark/70 leading-relaxed max-w-prose">
                      {selectedProject.fullStory}
                    </p>
                  </div>

                  {/* Righthand side Meta Block (4 Cols) */}
                  <div className="lg:col-span-4 p-6 rounded-lg bg-warm-sand/50 border border-copper-gold/15 flex flex-col text-left">
                    <h4 className="font-display text-[10px] uppercase tracking-wider text-charcoal-dark mb-4 border-b border-copper-gold/15 pb-2 font-bold flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5 text-terracotta" />
                      Project Meta Logs
                    </h4>

                    {/* Meta Parameters */}
                    <div className="space-y-4">
                      <div>
                        <span className="font-mono text-[8px] uppercase tracking-widest text-charcoal-dark/50 block">
                          Discipline Roles:
                        </span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedProject.roles.map((r, i) => (
                            <span key={i} className="px-2 py-0.5 bg-charcoal-dark text-warm-cream font-mono text-[8px] rounded uppercase">
                              {r}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-mono text-[8px] uppercase tracking-widest text-charcoal-dark/50 block">
                          Verified Outlets:
                        </span>
                        <ul className="list-disc pl-4 space-y-1 mt-1 text-charcoal-dark/80 font-sans text-xs">
                          {selectedProject.platforms.map((plat, i) => (
                            <li key={i}>{plat}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-mono text-[8px] uppercase tracking-widest text-charcoal-dark/50 block">
                          Lifetime Reach metrics:
                        </span>
                        <span className="text-xs font-semibold font-display text-terracotta">
                          {selectedProject.metrics}
                        </span>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-copper-gold/15 flex justify-between items-center text-charcoal-dark/50 font-mono text-[10px]">
                      <span>Views: {views[selectedProject.id] || "—"}</span>
                      <button
                        onClick={(e) => handleLike(e, selectedProject.id)}
                        className={`flex items-center gap-1 hover:text-terracotta font-bold transition-all ${
                          userLiked[selectedProject.id] ? "text-terracotta animate-bounce" : ""
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${userLiked[selectedProject.id] ? "fill-terracotta stroke-terracotta" : ""}`} />
                        Likes: {likes[selectedProject.id] || "—"}
                      </button>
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
