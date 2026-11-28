import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Sparkle } from "./Icons";

export default function CursorAccent() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(fine.matches && !reduceMotion);
    update();
    fine.addEventListener?.("change", update);
    return () => fine.removeEventListener?.("change", update);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="cursor-accent"
      aria-hidden="true"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
      animate={{ rotate: visible ? 0 : -30, scale: visible ? 1 : 0.4 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
    >
      <Sparkle size={20} />
    </motion.div>
  );
}
