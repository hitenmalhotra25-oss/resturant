import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    lines: ["Dubai Marina Walk", "Tower 5, Ground Floor", "Dubai, UAE"],
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["Sun–Thu: 12PM – 12AM", "Fri–Sat: 12PM – 1AM"],
  },
  {
    icon: Phone,
    title: "Reservations",
    lines: ["+971 4 234 5678"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["reservations@alsafeer.ae"],
  },
];

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding bg-card" ref={ref}>
      <div className="container-restaurant">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm font-medium mb-4">
            Visit Us
          </p>
          <h2 className="heading-section text-foreground mb-4">
            Make a <span className="text-primary italic">Reservation</span>
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground text-body max-w-2xl mx-auto">
            Join us for an unforgettable dining experience in the heart of Dubai Marina.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-8"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <info.icon size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-foreground mb-1">
                    {info.title}
                  </h3>
                  {info.lines.map((line, i) => (
                    <p key={i} className="text-muted-foreground text-sm">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-background p-8 rounded-lg shadow-lg"
          >
            <h3 className="font-serif text-2xl text-foreground mb-6 text-center">
              Reserve Your Table
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="number"
                  placeholder="Number of Guests"
                  min="1"
                  max="20"
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="time"
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <textarea
                placeholder="Special Requests (Optional)"
                rows={3}
                className="w-full px-4 py-3 bg-card border border-border rounded-sm focus:outline-none focus:border-primary transition-colors resize-none"
              />
              <Button variant="reserve" size="xl" className="w-full">
                Reserve Now
              </Button>
            </form>
          </motion.div>
        </div>

        {/* Map - Dubai Marina */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 rounded-lg overflow-hidden h-80 bg-muted"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.7494817986!2d55.13296491544384!3d25.076870483952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6cadf8d7f7a5%3A0x50b0c2e8b6e5c8a0!2sDubai%20Marina%20Walk!5e0!3m2!1sen!2sae!4v1699000000000!5m2!1sen!2sae"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Restaurant Location - Dubai Marina"
          />
        </motion.div>
      </div>
    </section>
  );
};
