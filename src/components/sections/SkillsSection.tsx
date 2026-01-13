import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Figma, 
  Palette, 
  Layout, 
  Lightbulb, 
  Users, 
  Clock,
  PenTool
} from "lucide-react";

const designSkills = [
  { name: "UI/UX Design", level: 90, description: "Wireframing & Prototyping" },
  { name: "Responsive Design", level: 85, description: "Web & Mobile" },
  { name: "Logo & Brand Identity", level: 88, description: "Visual Branding" },
  { name: "Typography & Color", level: 92, description: "Design Fundamentals" },
];

const tools = [
  { name: "Figma", icon: Figma, color: "bg-primary" },
  { name: "Photoshop", icon: PenTool, color: "bg-[hsl(200,70%,50%)]" },
  { name: "Illustrator", icon: Palette, color: "bg-[hsl(30,80%,50%)]" },
  { name: "Canva", icon: Layout, color: "bg-[hsl(200,80%,60%)]" },
];

const softSkills = [
  { name: "Creative Problem Solving", icon: Lightbulb },
  { name: "Teamwork", icon: Users },
  { name: "Time Management", icon: Clock },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-2">
              A blend of design expertise and creative tools to bring ideas to life
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Design Skills with Progress Bars */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 sm:space-y-6"
            >
              <h3 className="font-heading text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Design Skills</h3>
              {designSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="font-medium text-sm sm:text-base">{skill.name}</span>
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        — {skill.description}
                      </span>
                    </div>
                    <span className="text-primary font-semibold text-sm sm:text-base">{skill.level}%</span>
                  </div>
                  <div className="h-2 sm:h-3 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Tools & Soft Skills */}
            <div className="space-y-6 sm:space-y-8">
              {/* Tools */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h3 className="font-heading text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Tools</h3>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {tools.map((tool, index) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-gradient-card rounded-lg sm:rounded-xl p-3 sm:p-5 shadow-soft flex items-center gap-2 sm:gap-4 cursor-default"
                    >
                      <div className={`p-2 sm:p-3 rounded-lg ${tool.color}`}>
                        <tool.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                      </div>
                      <span className="font-medium text-sm sm:text-base">{tool.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Soft Skills */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h3 className="font-heading text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Soft Skills</h3>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {softSkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent text-accent-foreground"
                    >
                      <skill.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm font-medium">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
