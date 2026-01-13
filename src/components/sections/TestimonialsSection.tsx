import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

const testimonials = [
  {
    id: 1,
    name: "Ahmed Khan",
    role: "Product Manager",
    company: "TechStart Inc.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content: "Waleeja delivered an exceptional UI for our mobile app. Her attention to detail and understanding of user experience is remarkable. The app received great feedback from our users!",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Founder",
    company: "EcoLife Solutions",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    content: "Working with Waleeja was a fantastic experience. She transformed our vision into a beautiful, intuitive website. Her creativity and professionalism are unmatched.",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "CEO",
    company: "MapTech Solutions",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    content: "The GPS app designs Waleeja created for us exceeded our expectations. She has an amazing ability to make complex features feel simple and accessible to users.",
    rating: 5,
  },
  {
    id: 4,
    name: "Fatima Ali",
    role: "Marketing Director",
    company: "Luxe Fragrances",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    content: "Waleeja designed our perfume e-commerce website with elegance and sophistication. Her branding work perfectly captured our luxury aesthetic. Highly recommended!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    // Auto-play
    const autoplay = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollTo(0);
      }
    }, 5000);

    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(autoplay);
    };
  }, [emblaApi]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-background" ref={ref}>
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
              Client <span className="text-gradient">Testimonials</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-2">
              What my clients say about working with me
            </p>
          </motion.div>

          {/* Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="flex-[0_0_90%] sm:flex-[0_0_80%] lg:flex-[0_0_60%] min-w-0 px-2 sm:px-4"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.1 * index }}
                      className={`bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card transition-all duration-300 ${
                        selectedIndex === index ? "scale-100 opacity-100" : "scale-95 opacity-70"
                      }`}
                    >
                      {/* Quote Icon */}
                      <div className="mb-4 sm:mb-6">
                        <div className="inline-flex p-2 sm:p-3 rounded-full bg-accent">
                          <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-sm sm:text-base lg:text-lg text-foreground/90 mb-4 sm:mb-6 leading-relaxed italic">
                        "{testimonial.content}"
                      </p>

                      {/* Rating */}
                      <div className="flex gap-0.5 sm:gap-1 mb-4 sm:mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-yellow-500"
                          />
                        ))}
                      </div>

                      {/* Author */}
                      <div className="flex items-center gap-3 sm:gap-4">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-primary/20"
                          loading="lazy"
                        />
                        <div>
                          <h4 className="font-heading font-semibold text-sm sm:text-lg">
                            {testimonial.name}
                          </h4>
                          <p className="text-muted-foreground text-xs sm:text-sm">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollPrev}
                className="p-2 sm:p-3 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollNext}
                className="p-2 sm:p-3 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                    selectedIndex === index
                      ? "w-6 sm:w-8 bg-primary"
                      : "w-1.5 sm:w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
