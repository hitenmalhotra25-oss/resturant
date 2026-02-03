import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import chefImage from "@/assets/chef.jpg";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="container-restaurant">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src={chefImage}
                alt="Our Executive Chef"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-gold rounded-lg -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-gold uppercase tracking-[0.2em] text-sm font-medium mb-4">
              Our Story
            </p>
            <h2 className="heading-section text-foreground mb-6">
              A Legacy of
              <span className="block text-primary">Arabian Hospitality</span>
            </h2>
            <div className="divider-gold mb-8 !mx-0" />

            <div className="space-y-6 text-muted-foreground text-body">
              <p>
                Al Safeer was born from a vision to honor the rich culinary heritage
                of the Arabian Peninsula while embracing Dubai's spirit of innovation
                and luxury.
              </p>
              <p>
                Our kitchen blends centuries-old recipes with contemporary techniques,
                sourcing the finest spices from ancient trade routes and premium
                ingredients from trusted local and international partners.
              </p>
              <p>
                From our signature lamb ouzi to our delicate kunafa, every dish
                tells a story of tradition, craftsmanship, and the warmth of
                Arabian hospitality.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
              {[
                { number: "7+", label: "Years in Dubai" },
                { number: "100K+", label: "Happy Guests" },
                { number: "80+", label: "Signature Dishes" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-center"
                >
                  <p className="font-serif text-3xl md:text-4xl font-medium text-primary">
                    {stat.number}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
