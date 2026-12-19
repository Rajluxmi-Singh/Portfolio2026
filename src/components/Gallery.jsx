import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------- 3. Full-width carousel with arrows and dots ---------- */
function Carousel({ slides, interval = 6000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = (dir) => setIndex((i) => (i + dir + count) % count);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = setInterval(() => go(1), interval);
    return () => clearInterval(id);
  }, [paused, count, interval]);

  const slide = slides[index];

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence>
        <motion.div
          key={index}
          className="carousel-slide"
          style={{ backgroundImage: slide.image ? `url(${slide.image})` : undefined }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="carousel-caption">
            <h3>{slide.title}</h3>
            {slide.text && <p>{slide.text}</p>}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* slide selector along the top */}
      <div className="carousel-bars">
        {slides.map((s, i) => (
          <button
            key={s.title}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* counter and arrows, bottom right */}
      <div className="carousel-controls">
        <span className="carousel-count">
          {pad(index + 1)} / {pad(count)}
        </span>
        <button className="carousel-arrow" onClick={() => go(-1)} aria-label="Previous slide">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </button>
        <button className="carousel-arrow" onClick={() => go(1)} aria-label="Next slide">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* ---------- The section ---------- */
export default function Gallery() {
  const slides = [
    { title: "Last day of training at infy mysore", image: "/infosys_gallery.jpeg" },
    { title: "sirion labs office", image: "/sirion_gallery.jpg" },
    { title: "Volunteering with FluxGen", image: "/fluxgen_gallery.jpg" },
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <h2 className="gallery-heading">Moments</h2>
        <Carousel slides={slides} />
      </div>
    </section>
  );
}