import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Close } from "./Icons";
import ProjectVisual from "./ProjectVisual";

export default function CaseStudy({ project, onClose }) {
  const closeRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="case-study"
      role="presentation"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <button className="case-study__scrim" type="button" aria-label="Close case study" onClick={onClose} />
      <motion.div
        className="case-study__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={reduceMotion ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduceMotion ? { opacity: 1 } : { y: 24, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="case-study__bar shell">
          <span className="mono">Case {project.number} / 04 — {project.type}</span>
          <button ref={closeRef} className="case-study__close" type="button" onClick={onClose} aria-label="Close case study">
            <Close /> <span className="mono">Close</span>
          </button>
        </div>

        <div className="case-study__body shell">
          <h2 id="case-study-title">{project.title}</h2>
          <p className="case-study__description">{project.description}</p>

          <ProjectVisual project={project} variant="detail" />

          {project.gallery && (
            <div className="case-study__gallery">
              {project.gallery.map((src, i) => (
                <img key={src} src={src} alt={`${project.title} — section ${i + 1}`} loading="lazy" decoding="async" />
              ))}
            </div>
          )}

          <div className="case-study__columns">
            <div>
              <h3 className="mono">The problem</h3>
              <p>{project.problem}</p>
            </div>
            <div>
              <h3 className="mono">My contribution</h3>
              <p>{project.contribution}</p>
            </div>
          </div>

          <div className="case-study__highlights">
            {project.highlights.map((item) => (
              <div key={item.label}>
                <strong>{item.label}</strong>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="case-study__foot">
            <div>
              <h3 className="mono">Stack</h3>
              <p>{project.stack.join(" · ")}</p>
            </div>
            {project.links.length > 0 && (
              <div className="case-study__links">
                {project.links.map((link) => (
                  <a className="button button--solid" key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label} <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
