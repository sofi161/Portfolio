import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { profile } from "../data/content";
import { Download, MenuIcon } from "./Icons";

const links = [
  { label: "Home", href: "#home", number: "01" },
  { label: "Experience", href: "#experience", number: "02" },
  { label: "Work", href: "#work", number: "03" },
  { label: "Skills", href: "#skills", number: "04" },
  { label: "Achievements", href: "#achievements", number: "05" },
  { label: "Contact", href: "#contact", number: "06" },
];

export default function Nav({ onResume }) {
  const [condensed, setCondensed] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const darkSections = Array.from(document.querySelectorAll('[data-theme="dark"]'));
    const onScroll = () => {
      setCondensed(window.scrollY > 48);
      const navLine = 36;
      setOnDark(
        darkSections.some((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= navLine && rect.bottom > navLine;
        })
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`nav${condensed ? " nav--condensed" : ""}${onDark ? " nav--on-dark" : ""}${menuOpen ? " nav--menu-open" : ""}`}>
        <div className="nav__inner shell">
          <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)} aria-label="Sofi Pal — back to top">
            Sofi Pal<span className="wordmark__dot">.</span>
          </a>

          <nav className="nav__links" aria-label="Primary navigation">
            {links.map((link) => (
              <a key={link.href} className="nav__link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <button className="nav__resume" type="button" aria-label="Download Resume" onClick={onResume}>
              <Download size={15} /> <span>Download Resume</span>
            </button>
            <button
              className="nav__toggle"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
        <motion.div className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + index * 0.045, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="mono">{link.number}</span>
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onResume();
                }}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.36, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="mono">07</span>
                Download Resume
              </motion.button>
            </nav>
            <p className="mono mobile-menu__foot">
              {profile.location} · {profile.email}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
