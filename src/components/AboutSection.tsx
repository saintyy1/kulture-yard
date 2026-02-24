import { motion } from "framer-motion";
import interiorImage from "@/assets/restaurant-interior.webp";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-secondary font-body uppercase tracking-[0.2em] text-sm mb-4">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Where Culture
              <br />
              <span className="italic font-normal">Meets Flavor</span>
            </h2>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
              Kulture Yard is a vibrant oasis in the heart of Ikeja — a place where
              the rich flavors of Nigerian cuisine meet the warmth of African hospitality.
              From our signature grilled catfish to our beloved jollof rice, every dish
              tells a story of tradition and passion.
            </p>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
              With a children-friendly park, gym, rooftop seating, and a luxury VIP lounge,
              Kulture Yard gives you the perfect spot for recreation, relaxation, and
              unforgettable dining.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={interiorImage}
              alt="Kulture Yard interior with warm lighting and afrocentric decor"
              className="w-full h-[500px] object-cover rounded-sm"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-sm">
              <p className="font-display text-2xl font-bold">Est.</p>
              <p className="font-display text-3xl font-bold">Ikeja</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
