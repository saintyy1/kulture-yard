import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import jollofImage from "@/assets/jollof-rice.webp";
import grilledFishImage from "@/assets/grilled-fish.webp";
import nkwobiImage from "@/assets/nkwobi.webp";
import grilledChickenImage from "@/assets/grilled-chicken.webp";
import menu1Image from "@/assets/menu1.jpg";
import menu2Image from "@/assets/menu2.jpg";
import menu3Image from "@/assets/menu3.jpg";

const menuItems = [
  {
    name: "Jollof Rice with Coleslaw & Chicken",
    description: "Our signature party jollof, smoky and perfectly spiced, served with coleslaw and tender chicken.",
    image: jollofImage,
    tag: "Most Popular",
  },
  {
    name: "Grilled Titus & Bole",
    description: "PortHarcourt-style roasted plantain with perfectly charred Titus fish, served with pepper sauce.",
    image: grilledFishImage,
    tag: "House Special",
  },
  {
    name: "Nkwobi",
    description: "Spicy cow foot delicacy, slow-cooked in a rich palm oil sauce with utazi leaves — a true Igbo classic.",
    image: nkwobiImage,
    tag: "Local Favorite",
  },
  {
    name: "Grilled Chicken",
    description: "Marinated and grilled to perfection over an open flame, served with your choice of sides.",
    image: grilledChickenImage,
    tag: "Classic",
  },
];

const fullMenuImages = [menu1Image, menu2Image, menu3Image];

const MenuSection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const openModal = () => {
    setCurrentIndex(0);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = "";
  };

  const goNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % fullMenuImages.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + fullMenuImages.length) % fullMenuImages.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <section id="menu" className="py-24 md:py-32 px-6 bg-primary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-secondary font-body uppercase tracking-[0.2em] text-sm mb-4">
            Our Menu
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4 leading-tight">
            Menu <span className="italic font-normal">Highlights</span>
          </h2>
          <p className="text-primary-foreground/70 font-body text-lg max-w-lg mx-auto">
            A wide array of local specials, grills, and drinks — ₦10,000–20,000 per person
          </p>
        </motion.div>

        <div className="space-y-20">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-10 items-center`}
            >
              <div className="md:w-1/2">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-96 object-cover rounded-sm"
                />
              </div>
              <div className="md:w-1/2">
                <span className="inline-block text-secondary font-body uppercase tracking-[0.15em] text-xs font-semibold mb-3">
                  {item.tag}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                  {item.name}
                </h3>
                <p className="text-primary-foreground/70 font-body text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <button
            onClick={openModal}
            className="inline-block font-body uppercase tracking-[0.2em] text-sm font-semibold text-primary border border-secondary bg-secondary px-10 py-4 hover:bg-transparent hover:text-secondary transition-all duration-300"
          >
            View Full Menu
          </button>
        </motion.div>
      </div>

      {/* Full Menu Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 py-6"
            onClick={closeModal}
          >
            {/* Modal Content — fills viewport height with room for controls */}
            <div
              className="relative flex flex-col w-full max-w-2xl"
              style={{ height: "calc(100vh - 3rem)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <div className="flex justify-end mb-3 flex-shrink-0">
                <button
                  onClick={closeModal}
                  className="text-white/80 hover:text-white font-body uppercase tracking-[0.15em] text-xs flex items-center gap-2 transition-colors duration-200"
                >
                  <span>Close</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Image Slideshow — takes up all remaining space */}
              <div className="relative overflow-hidden w-full flex-1 min-h-0">
                <AnimatePresence custom={direction} mode="popLayout">
                  <motion.img
                    key={currentIndex}
                    src={fullMenuImages[currentIndex]}
                    alt={`Menu page ${currentIndex + 1}`}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-4 flex-shrink-0">
                <button
                  onClick={goPrev}
                  className="flex items-center gap-2 text-white/70 hover:text-white font-body uppercase tracking-[0.15em] text-xs transition-colors duration-200"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4L6 10L12 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Prev</span>
                </button>

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {fullMenuImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-secondary w-5" : "bg-white/40 w-1.5"}`}
                    />
                  ))}
                </div>

                <button
                  onClick={goNext}
                  className="flex items-center gap-2 text-white/70 hover:text-white font-body uppercase tracking-[0.15em] text-xs transition-colors duration-200"
                >
                  <span>Next</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 4L14 10L8 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {/* Page Counter */}
              <p className="text-center text-white/40 font-body text-xs uppercase tracking-[0.15em] mt-2 flex-shrink-0">
                {currentIndex + 1} / {fullMenuImages.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MenuSection;
