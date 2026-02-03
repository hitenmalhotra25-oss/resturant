import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, ChefHat, Heart, Sparkles, Clock, Users } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Premium Ingredients",
    description: "Sourced from trusted suppliers, including spices from ancient trade routes.",
  },
  {
    icon: ChefHat,
    title: "Master Chefs",
    description: "Culinary experts trained in traditional Arabic and international cuisines.",
  },
  {
    icon: Heart,
    title: "Made with Passion",
    description: "Every dish is crafted with care, honoring centuries of culinary tradition.",
  },
  {
    icon: Sparkles,
    title: "Stunning Views",
    description: "Dine overlooking the beautiful Dubai Marina skyline and waterfront.",
  },
  {
    icon: Clock,
    title: "Halal Certified",
    description: "100% halal ingredients, prepared according to Islamic guidelines.",
  },
  {
    icon: Users,
    title: "Arabian Hospitality",
    description: "Warm, attentive service that makes every guest feel like family.",
  },
];

export const WhyUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-restaurant">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-medium mb-4">
            Why Choose Us
          </p>
          <h2 className="heading-section text-foreground mb-4">
            More Than Just <span className="text-primary italic">Food</span>
          </h2>
          <div className="divider-gold" />
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group text-center p-8 rounded-lg bg-card hover:shadow-lg transition-all duration-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <feature.icon
                  size={28}
                  className="text-primary group-hover:text-primary-foreground transition-colors duration-300"
                />
              </div>
              <h3 className="heading-card text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-body-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
