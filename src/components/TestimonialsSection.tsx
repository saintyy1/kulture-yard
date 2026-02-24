import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ifeoluwa Oladunjoye",
    text: "Nice place, hospitable staff. Affordable and tasty meals. I enjoyed my palm wine. Ambience can be better.",
    rating: 4,
  },
  {
    name: "Fasasi Adewale",
    text: "Cool and nice place to be, and thanks to Big Bob!",
    rating: 5,
  },
  {
    name: "Olagunju Oluwadamilola",
    text: "The chicken we had with chips was an 8/10. It's a nice place for family outings and casual dining in Ikeja.",
    rating: 4,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 md:py-32 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-secondary font-body uppercase tracking-[0.2em] text-sm mb-4">
            What People Say
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
            Guest <span className="italic font-normal">Reviews</span>
          </h2>
          <div className="flex gap-12 justify-center">
            <div>
              <p className="font-display text-4xl font-bold text-secondary">4.4</p>
              <p className="italic font-bold text-sm mt-1">Rating</p>
            </div>
            <div>
              <p className="font-display text-4xl font-bold text-secondary">1.2K+</p>
              <p className="italic font-bold text-sm mt-1">Reviews</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-12">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="border-b border-border pb-10 last:border-0"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < t.rating ? "fill-accent text-accent" : "text-border"
                      }`}
                  />
                ))}
              </div>
              <p className="font-body text-lg text-foreground leading-relaxed mb-4 max-w-2xl">
                "{t.text}"
              </p>
              <p className="font-body text-sm text-muted-foreground font-medium uppercase tracking-wider">
                {t.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
