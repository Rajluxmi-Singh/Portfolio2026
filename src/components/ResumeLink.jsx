import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import * as pdfjsLib from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

// pdf.js draws the resume itself, so it doesn't depend on the browser's PDF viewer
pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

/* Drop-in replacement for <a href="/Resume.pdf">.
   Clicking it opens your resume in a pop-up on the page.

   Needs one install:  npm install pdfjs-dist@4.10.38

   Usage:
     <ResumeLink className="your-existing-class">Resume</ResumeLink>
     <ResumeLink className="your-existing-class" ariaLabel="View resume">
       <YourPdfIcon />
     </ResumeLink>
*/

const linkStyle = { color: "#CF9D7B", textDecoration: "none" };

export default function ResumeLink({
  children = "Resume",
  className,
  ariaLabel,
  src = "/Resume.pdf",
}) {
  const [open, setOpen] = useState(false);
  // loading | ready | notfound | unreadable
  const [status, setStatus] = useState("loading");
  const [pdfData, setPdfData] = useState(null);
  const [fileUrl, setFileUrl] = useState(src);
  const dialogRef = useRef(null);
  const pagesRef = useRef(null);

  // Esc closes. The page behind stays scrollable.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // 1. Fetch the file and make sure it really is a PDF
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setStatus("loading");
    setPdfData(null);

    const candidates = [...new Set([src, src.toLowerCase()])];

    (async () => {
      for (const url of candidates) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const buf = await res.arrayBuffer();
          const head = new TextDecoder().decode(buf.slice(0, 5));
          if (!head.startsWith("%PDF")) continue; // e.g. the site's index.html
          if (!cancelled) {
            setFileUrl(url);
            setPdfData(buf);
          }
          return;
        } catch {
          /* try the next candidate */
        }
      }
      if (!cancelled) setStatus("notfound");
    })();

    return () => {
      cancelled = true;
    };
  }, [open, src]);

  // 2. Draw every page onto canvases
  useEffect(() => {
    if (!pdfData || !pagesRef.current) return;
    let cancelled = false;
    let doc = null;

    (async () => {
      try {
        // pdf.js takes ownership of the buffer it is given, so pass a copy
        doc = await pdfjsLib.getDocument({ data: new Uint8Array(pdfData.slice(0)) }).promise;
        const box = pagesRef.current;
        if (!box || cancelled) return;
        box.innerHTML = "";

        const width = Math.min(box.clientWidth - 32, 900);
        const dpr = window.devicePixelRatio || 1;

        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const scale = width / base.width;
          const viewport = page.getViewport({ scale: scale * dpr });

          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.style.width = `${viewport.width / dpr}px`;
          canvas.style.height = `${viewport.height / dpr}px`;
          canvas.style.display = "block";
          canvas.style.margin = "0 auto 16px";
          canvas.style.background = "#fff";
          canvas.style.borderRadius = "4px";

          await page.render({
            canvasContext: canvas.getContext("2d"),
            viewport,
          }).promise;
          if (cancelled) return;
          box.appendChild(canvas);
          if (n === 1) setStatus("ready");
        }
      } catch (err) {
        console.error("Resume could not be read:", err);
        if (!cancelled) setStatus("unreadable");
      }
    })();

    return () => {
      cancelled = true;
      doc?.destroy();
    };
  }, [pdfData]);

  const message =
    status === "loading"
      ? pdfData
        ? null
        : "Loading resume..."
      : status === "notfound"
        ? "Couldn't find the PDF. Check that your file is in the public folder and named Resume.pdf."
        : status === "unreadable"
          ? "This PDF couldn't be read, so the file may be damaged. Try exporting it again, or use Download."
          : null;

  return (
    <>
      <button
        type="button"
        className={className}
        aria-label={ariaLabel}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="resume-popup"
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
                padding: 12,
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
                className="resume-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Resume"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 980,
                  height: "88vh",
                  display: "flex",
                  flexDirection: "column",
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
                <div
                  className="resume-header"
                  style={{
                    position: "relative",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px 16px",
                    padding: "14px 64px 14px 20px",
                    borderBottom: "1px solid rgba(207, 157, 123, 0.25)",
                  }}
                >
                  <h2 style={{ margin: 0, fontSize: 22, color: "#F1E3D6" }}>
                    Resume
                  </h2>
                  <div style={{ display: "flex", gap: 18, fontSize: 14 }}>
                    <a href={fileUrl} download style={linkStyle}>
                      Download
                    </a>
                    <a href={fileUrl} target="_blank" rel="noreferrer" style={linkStyle}>
                      Open in new tab
                    </a>
                  </div>
                  <button
                    className="exp-close"
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    style={{
                      position: "absolute",
                      top: "50%",
                      right: 16,
                      transform: "translateY(-50%)",
                    }}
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
                </div>

                {/* pages are drawn into this box */}
                <div
                  ref={pagesRef}
                  style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: 16,
                    background: "#0C1519",
                    display: pdfData && status !== "unreadable" ? "block" : "none",
                  }}
                />

                {message && (
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: 32,
                      textAlign: "center",
                      color: "#CF9D7B",
                    }}
                  >
                    {message}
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