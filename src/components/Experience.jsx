import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

/* ---------- Your experiences (edit this list) ----------
   logo: file in /public, or null to show the company initial
   highlights: replace the placeholder lines with what you actually did */
const experiences = [
  {
    id: "infosys",
    role: "Digital Specialist Engineer",
    company: "Infosys Limited",
    period: "Aug 2026 – Present",
    type: "Full-time",
    logo: "/infosys.png",
    summary:
      "Joined as a trainee, trained in the AI stream, and now work full time in Infosys Quality Engineering (IQE).",
    highlights: [
      "Add what you work on in IQE here.",
      "Add a result or responsibility here.",
    ],
    skills: ["AI", "Quality Engineering"],
  },
  {
    id: "sirion",
    role: "QA Testing Consultant",
    company: "Sirion Labs",
    period: "Mar 2026 – Jul 2026",
    type: "Contract",
    logo: "/sirion.jpg",
    summary: "Four-month contract role focused on software quality and testing.",
    highlights: [
      "Add the product or features you tested here.",
      "Add a result or tool you used here.",
    ],
    skills: ["QA Testing"],
  },
  {
    id: "fluxgen",
    role: "Product Management Intern",
    company: "FluxGen",
    period: "Aug 2025 – Feb 2026",
    type: "Internship",
    logo: "/fluxgen.png",
    summary: "Product management internship.",
    highlights: [
      "Add what you owned or shipped here.",
      "Add a result or number here.",
    ],
    skills: ["Product Management"],
  },
  {
    id: "smc",
    role: "UI/UX Intern",
    company: "SMC Global Securities",
    period: "Jun 2025 – Jul 2025",
    type: "Internship",
    logo: "/smc.png",
    summary: "UI/UX design internship at a securities firm.",
    highlights: [
      "Add the screens or flows you designed here.",
      "Add the tools you used here.",
    ],
    skills: ["UI/UX", "Figma"],
  },
];

/* ---------- 1. Parallax banner with scroll indicator ---------- */
export function ParallaxBanner({ image, title }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div className="parallax" ref={ref}>
      <motion.div
        className="parallax-img"
        style={{ y, backgroundImage: image ? `url(${image})` : undefined }}
      />
      {title && <h2 className="parallax-title">{title}</h2>}
      <div className="scroll-indicator" aria-hidden="true">
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      </div>
    </div>
  );
}

function Logo({ item }) {
  return item.logo ? (
    <img src={item.logo} alt={`${item.company} logo`} />
  ) : (
    <span className="exp-initial">{item.company[0]}</span>
  );
}

/* ---------- 2. Hover cards that open a centered pop-up ---------- */
export function ExperienceThumbs({ items }) {
  const [openId, setOpenId] = useState(null);
  const dialogRef = useRef(null);
  const active = items.find((e) => e.id === openId);

  // Esc closes. The page behind stays scrollable.
  useEffect(() => {
    if (!openId) return;
    const onKey = (e) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  return (
    <>
      <div className="thumb-row">
        {items.map((item) => (
          <motion.button
            key={item.id}
            className="thumb"
            onClick={() => setOpenId(item.id)}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileFocus="hover"
            whileTap={{ scale: 0.98 }}
            variants={{
              rest: { y: 0, borderColor: "rgba(200, 199, 147, 0.2)" },
              hover: { y: -8, borderColor: "rgba(200, 199, 147, 0.9)" },
            }}
            transition={{ duration: 0.25 }}
          >
            <div className="thumb-content">
              <h3>{item.company}</h3>
              <span>({item.period})</span>
            </div>
            <motion.div
              className="thumb-overlay"
              variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
              transition={{ duration: 0.25 }}
            >
              <span>View details</span>
            </motion.div>
          </motion.button>
        ))}
      </div>

      {createPortal(
        <AnimatePresence>
          {active && (
            <motion.div
              key="popup"
              className="exp-layer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 2000,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
                pointerEvents: "none",
              }}
            >
              {/* blurred page behind; wheel scrolling passes through to the page */}
              <div
                className="exp-blur"
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "auto",
                  background: "rgba(36, 32, 26, 0.55)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                }}
              />

              <motion.div
                ref={dialogRef}
                tabIndex={-1}
                className="exp-modal"
                role="dialog"
                aria-modal="true"
                aria-label={`${active.role} at ${active.company}`}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 640,
                  pointerEvents: "auto",
                }}
              >
                <button
                  className="exp-close"
                  onClick={() => setOpenId(null)}
                  aria-label="Close"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    <path
                      d="M3 3l10 10M13 3L3 13"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </button>

                <div className="exp-modal-body">
                  <div className="exp-logo exp-logo-large">
                    <Logo item={active} />
                  </div>
                  <p className="exp-meta">
                    {active.type} · {active.period}
                  </p>
                  <h2>{active.role}</h2>
                  <h3>{active.company}</h3>
                  <p className="exp-summary">{active.summary}</p>

                  <ul className="exp-highlights">
                    {active.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <ul className="project-tags">
                    {active.skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

/* ---------- The section ---------- */
export default function Experience() {
  return (
    <section id="experience" className="showcase-section">
      <ParallaxBanner image={null} title="Where I’ve worked" />
      <div className="container">
        <ExperienceThumbs items={experiences} />
      </div>
    </section>
  );
}