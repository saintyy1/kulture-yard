import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

const ContactSection = () => {
  const whatsappLink = "https://wa.me/2349019090099?text=Hi%2C%20I'd%20like%20to%20make%20a%20reservation%20at%20Kulture%20Yard";

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-primary">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-secondary font-body uppercase tracking-[0.2em] text-sm mb-4">
              Visit Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-8 leading-tight">
              Come <span className="italic font-normal">Dine</span>
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-body text-primary-foreground font-medium mb-1">Address</p>
                  <p className="font-body text-primary-foreground/70">
                    2b Abba Johnston Crescent, Adeniyi Jones, Ikeja 100282
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-body text-primary-foreground font-medium mb-1">Hours</p>
                  <p className="font-body text-primary-foreground/70">Mon – Sat: 9AM – 12AM</p>
                  <p className="font-body text-primary-foreground/70">Sun: 12PM – 12AM</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-body text-primary-foreground font-medium mb-1">Phone</p>
                  <p className="font-body text-primary-foreground/70">0901 909 0099</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="bg-primary-foreground/5 p-10 rounded-sm border border-primary-foreground/10">
              <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">
                Make a Reservation
              </h3>
              <p className="font-body text-primary-foreground/70 mb-6">
                Send us a WhatsApp message to book your table. We typically respond within minutes.
              </p>
              <p className="font-body text-primary-foreground/60 text-sm mb-8">
                ₦10,000 – ₦20,000 per person · Happy hour food · Private dining available
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-8 py-4 bg-secondary text-secondary-foreground font-body font-semibold text-base rounded-sm hover:opacity-90 transition-opacity"
              >
                Reserve on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
