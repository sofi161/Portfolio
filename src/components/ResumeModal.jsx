import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/content";
import { Download, Sparkle } from "./Icons";

export default function ResumeModal({ open, onClose }) {
  const yesRef = useRef(null);
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    yesRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = cardRef.current?.querySelectorAll("button");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const confirmDownload = () => {
    const link = document.createElement("a");
    link.href = profile.resume;
    link.download = "Sofi_Pal_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    onClose();
  };

  return (
    <motion.div
      className="modal"
      role="presentation"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button className="modal__scrim" type="button" aria-label="Close dialog" onClick={onClose} />
      <motion.div
        ref={cardRef}
        className="modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        aria-describedby="resume-modal-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 28, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, rotate: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Sparkle className="modal__sparkle" size={42} />
        <p className="mono modal__eyebrow">One small check</p>
        <h2 id="resume-modal-title">Are you sure you want to download my resume?</h2>
        <p id="resume-modal-copy" className="modal__copy">
          It's a PDF of my latest résumé — experience, projects and all the good bits.
        </p>
        <div className="modal__actions">
          <button ref={yesRef} className="button button--solid" type="button" onClick={confirmDownload}>
            <Download size={17} /> Yes, download.
          </button>
          <button className="button button--quiet" type="button" onClick={onClose}>
            Cancel.
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
