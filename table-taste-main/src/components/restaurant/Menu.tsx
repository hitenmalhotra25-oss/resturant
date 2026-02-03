import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const menuCategories = [
  { id: "mezze", name: "Mezze" },
  { id: "grills", name: "Grills & Mains" },
  { id: "specials", name: "Chef's Specials" },
  { id: "desserts", name: "Desserts" },
];

const menuItems = {
  mezze: [
    {
      name: "Hummus Beiruti",
      description: "Creamy chickpea dip, tahini, olive oil, warm Arabic bread",
      price: "AED 45",
    },
    {
      name: "Fattoush Salad",
      description: "Crisp greens, sumac, pomegranate, toasted pita chips",
      price: "AED 55",
    },
    {
      name: "Lamb Kibbeh",
      description: "Hand-crafted bulgur shells, spiced lamb, pine nuts, yogurt",
      price: "AED 65",
    },
    {
      name: "Mutabal",
      description: "Smoky eggplant, tahini, garlic, pomegranate seeds",
      price: "AED 48",
    },
  ],
  grills: [
    {
      name: "Mixed Grill Platter",
      description: "Lamb chops, chicken shish, beef kofta, grilled vegetables",
      price: "AED 195",
    },
    {
      name: "Lamb Ouzi",
      description: "Slow-roasted whole lamb, saffron rice, nuts, Arabic spices",
      price: "AED 320",
    },
    {
      name: "Hammour Sayadieh",
      description: "Gulf hammour, caramelized onion rice, toasted almonds",
      price: "AED 175",
    },
    {
      name: "Chicken Machboos",
      description: "Bahraini spiced rice, tender chicken, dried lime, onions",
      price: "AED 145",
    },
  ],
  specials: [
    {
      name: "Royal Lamb Shank",
      description: "12-hour braised lamb, truffle mashed potato, jus reduction",
      price: "AED 285",
    },
    {
      name: "Wagyu Shawarma",
      description: "Premium wagyu beef, house-made garlic sauce, pickled turnip",
      price: "AED 225",
    },
    {
      name: "Seafood Tajine",
      description: "Lobster, prawns, calamari, chermoula, saffron couscous",
      price: "AED 295",
    },
  ],
  desserts: [
    {
      name: "Kunafa",
      description: "Crispy vermicelli, sweet cheese, rose water syrup, pistachios",
      price: "AED 65",
    },
    {
      name: "Um Ali",
      description: "Egyptian bread pudding, cream, nuts, raisins, cinnamon",
      price: "AED 55",
    },
    {
      name: "Date Cake",
      description: "Moist Medjool date cake, Arabic coffee ice cream, caramel",
      price: "AED 70",
    },
  ],
};

export const Menu = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("mezze");

  return (
    <section id="menu" className="section-padding bg-card" ref={ref}>
      <div className="container-restaurant">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-medium mb-4">
            Our Menu
          </p>
          <h2 className="heading-section text-foreground mb-4">
            Flavors of the <span className="text-primary italic">Orient</span>
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground text-body max-w-2xl mx-auto">
            Each dish is a celebration of Arabic culinary heritage, crafted with
            premium ingredients and time-honored techniques.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12"
        >
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 text-sm uppercase tracking-widest font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-transparent text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group p-6 bg-background rounded-lg hover:shadow-lg transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="heading-card text-foreground group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <span className="text-gold font-serif text-xl font-medium ml-4">
                  {item.price}
                </span>
              </div>
              <p className="text-muted-foreground text-body-sm">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="text-foreground">
            View Full Menu
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
