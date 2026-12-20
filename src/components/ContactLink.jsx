import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

/* ---- Edit these ---- */
const EMAIL = "rajluxmi.224@gmail.com";
const LINKEDIN = ""; // paste your LinkedIn profile URL here
const GITHUB = ""; // paste your GitHub profile URL here

/* Drop-in replacement for <a href="#contact">Contact</a>.
   Clicking it opens a contact pop-up on the page.

   Usage:
     <ContactLink className="your-class">Contact</ContactLink>
*/
export default function ContactLink({ children = "Contact", className }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);

  // Esc closes. The page behind stays scrollable.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      /* clipboard blocked: the email is still shown and clickable */
    }
  };

  // Opens a ready-to-send draft in Gmail. A plain mailto: link does nothing
  // on computers that have no mail app set up.
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Hello Rajluxmi")}`;
  const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello Rajluxmi")}`;

  const socials = [
    { label: "LinkedIn", href: LINKEDIN },
    { label: "GitHub", href: GITHUB },
  ].filter((s) => s.href);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="contact-popup"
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
                role="dialog"
                aria-modal="true"
                aria-label="Contact"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 480,
                  padding: "52px clamp(20px, 6vw, 40px) 36px",
                  textAlign: "center",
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
                  onClick={() => setOpen(false)}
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

                <h2 style={{ margin: "0 0 10px", fontSize: 32, color: "#F1E3D6" }}>
                  Get in touch
                </h2>
                <p style={{ margin: "0 auto 24px", maxWidth: "34ch", lineHeight: 1.6 }}>
                  Have a project, a role or just an idea? Email is the fastest way to reach me.
                </p>

                <p
                  style={{
                    margin: "0 0 20px",
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#CF9D7B",
                    wordBreak: "break-all",
                  }}
                >
                  {EMAIL}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    justifyContent: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <a
                    className="primary-btn"
                    href={gmailLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Send an email
                  </a>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={copyEmail}
                    style={{
                      background: "none",
                      fontFamily: "inherit",
                      cursor: "pointer",
                    }}
                  >
                    {copied ? "Copied!" : "Copy email"}
                  </button>
                </div>

                <p style={{ margin: "18px 0 0", fontSize: 13, opacity: 0.8 }}>
                  Prefer another mail app?{" "}
                  <a href={mailtoLink}>Open in your default mail app</a>
                </p>

                {socials.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      gap: 24,
                      justifyContent: "center",
                      marginTop: 28,
                      paddingTop: 20,
                      borderTop: "1px solid rgba(207, 157, 123, 0.25)",
                    }}
                  >
                    {socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}