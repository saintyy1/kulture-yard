import { motion } from "framer-motion";
import { Utensils, Music, Dumbbell, Users } from "lucide-react";

const experiences = [
  {
    icon: Utensils,
    title: "All You Can Eat",
    description: "Feast on a rotating selection of Nigerian classics — grills, soups, and local delicacies.",
  },
  {
    icon: Music,
    title: "Live Music & Entertainment",
    description: "Enjoy live performances and DJ sets while dining in our vibrant open-air space.",
  },
  {
    icon: Dumbbell,
    title: "Gym & Recreation",
    description: "Pool tables, table tennis, chess, and a fully equipped gym — all on-site.",
  },
  {
    icon: Users,
    title: "Private Dining & VIP",
    description: "Host meetings, seminars, or private events in our luxury VIP lounge.",
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-secondary font-body uppercase tracking-[0.2em] text-sm mb-4">
            More Than a Restaurant
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
            The <span className="italic font-normal">Experience</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-5"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-sm flex items-center justify-center">
                <exp.icon className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{exp.title}</h3>
                <p className="text-muted-foreground font-body leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
