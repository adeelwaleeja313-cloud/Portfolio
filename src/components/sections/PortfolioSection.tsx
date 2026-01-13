import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Smartphone, Globe, X, Play, Filter, Calendar, Palette, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All", "Mobile Apps", "Web Design", "Branding"];

const projects = [
  {
    id: 1,
    title: "OBD2 Car Scanner & Diagnostics",
    description: "Comprehensive car diagnostic app with real-time data monitoring, error code reading, and vehicle health analysis. Features include live sensor data, fault code interpretation, and maintenance reminders.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=600&h=400&fit=crop",
    link: "https://play.google.com/store/apps/details?id=com.obd2.carscanner",
    featured: true,
    tools: ["Figma", "Adobe XD", "Illustrator"],
    year: "2024",
  },
  {
    id: 2,
    title: "OBD2 Scanner Pro (BT & WiFi)",
    description: "Professional-grade car scanner supporting Bluetooth and WiFi connections. Advanced diagnostics with multi-protocol support, real-time graphing, and comprehensive vehicle reports.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
    link: "https://play.google.com/store/apps/details?id=com.obd2.scannerpro",
    tools: ["Figma", "Protopie"],
    year: "2024",
  },
  {
    id: 3,
    title: "Live GPS Land Area Calculator",
    description: "Precise land measurement tool using GPS for accurate area calculations. Perfect for farmers, surveyors, and real estate professionals. Supports multiple measurement units and export options.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop",
    link: "https://play.google.com/store/apps/details?id=com.gps.landarea",
    tools: ["Figma", "Adobe XD"],
    year: "2023",
  },
  {
    id: 4,
    title: "GPS Area Calculator Live Maps",
    description: "Interactive map-based area calculation with live GPS tracking. Features polygon drawing, distance measurement, and area calculations with satellite and terrain views.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    link: "https://play.google.com/store/apps/details?id=com.gps.areacalculator",
    tools: ["Figma", "Sketch"],
    year: "2023",
  },
  {
    id: 5,
    title: "Live Satellite View & GPS Maps",
    description: "High-resolution satellite imagery with GPS navigation features. Explore the world with real-time location tracking, street view, and offline map capabilities.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=400&fit=crop",
    link: "https://play.google.com/store/apps/details?id=com.satellite.gpsmaps",
    featured: true,
    tools: ["Figma", "After Effects"],
    year: "2024",
  },
  {
    id: 6,
    title: "3D Satellite Maps: Earth View",
    description: "Immersive 3D earth visualization with detailed satellite mapping. Experience stunning globe views, 3D terrain, and interactive exploration of landmarks worldwide.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    link: "https://play.google.com/store/apps/details?id=com.satellite.earthview",
    tools: ["Figma", "Blender"],
    year: "2023",
  },
  {
    id: 7,
    title: "AI Grammar Assistant",
    description: "Intelligent writing assistant powered by AI for grammar and style improvements. Features real-time corrections, tone analysis, vocabulary suggestions, and plagiarism checking.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    link: "https://play.google.com/store/apps/details?id=com.ai.grammar",
    tools: ["Figma", "Principle"],
    year: "2024",
  },
  {
    id: 8,
    title: "Perfume E-Commerce Website",
    description: "Elegant e-commerce platform design for a luxury perfume brand. Features sophisticated product showcases, smooth animations, personalized recommendations, and seamless checkout experience.",
    category: "Web Design",
    platform: "Web",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=400&fit=crop",
    link: "https://www.figma.com/community",
    featured: true,
    tools: ["Figma", "Webflow", "After Effects"],
    year: "2024",
  },
  {
    id: 9,
    title: "Fitness Tracking Dashboard",
    description: "Modern fitness dashboard with real-time workout tracking, progress visualization, and personalized training plans. Clean data visualization with intuitive navigation.",
    category: "Web Design",
    platform: "Web",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    link: "https://www.figma.com/community",
    tools: ["Figma", "Framer"],
    year: "2024",
  },
  {
    id: 10,
    title: "Restaurant Booking App",
    description: "Seamless restaurant discovery and booking app with interactive menus, table reservations, and real-time availability. Features include reviews, photo galleries, and loyalty rewards.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    link: "https://play.google.com/store",
    tools: ["Figma", "Adobe XD"],
    year: "2023",
  },
  {
    id: 11,
    title: "Crypto Trading Platform",
    description: "Professional cryptocurrency trading interface with real-time charts, portfolio management, and secure wallet integration. Dark theme optimized for extended trading sessions.",
    category: "Web Design",
    platform: "Web",
    image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=600&h=400&fit=crop",
    link: "https://www.figma.com/community",
    featured: true,
    tools: ["Figma", "Principle", "After Effects"],
    year: "2024",
  },
  {
    id: 12,
    title: "Organic Food Brand Identity",
    description: "Complete brand identity for an organic food startup including logo, packaging, stationery, and brand guidelines. Nature-inspired design language with sustainable messaging.",
    category: "Branding",
    platform: "Brand",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop",
    link: "https://www.behance.net",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    year: "2023",
  },
  {
    id: 13,
    title: "Tech Startup Branding",
    description: "Modern tech startup brand identity with futuristic logo, vibrant color palette, and comprehensive style guide. Includes social media templates and presentation decks.",
    category: "Branding",
    platform: "Brand",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
    link: "https://www.behance.net",
    featured: true,
    tools: ["Illustrator", "Figma", "After Effects"],
    year: "2024",
  },
  {
    id: 14,
    title: "Healthcare App UI/UX",
    description: "Patient-centric healthcare app design with appointment booking, telemedicine features, and health record management. Accessibility-focused with calming color schemes.",
    category: "Mobile Apps",
    platform: "Android",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    link: "https://play.google.com/store",
    tools: ["Figma", "Protopie"],
    year: "2024",
  },
  {
    id: 15,
    title: "Coffee Shop Brand & Menu",
    description: "Artisanal coffee shop branding with handcrafted logo, rustic packaging design, and beautiful menu layouts. Warm, inviting aesthetic with vintage typography.",
    category: "Branding",
    platform: "Brand",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop",
    link: "https://www.behance.net",
    tools: ["Illustrator", "Photoshop"],
    year: "2023",
  },
  {
    id: 16,
    title: "Real Estate Listing Platform",
    description: "Property listing website with advanced search filters, virtual tour integration, and agent profiles. Clean, trust-building design optimized for conversions.",
    category: "Web Design",
    platform: "Web",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
    link: "https://www.figma.com/community",
    tools: ["Figma", "Webflow"],
    year: "2024",
  },
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              My <span className="text-gradient">Portfolio</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-2">
              A showcase of my design work across mobile apps, web design, and branding
            </p>
          </motion.div>

          {/* Category Filters - Mobile Toggle */}
          <div className="sm:hidden mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-card text-foreground font-medium text-sm mx-auto"
            >
              <Filter className="w-4 h-4" />
              Filter: {activeCategory}
            </button>
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-wrap justify-center gap-2 mt-4"
                >
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setActiveCategory(category);
                        setShowFilters(false);
                      }}
                      className={`px-4 py-1.5 rounded-full font-medium text-xs transition-all duration-300 ${
                        activeCategory === category
                          ? "bg-gradient-primary text-primary-foreground shadow-card"
                          : "bg-card text-foreground hover:bg-accent"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Category Filters - Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden sm:flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-gradient-primary text-primary-foreground shadow-card"
                    : "bg-card text-foreground hover:bg-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Project Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: 0.05 * index }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer"
                >
                  <div className="bg-gradient-card rounded-xl sm:rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300">
                    {/* Image */}
                    <div className="relative h-40 sm:h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Platform badge */}
                      <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                        <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-card/90 text-[10px] sm:text-xs font-medium">
                          {project.platform === "Android" ? (
                            <Smartphone className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          ) : project.platform === "Brand" ? (
                            <Palette className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          ) : (
                            <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          )}
                          {project.platform === "Brand" ? "Branding" : project.platform}
                        </span>
                      </div>

                      {/* Featured badge */}
                      {project.featured && (
                        <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                          <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gradient-primary text-primary-foreground text-[10px] sm:text-xs font-medium">
                            Featured
                          </span>
                        </div>
                      )}

                      {/* Hover overlay with icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="p-2 sm:p-3 rounded-full bg-primary-foreground/90">
                          <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-6">
                      <h3 className="font-heading text-sm sm:text-lg font-semibold mb-1.5 sm:mb-2 group-hover:text-primary transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-card rounded-xl sm:rounded-2xl max-w-lg sm:max-w-2xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-auto shadow-hover"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-48 sm:h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-3 sm:top-4 right-3 sm:right-4 p-1.5 sm:p-2 rounded-full bg-card/90 hover:bg-card transition-colors"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-accent text-accent-foreground text-xs sm:text-sm">
                    {selectedProject.platform === "Android" ? (
                      <Smartphone className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    ) : selectedProject.platform === "Brand" ? (
                      <Palette className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    ) : (
                      <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    )}
                    {selectedProject.platform === "Brand" ? "Branding" : selectedProject.platform}
                  </span>
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {selectedProject.category}
                  </span>
                  {selectedProject.year && (
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {selectedProject.year}
                    </span>
                  )}
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  {selectedProject.title}
                </h3>
                <p className="text-muted-foreground mb-4 sm:mb-5 text-sm sm:text-base">
                  {selectedProject.description}
                </p>
                
                {/* Tools Used */}
                {selectedProject.tools && selectedProject.tools.length > 0 && (
                  <div className="mb-5 sm:mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Layers className="w-4 h-4 text-primary" />
                      <span className="text-xs sm:text-sm font-medium">Tools Used</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 sm:px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <Button variant="gradient" className="w-full sm:w-auto" asChild>
                  <a href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                    {selectedProject.platform === "Android" ? (
                      <>
                        <Play className="w-4 h-4 mr-2" /> View on Play Store
                      </>
                    ) : selectedProject.platform === "Brand" ? (
                      <>
                        <ExternalLink className="w-4 h-4 mr-2" /> View on Behance
                      </>
                    ) : (
                      <>
                        <ExternalLink className="w-4 h-4 mr-2" /> View Design
                      </>
                    )}
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
