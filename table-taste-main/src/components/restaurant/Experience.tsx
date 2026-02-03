import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ambienceImage from "@/assets/ambience.jpg";
import { Button } from "@/components/ui/button";

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="experience" className="relative overflow-hidden" ref={ref}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={ambienceImage}
          alt="Restaurant ambience overlooking Dubai Marina"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 overlay-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="container-restaurant">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-gold uppercase tracking-[0.2em] text-sm font-medium mb-4">
              The Experience
            </p>
            <h2 className="heading-section text-primary-foreground mb-6">
              Dine with a View of
              <span className="block italic">Dubai's Skyline</span>
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-8 bg-gold/60" />

            <p className="text-primary-foreground/90 text-body mb-10 leading-relaxed">
              Watch the sunset paint the Marina gold as you savor flavors perfected over
              generations. The gentle breeze, the twinkling city lights, the aroma of
              exotic spices — this is dining as it should be.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {[
                { label: "Waterfront", icon: "🌊" },
                { label: "Skyline Views", icon: "🏙️" },
                { label: "Live Music", icon: "🎵" },
                { label: "Private Dining", icon: "✨" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <span className="text-3xl mb-2 block">{item.icon}</span>
                  <span className="text-primary-foreground/80 text-sm uppercase tracking-wider">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button
                variant="gold"
                size="xl"
                onClick={() => scrollToSection("#contact")}
              >
                Book Your Experience
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
