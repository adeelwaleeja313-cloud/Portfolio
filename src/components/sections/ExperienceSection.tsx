import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Users, Calendar } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "UI/UX Designer",
    company: "Parity Zone",
    period: "2024 – 2025",
    description: [
      "Designed mobile apps & responsive websites",
      "Created wireframes, prototypes, and visuals",
      "Branding & social media creatives",
      "Collaborated with developers",
    ],
    icon: Briefcase,
    color: "bg-primary",
  },
  {
    id: 2,
    role: "HR Assistant",
    company: "Parity Zone",
    period: "2024 – 2025",
    description: [
      "Recruitment & onboarding support",
      "Interview coordination",
      "HR documentation & records",
    ],
    icon: Users,
    color: "bg-mint",
  },
];

const languages = ["English", "Urdu", "Hindko"];
const interests = ["Painting", "Designing", "Watching Movies", "Research & Learning"];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 bg-background" ref={ref}>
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
              Work <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-2">
              My professional journey and the roles that shaped my design career
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-8 sm:mb-12 md:mb-16 ${
                  index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%]"
                }`}
              >
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-primary items-center justify-center shadow-card z-10">
                  <exp.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card hover:shadow-hover transition-all duration-300 ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  <div className={`md:hidden flex w-10 h-10 sm:w-12 sm:h-12 rounded-full ${exp.color} items-center justify-center mb-3 sm:mb-4 shadow-soft`}>
                    <exp.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                  </div>

                  <div className={`flex items-center gap-2 text-primary mb-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm font-medium">{exp.period}</span>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">{exp.company}</p>

                  <ul className={`space-y-1.5 sm:space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                        <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0 ${index % 2 === 0 ? "md:order-last" : ""}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Languages & Interests */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-8 mt-10 sm:mt-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card"
            >
              <h3 className="font-heading text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Languages</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {languages.map((lang, index) => (
                  <motion.span
                    key={lang}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent text-accent-foreground font-medium text-xs sm:text-sm"
                  >
                    {lang}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card"
            >
              <h3 className="font-heading text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Interests</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {interests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary font-medium cursor-default text-xs sm:text-sm"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
