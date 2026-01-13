import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useRef } from "react";

const FloatingHireButton = () => {
  const constraintsRef = useRef(null);

  return (
    <>
      {/* Invisible constraint boundary for dragging */}
      <motion.div
        ref={constraintsRef}
        className="fixed inset-0 pointer-events-none z-30"
      />
      
      <motion.a
        href="#contact"
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          y: [0, -6, 0],
        }}
        transition={{ 
          opacity: { delay: 1.5, duration: 0.3 },
          scale: { delay: 1.5, type: "spring", stiffness: 200 },
          y: { 
            delay: 2,
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        whileDrag={{ scale: 1.15 }}
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-40 flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-primary text-primary-foreground rounded-full font-semibold text-sm sm:text-base cursor-grab active:cursor-grabbing shadow-[0_0_20px_rgba(155,135,245,0.5)] hover:shadow-[0_0_30px_rgba(155,135,245,0.7)] animate-pulse-glow"
        style={{ touchAction: "none" }}
      >
        <motion.span
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
        >
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.span>
        <span className="hidden sm:inline">Hire Me</span>
        <span className="sm:hidden">Hire</span>
      </motion.a>
    </>
  );
};

export default FloatingHireButton;
