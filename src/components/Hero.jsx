import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { profile, hero } from "../data/content";
import { ArrowDown, ArrowUpRight, Sparkle } from "./Icons";
import Magnetic from "./Magnetic";

function HeroLetter({ char, springX, springY, index, delay }) {
  const reduceMotion = useReducedMotion();
  const x = useTransform(springX, (value) => value * (index % 2 ? -12 : 12) * (1 + index * 0.14));
  const y = useTransform(springY, (value) => value * (index % 2 ? 9 : -9) * (1 + index * 0.1));

  return (
    <motion.span className="hero__letter-shell" style={reduceMotion ? undefined : { x, y }}>
      <motion.span
        className="hero__letter"
        initial={reduceMotion ? false : { y: "108%", opacity: 0, rotate: 4 }}
        animate={{ y: "0%", opacity: 1, rotate: 0 }}
        transition={{ delay, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduceMotion ? undefined : { y: -14, rotate: -5 }}
      >
        {char}
      </motion.span>
    </motion.span>
  );
}

export default function Hero({ onResume }) {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const stickerY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__rules" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <motion.div
        className="hero__sticker"
        style={reduceMotion ? { rotate: 3 } : { y: stickerY, rotate: 3 }}
        aria-hidden="true"
      >
        <Sparkle size={18} />
        <span>currently building things on the internet</span>
      </motion.div>

      <div className="hero__inner shell">
        <motion.p
          className="hero__eyebrow mono"
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          <span className="hero__eyebrow-dot" /> {hero.eyebrow}
        </motion.p>

        <h1 id="hero-title" className="hero__title">
          <motion.span
            className="hero__name"
            style={reduceMotion ? undefined : { y: nameY, opacity: nameOpacity }}
          >
            <span className="hero__word" aria-hidden="true">
              {hero.name.map((char, index) => (
                <HeroLetter key={`${char}-${index}`} char={char} index={index} delay={0.08 + index * 0.075} springX={springX} springY={springY} />
              ))}
            </span>
            <span className="hero__word hero__word--second" aria-hidden="true">
              {hero.surname.map((char, index) => (
                <HeroLetter key={`${char}-${index}`} char={char} index={index + 4} delay={0.38 + index * 0.075} springX={springX} springY={springY} />
              ))}
              <motion.span
                className="hero__period"
                initial={reduceMotion ? false : { scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.78, type: "spring", stiffness: 260, damping: 14 }}
              >
                .
              </motion.span>
            </span>
            <span className="sr-only">Sofi Pal</span>
          </motion.span>

          <motion.span
            className="hero__tagline"
            initial={reduceMotion ? false : { opacity: 0, y: 26, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero__tagline-mark">the interface</span> and the
            <br />
            <span className="hero__tagline-line">machinery behind it.</span>
          </motion.span>
        </h1>

        <div className="hero__lower">
          <motion.div
            className="hero__intro"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.74, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mono hero__identity">{profile.role}</p>
            <p>{hero.intro}</p>
          </motion.div>

          <motion.div
            className="hero__actions"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.86, ease: [0.22, 1, 0.36, 1] }}
          >
            <Magnetic className="button button--solid hero__primary" href="#work">
              Explore My Work <ArrowUpRight size={18} />
            </Magnetic>
            <Magnetic className="button button--line" as="button" type="button" onClick={onResume}>
              Download Resume
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          className="hero__foot"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <span className="mono">{profile.location}</span>
          </div>
          <a className="hero__scroll mono" href="#experience">
            <span>Keep going</span>
            <ArrowDown size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
