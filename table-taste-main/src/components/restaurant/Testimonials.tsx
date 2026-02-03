import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The most authentic Arabic cuisine I've experienced in Dubai. The lamb ouzi was exceptional.",
    author: "Ahmed K.",
    role: "Food Blogger",
    rating: 5,
  },
  {
    quote: "We celebrated our anniversary here overlooking the Marina. The ambience, service, and food were all world-class.",
    author: "Sarah & David M.",
    role: "Regular Guests",
    rating: 5,
  },
  {
    quote: "From the warm welcome to the kunafa dessert, every moment was perfect. A true gem in Dubai.",
    author: "Fatima R.",
    role: "Local Resident",
    rating: 5,
  },
];

export const Testimonials = () => {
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
            Guest Experiences
          </p>
          <h2 className="heading-section text-foreground mb-4">
            What Our Guests <span className="text-primary italic">Say</span>
          </h2>
          <div className="divider-gold" />
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              className="bg-card p-8 rounded-lg relative"
            >
              {/* Quote Icon */}
              <Quote
                size={40}
                className="text-gold/20 absolute top-6 right-6"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-gold text-gold"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground text-body italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="font-serif text-lg text-foreground font-medium">
                  {testimonial.author}
                </p>
                <p className="text-muted-foreground text-sm">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
