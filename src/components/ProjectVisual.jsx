import { motion, useReducedMotion } from "framer-motion";
import { Sparkle } from "./Icons";

function RevealFrame({ children, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`project-visual__frame ${className}`}
      initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
      whileInView={reduceMotion ? undefined : { clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectVisual({ project, variant = "card" }) {
  if (project.visual === "photo" || project.image) {
    return (
      <figure className={`project-visual project-visual--photo project-visual--${variant}`}>
        <RevealFrame>
          <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
        </RevealFrame>
      </figure>
    );
  }

  if (project.visual === "route") {
    return (
      <div className={`project-visual project-visual--route project-visual--${variant}`} aria-label={`${project.title} workflow: ${project.flow.join(" to ")}`}>
        <RevealFrame>
          <div className="route__inner">
            {project.flow.map((step) => (
              <div className="route__step" key={step}>
                <span className="route__name">{step}</span>
                <span className="route__line" aria-hidden="true" />
              </div>
            ))}
            <Sparkle className="route__spark" size={30} />
          </div>
        </RevealFrame>
      </div>
    );
  }

  if (project.visual === "flow" || project.flow) {
    return (
      <div className={`project-visual project-visual--flow project-visual--${variant}`} aria-label={`${project.title} process: ${project.flow.join(", ")}`}>
        <RevealFrame>
          <div className="flow__inner">
            <p className="flow__title">input <span>→</span> output</p>
            <ol className="flow__steps">
              {project.flow.map((step) => (
                <li key={step}>
                  <span className="flow__step">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </RevealFrame>
      </div>
    );
  }

  return (
    <div className={`project-visual project-visual--metrics project-visual--${variant}`}>
      <RevealFrame>
        <div className="metrics__inner">
          {project.highlights.slice(0, 2).map((item) => (
            <div className="metrics__cell" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </RevealFrame>
    </div>
  );
}
