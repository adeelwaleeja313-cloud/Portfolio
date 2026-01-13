import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Layout, Smartphone, Brush, Award, Target, Zap } from "lucide-react";

const highlights = [
  { icon: Layout, label: "UI/UX Design", color: "text-primary" },
  { icon: Brush, label: "Graphic Design", color: "text-pink" },
  { icon: Smartphone, label: "Mobile & Web Apps", color: "text-mint" },
  { icon: Palette, label: "Branding", color: "text-lavender-light" },
];

const education = [
  { year: "2025–2029", degree: "Bachelor in Artificial Intelligence", institution: "University" },
  { year: "2023–2025", degree: "FSc (ICS)", institution: "College" },
  { year: "2021–2023", degree: "Matriculation", institution: "FBISE" },
];

const achievements = [
  { icon: Award, value: "20+", label: "Projects Done" },
  { icon: Target, value: "100%", label: "Client Satisfaction" },
  { icon: Zap, value: "Fast", label: "Delivery" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-10 sm:mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-2">
              Creative designer passionate about transforming ideas into beautiful digital experiences
            </p>
          </motion.div>

          {/* Achievement Stats - Mobile */}
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-3 gap-3 sm:hidden mb-8"
          >
            {achievements.map((item) => (
              <div key={item.label} className="bg-gradient-card rounded-xl p-4 shadow-soft text-center">
                <item.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-lg font-bold text-gradient">{item.value}</div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Bio Section */}
            <motion.div variants={itemVariants} className="space-y-4 sm:space-y-6">
              <div className="bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card">
                <h3 className="font-heading text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">Who I Am</h3>
                <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                  I'm Waleeja Adeel, a creative UI/UX & Graphic Designer based in Islamabad, Pakistan. 
                  With experience in designing mobile apps, websites, and branding materials, I bring 
                  ideas to life through thoughtful design.
                </p>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Skilled in Figma, Adobe Creative Suite, and Canva, I have a strong understanding of 
                  user-centered design, typography, and color theory. I'm also experienced in HR support 
                  and cross-functional collaboration.
                </p>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {highlights.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-card rounded-lg sm:rounded-xl p-3 sm:p-5 shadow-soft flex items-center gap-2 sm:gap-4 cursor-default"
                  >
                    <div className={`p-2 sm:p-3 rounded-lg bg-accent ${item.color}`}>
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="font-medium text-xs sm:text-sm">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div variants={itemVariants}>
              <div className="bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card">
                <h3 className="font-heading text-xl sm:text-2xl font-semibold mb-6 sm:mb-8">Education</h3>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-2.5 sm:left-3 top-2 bottom-2 w-0.5 bg-gradient-primary" />
                  
                  <div className="space-y-5 sm:space-y-8">
                    {education.map((edu, index) => (
                      <motion.div
                        key={edu.degree}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4 + index * 0.2 }}
                        className="relative pl-8 sm:pl-10"
                      >
                        {/* Timeline dot */}
                        <div className="absolute left-0 top-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-primary flex items-center justify-center">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary-foreground" />
                        </div>
                        
                        <div className="bg-accent/50 rounded-lg sm:rounded-xl p-3 sm:p-4">
                          <span className="text-xs sm:text-sm text-primary font-medium">{edu.year}</span>
                          <h4 className="font-semibold mt-1 text-sm sm:text-base">{edu.degree}</h4>
                          <p className="text-xs sm:text-sm text-muted-foreground">{edu.institution}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Achievement Stats - Desktop */}
              <motion.div 
                variants={itemVariants}
                className="hidden sm:grid grid-cols-3 gap-4 mt-6"
              >
                {achievements.map((item) => (
                  <motion.div 
                    key={item.label}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-gradient-card rounded-xl p-4 shadow-soft text-center cursor-default"
                  >
                    <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-xl font-bold text-gradient">{item.value}</div>
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
