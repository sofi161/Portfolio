import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/content";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { ArrowUpRight, Download, Sparkle } from "./Icons";

export default function Contact({ onResume }) {
  const reduceMotion = useReducedMotion();
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;

  return (
    <footer id="contact" className="contact section" data-theme="dark" aria-labelledby="contact-title">
      <div className="shell">
        <div className="section-label section-label--dark">
          <span className="mono">05 / Contact</span>
          <span className="section-label__rule" />
          <span className="mono">The last hello</span>
        </div>

        <div className="contact__main">
          <Reveal as="h2" id="contact-title" className="contact__title">
            Let&apos;s make
            <br />
            <em>something good.</em>
          </Reveal>

          <Reveal className="contact__aside" delay={0.1}>
            <p>
              Got a product, a half-formed idea, or a hard problem? I&apos;d love to hear about it.
            </p>
            <Sparkle className="contact__spark" size={40} />
          </Reveal>
        </div>

        <Reveal className="contact__email-row" delay={0.14}>
          <span className="mono">Say hi at</span>
          <Magnetic className="contact__email" href={mailto} strength={0.08}>
            {profile.email} <ArrowUpRight size={30} />
          </Magnetic>
        </Reveal>

        <Reveal className="contact__links" delay={0.18}>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <span className="mono">01</span> GitHub <ArrowUpRight size={16} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="mono">02</span> LinkedIn <ArrowUpRight size={16} />
          </a>
          <button type="button" onClick={onResume}>
            <span className="mono">03</span> <Download size={15} /> Resume <ArrowUpRight size={16} />
          </button>
        </Reveal>

        <motion.div
          className="contact__sticker"
          aria-hidden="true"
          initial={reduceMotion ? false : { rotate: 12, opacity: 0 }}
          whileInView={reduceMotion ? undefined : { rotate: -8, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduceMotion ? undefined : { rotate: 4, scale: 1.06 }}
        >
          say hi :&apos;)
        </motion.div>

        <div className="footer__bar">
          <span className="mono">© {new Date().getFullYear()} {profile.name} — made with care in {profile.location}</span>
          <a className="mono" href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
