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
      "",
      "",
    ],
    skills: ["AI", "LangGraph", "Quality Engineering"],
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
      "Tested features of a contract lifecycle management platform across functional testing.",
      "Wrote and executed 100+ test cases and logged defects with clear steps to reproduce, working with developers to get them fixed.",
    ],
    skills: ["QA Testing", "Test Cases", "Bug Tracking"],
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
      "Worked with customers to define requirements for AquaGen dashboard.",
      "Wrote a PRD and helped prioritize work.",
      ],
      skills: ["Product Management", "User Research", "Roadmapping"],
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
      "Designed screens for custom WhatsApp Business chat experience in Figma.",
      "Built wireframes and prototypes and refined them based on [feedback / user testing]."
    ],
skills: ["UI/UX", "Figma", "Wireframing"],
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
              rest: { y: 0, borderColor: "rgba(207, 157, 123, 0.2)" },
              hover: { y: -8, borderColor: "rgba(207, 157, 123, 0.9)" },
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
                padding: 16,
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
                  background: "rgba(12, 21, 25, 0.55)",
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
                  overflow: "hidden",
                  outline: "none",
                  color: "#F1E3D6",
                  background: "#162127",
                  border: "1px solid rgba(207, 157, 123, 0.35)",
                  borderRadius: 16,
                  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
                  pointerEvents: "auto",
                }}
              >
                <button
                  className="exp-close"
                  onClick={() => setOpenId(null)}
                  aria-label="Close"
                  style={{ position: "absolute", top: 16, right: 16 }}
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