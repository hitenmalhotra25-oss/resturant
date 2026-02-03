import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Final CTA Section */}
      <div className="section-padding bg-primary">
        <div className="container-restaurant text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-section text-primary-foreground mb-4">
              Ready for an Unforgettable Evening?
            </h2>
            <p className="text-primary-foreground/80 text-body max-w-xl mx-auto mb-8">
              Every great story begins with a feast. Start yours at Al Safeer.
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-gold inline-block"
            >
              Reserve Your Table
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="px-6 py-12 md:px-12">
        <div className="container-restaurant">
          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* Logo */}
            <div className="text-center md:text-left">
              <a href="#home" className="font-serif text-3xl font-medium">
                Al<span className="text-gold ml-1">Safeer</span>
              </a>
              <p className="text-primary-foreground/60 text-sm mt-2">
                Fine Arabic Dining · Dubai
              </p>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-6">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center hover:bg-primary-foreground hover:text-foreground transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="text-center md:text-right text-primary-foreground/60 text-sm">
              <p>Dubai Marina Walk, Dubai UAE</p>
              <p>+971 4 234 5678</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-primary-foreground/40 text-sm">
            <p>© {currentYear} Al Safeer. All rights reserved.</p>
            <p className="mt-2">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              {" · "}
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
