import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import steakImage from "@/assets/dish-steak.jpg";
import risottoImage from "@/assets/dish-risotto.jpg";
import dessertImage from "@/assets/dish-dessert.jpg";

const dishes = [
  {
    name: "Lamb Ouzi",
    description: "Slow-roasted whole lamb with saffron rice and Arabic spices",
    image: steakImage,
  },
  {
    name: "Seafood Tajine",
    description: "Lobster, prawns and calamari in chermoula sauce",
    image: risottoImage,
  },
  {
    name: "Royal Kunafa",
    description: "Crispy vermicelli, sweet cheese, rose water and pistachios",
    image: dessertImage,
  },
];

export const SignatureDishes = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-card" ref={ref}>
      <div className="container-restaurant">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-medium mb-4">
            Chef's Selection
          </p>
          <h2 className="heading-section text-foreground mb-4">
            Signature <span className="text-primary italic">Dishes</span>
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground text-body max-w-2xl mx-auto">
            The dishes that define Al Safeer. Each one a masterpiece, perfected over years of dedication.
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              className="group"
            >
              <div className="card-dish">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="heading-card text-foreground mb-2">{dish.name}</h3>
                  <p className="text-muted-foreground text-body-sm">{dish.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
