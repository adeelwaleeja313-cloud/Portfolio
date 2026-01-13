import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 sm:py-8 bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
          <motion.a
            href="#home"
            className="font-heading text-lg sm:text-xl font-bold text-gradient"
            whileHover={{ scale: 1.05 }}
          >
            Waleeja
          </motion.a>

          <p className="text-muted-foreground text-xs sm:text-sm flex items-center gap-1">
            Made with <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-pink fill-pink" /> by Waleeja Adeel
          </p>

          <p className="text-muted-foreground text-xs sm:text-sm">
            © {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
