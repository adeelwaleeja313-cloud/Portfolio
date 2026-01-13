import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Send, CheckCircle, Linkedin, ExternalLink, Loader2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: formData,
      });

      if (error) throw error;

      setIsSubmitted(true);
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 4000);
    } catch (error: any) {
      console.error("Error sending email:", error);
      toast({
        title: "Failed to send message",
        description: "Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-secondary/30" ref={ref}>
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
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg px-2">
              Have a project in mind? Let's collaborate and create something amazing together
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 sm:space-y-6"
            >
              <div className="bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card">
                <h3 className="font-heading text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
                  Let's Connect
                </h3>
                <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                  I'm always excited to work on new projects and collaborate with creative minds. 
                  Whether you have a question or just want to say hi, feel free to reach out!
                </p>

                <div className="space-y-4 sm:space-y-6">
                  <motion.a
                    href="mailto:adeelwaleeja313@gmail.com"
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 sm:gap-4 group"
                  >
                    <div className="p-2 sm:p-3 rounded-lg bg-accent group-hover:bg-primary transition-colors">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-accent-foreground group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-sm sm:text-base group-hover:text-primary transition-colors break-all">
                        adeelwaleeja313@gmail.com
                      </p>
                    </div>
                  </motion.a>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 sm:gap-4"
                  >
                    <div className="p-2 sm:p-3 rounded-lg bg-accent">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground">Location</p>
                      <p className="font-medium text-sm sm:text-base">Islamabad, Pakistan</p>
                    </div>
                  </motion.div>
                </div>

                {/* Social Links */}
                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-border">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Follow me on</p>
                  <div className="flex gap-2 sm:gap-3">
                    <motion.a
                      href="https://www.linkedin.com/in/waleeja-adeel"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="p-2 sm:p-3 rounded-lg bg-accent hover:bg-primary transition-colors group"
                    >
                      <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 text-accent-foreground group-hover:text-primary-foreground transition-colors" />
                    </motion.a>
                    <motion.a
                      href="https://www.behance.net/waleejaadeel"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="p-2 sm:p-3 rounded-lg bg-accent hover:bg-primary transition-colors group"
                    >
                      <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-accent-foreground group-hover:text-primary-foreground transition-colors" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-gradient-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-card">
                <h3 className="font-heading text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
                  Send a Message
                </h3>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-8 sm:py-12 text-center"
                  >
                    <div className="p-3 sm:p-4 rounded-full bg-mint/20 mb-3 sm:mb-4">
                      <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-mint" />
                    </div>
                    <h4 className="font-heading text-lg sm:text-xl font-semibold mb-2">
                      Message Sent!
                    </h4>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      Thank you for reaching out. I'll get back to you soon!
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                        Name
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-background border-border focus:border-primary transition-colors text-sm sm:text-base h-10 sm:h-11"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-background border-border focus:border-primary transition-colors text-sm sm:text-base h-10 sm:h-11"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell me about your project..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={4}
                        className="bg-background border-border focus:border-primary transition-colors resize-none text-sm sm:text-base"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="gradient" 
                      className="w-full h-10 sm:h-12 text-sm sm:text-base" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
